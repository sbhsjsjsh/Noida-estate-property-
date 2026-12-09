'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, Search, RotateCcw, ChevronDown } from 'lucide-react';
import { fraunces, ibmPlexMono } from '@/lib/fonts';
import { formatCommaNumber } from '@/lib/utils';

export interface SeoDirectoryItem {
  slug: string;
  path: string;
  marketSlug: string;
  marketName: string;
  corridor: string;
  category: string;
  intentLabel: string;
  h1: string;
  ticketRange: string;
  avgRateSqFt: string;
}

interface SeoDirectoryBrowserProps {
  items: SeoDirectoryItem[];
}

const CATEGORIES = [
  'All Guides',
  'Buyer Consultation',
  'Duplex',
  'Apartment',
  'Penthouse',
  'Investment & RERA',
  'Price Trends',
  'Financing & Costs',
  'Lifestyle & Legal',
];

export default function SeoDirectoryBrowser({ items }: SeoDirectoryBrowserProps) {
  const [selectedCategory, setSelectedCategory] = useState('All Guides');
  const [selectedMarket, setSelectedMarket] = useState('All Sectors');
  const [query, setQuery] = useState('');
  const [toggledSectors, setToggledSectors] = useState<Record<string, boolean>>({});

  const isFiltered =
    selectedCategory !== 'All Guides' || selectedMarket !== 'All Sectors' || query.trim() !== '';

  const markets = useMemo(() => {
    const unique = Array.from(new Set(items.map((item) => item.marketName)));
    return ['All Sectors', ...unique];
  }, [items]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((item) => {
      if (selectedCategory !== 'All Guides' && item.category !== selectedCategory) return false;
      if (selectedMarket !== 'All Sectors' && item.marketName !== selectedMarket) return false;
      if (q) {
        const hay = `${item.h1} ${item.marketName} ${item.corridor} ${item.intentLabel} ${item.slug}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [items, selectedCategory, selectedMarket, query]);

  const groupedByMarket = useMemo(() => {
    const map = new Map<
      string,
      { marketName: string; corridor: string; avgRateSqFt: string; pages: SeoDirectoryItem[] }
    >();
    for (const item of filtered) {
      const existing = map.get(item.marketSlug);
      if (existing) {
        existing.pages.push(item);
      } else {
        map.set(item.marketSlug, {
          marketName: item.marketName,
          corridor: item.corridor,
          avgRateSqFt: item.avgRateSqFt,
          pages: [item],
        });
      }
    }
    return Array.from(map.values());
  }, [filtered]);

  function resetFilters() {
    setSelectedCategory('All Guides');
    setSelectedMarket('All Sectors');
    setQuery('');
  }

  return (
    <div>
      {/* Filter Controls */}
      <div className="flex flex-col gap-4 border-b border-slate-200 pb-6">
        <div
          role="group"
          aria-label="Filter Noida guides by category"
          className="inline-flex w-full overflow-x-auto rounded-lg bg-slate-100 p-1"
        >
          {CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`min-h-10 shrink-0 whitespace-nowrap rounded-md px-3 py-2 text-xs font-medium transition-colors sm:text-sm ${
                  active
                    ? 'bg-white text-slate-950 shadow-sm'
                    : 'text-slate-600 hover:text-slate-950'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:flex lg:items-center lg:justify-between">
          <div className="relative flex-1 lg:max-w-md">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search Sector 150, EMI, CAM, zero GST, Vastu..."
              aria-label="Search Noida sector and property guides"
              className="min-h-11 w-full rounded-lg border border-slate-200 bg-white py-2 pl-9 pr-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0F4C3A] focus:outline-none"
            />
          </div>

          <select
            aria-label="Filter by Noida sector"
            value={selectedMarket}
            onChange={(e) => setSelectedMarket(e.target.value)}
            className="min-h-11 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 focus:border-[#0F4C3A] focus:outline-none lg:w-64"
          >
            {markets.map((market) => (
              <option key={market} value={market}>
                {market}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Count & Reset */}
      <div className="mt-5 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
        <span>
          Showing{' '}
          <strong className={`${ibmPlexMono.className} font-semibold text-slate-900 tabular-nums`}>
            {formatCommaNumber(filtered.length)}
          </strong>{' '}
          of {formatCommaNumber(items.length)} Noida Estate local guides across{' '}
          <strong className={`${ibmPlexMono.className} font-semibold text-slate-900 tabular-nums`}>
            {groupedByMarket.length}
          </strong>{' '}
          Noida sectors
        </span>
        {isFiltered && (
          <button
            type="button"
            onClick={resetFilters}
            className="inline-flex items-center gap-1.5 font-medium text-[#0F4C3A] hover:text-[#0B3B2D]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Reset Filters</span>
          </button>
        )}
      </div>

      {/* Grouped Sector Directory */}
      {groupedByMarket.length === 0 ? (
        <div className="mt-8 rounded-xl border border-slate-200 bg-white p-10 text-center">
          <p className="text-base font-semibold text-slate-900">No matching guides found</p>
          <p className="mt-1.5 text-sm text-slate-600">
            Clear your filters to browse all {formatCommaNumber(items.length)} Noida duplex,
            apartment, financing, and sector price guides.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-5 inline-flex min-h-11 items-center rounded-lg bg-[#0F4C3A] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#0B3B2D]"
          >
            Show All {formatCommaNumber(items.length)} Guides
          </button>
        </div>
      ) : (
        <div className="mt-6 space-y-5">
          {groupedByMarket.map((group, index) => {
            const isOpen =
              toggledSectors[group.marketName] !== undefined
                ? toggledSectors[group.marketName]
                : isFiltered || index < 5;
            return (
              <div
                key={group.marketName}
                className="rounded-xl border border-slate-200 bg-white"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() =>
                    setToggledSectors((prev) => ({
                      ...prev,
                      [group.marketName]: !isOpen,
                    }))
                  }
                  className="flex w-full cursor-pointer flex-col justify-between gap-2 p-5 text-left transition-colors hover:bg-slate-50/70 sm:flex-row sm:items-center sm:p-6"
                >
                  <div>
                    <p className="text-xs font-medium text-[#0F4C3A]">{group.corridor}</p>
                    <h2 className={`${fraunces.className} mt-0.5 text-xl font-semibold text-slate-950 sm:text-2xl`}>
                      {group.marketName}
                    </h2>
                  </div>
                  <div className="flex items-center justify-between gap-4 sm:justify-end">
                    <div className="text-left sm:text-right">
                      <p className={`${ibmPlexMono.className} text-xs font-medium text-slate-700 tabular-nums`}>
                        {group.avgRateSqFt} / sq.ft
                      </p>
                      <p className="text-xs text-slate-500">{group.pages.length} independent guides</p>
                    </div>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-slate-400 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </div>
                </button>

                {isOpen && (
                  <div className="border-t border-slate-100 p-4 sm:p-6">
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      {group.pages.map((page) => (
                        <Link
                          key={page.slug}
                          href={page.path}
                          prefetch={false}
                          className="group flex items-center justify-between gap-4 rounded-lg border border-slate-100 bg-[#F8F9FA] px-4 py-3.5 transition-colors hover:border-[#0F4C3A]/35 hover:bg-white"
                        >
                          <div className="min-w-0">
                            <p className="text-xs text-slate-500">
                              {page.intentLabel} ·{' '}
                              <span className={`${ibmPlexMono.className} text-slate-700 tabular-nums`}>
                                {page.ticketRange}
                              </span>
                            </p>
                            <p className="mt-0.5 truncate text-sm font-medium text-slate-950 transition-colors group-hover:text-[#0F4C3A]">
                              {page.h1}
                            </p>
                          </div>
                          <ArrowUpRight className="h-4 w-4 shrink-0 text-slate-400 transition-colors group-hover:text-[#0F4C3A]" />
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
