'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, Search } from 'lucide-react';
import { formatCommaNumber } from '@/lib/utils';
import type { SeoBlogCategory } from '@/lib/data/seo-blog-topics';

export interface ArchiveTopicItem {
  id: string;
  slugPrefix: string;
  category: SeoBlogCategory;
  shortLabel: string;
  titleStem: string;
  readTime: string;
}

export interface ArchiveMarketItem {
  slugPart: string;
  name: string;
  shortName: string;
  corridor: string;
  avgRateSqFt: string;
}

interface SeoBlogArchiveBrowserProps {
  topics: ArchiveTopicItem[];
  markets: ArchiveMarketItem[];
}

const CATEGORIES: ('All' | SeoBlogCategory)[] = [
  'All',
  'Buying Guides',
  'Duplex & Luxury',
  'Sector Analysis',
  'Investment & ROI',
  'RERA & Legal',
];

const PAGE_SIZE = 24;

export default function SeoBlogArchiveBrowser({
  topics,
  markets,
}: SeoBlogArchiveBrowserProps) {
  const [selectedCategory, setSelectedCategory] = useState<'All' | SeoBlogCategory>('All');
  const [selectedMarket, setSelectedMarket] = useState<string>('all');
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(1);

  const totalCount = topics.length * markets.length;

  const filteredEntries = useMemo(() => {
    const q = query.trim().toLowerCase();
    const activeMarkets =
      selectedMarket === 'all'
        ? markets
        : markets.filter((m) => m.slugPart === selectedMarket);
    const activeTopics =
      selectedCategory === 'All'
        ? topics
        : topics.filter((t) => t.category === selectedCategory);

    const results: {
      slug: string;
      title: string;
      category: SeoBlogCategory;
      marketName: string;
      avgRateSqFt: string;
      readTime: string;
    }[] = [];

    for (const market of activeMarkets) {
      const displayPlace =
        market.slugPart === 'noida-extension' ? 'Noida Extension' : market.name;
      for (const topic of activeTopics) {
        const title = `${topic.titleStem} ${displayPlace}`;
        if (q) {
          const hay = `${title} ${market.corridor} ${topic.category} ${topic.shortLabel}`.toLowerCase();
          if (!hay.includes(q)) continue;
        }
        results.push({
          slug: `${topic.slugPrefix}-${market.slugPart}`,
          title,
          category: topic.category,
          marketName: displayPlace,
          avgRateSqFt: market.avgRateSqFt,
          readTime: topic.readTime,
        });
      }
    }

    return results;
  }, [markets, topics, selectedCategory, selectedMarket, query]);

  const totalPages = Math.max(1, Math.ceil(filteredEntries.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const visibleEntries = filteredEntries.slice(
    (safePage - 1) * PAGE_SIZE,
    safePage * PAGE_SIZE
  );

  return (
    <div className="space-y-6">
      {/* Controls Bar */}
      <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5">
        <div className="grid grid-cols-1 gap-3 md:grid-cols-12">
          <div className="relative md:col-span-6">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setPage(1);
              }}
              placeholder="Search 24,000 blogs (e.g., Sector 150, 3 BHK, RERA, stamp duty)..."
              aria-label="Search Noida Estate Property SEO blogs"
              className="min-h-11 w-full rounded-lg border border-slate-300 bg-white py-2.5 pl-10 pr-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0F4C3A] focus:outline-none focus:ring-1 focus:ring-[#0F4C3A]"
            />
          </div>

          <div className="md:col-span-4">
            <select
              value={selectedMarket}
              onChange={(e) => {
                setSelectedMarket(e.target.value);
                setPage(1);
              }}
              aria-label="Filter blogs by Noida sector"
              className="min-h-11 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#0F4C3A] focus:outline-none focus:ring-1 focus:ring-[#0F4C3A]"
            >
              <option value="all">All 50 Noida Sectors &amp; Noida Extension</option>
              {markets.map((m) => (
                <option key={m.slugPart} value={m.slugPart}>
                  {m.name} ({m.corridor})
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-center justify-between text-xs text-slate-600 md:col-span-2 md:justify-end">
            <span className="font-medium tabular-nums">
              {formatCommaNumber(filteredEntries.length)} / {formatCommaNumber(totalCount)} guides
            </span>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => {
                  setSelectedCategory(category);
                  setPage(1);
                }}
                className={`min-h-9 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
                  active
                    ? 'border-[#0F4C3A] bg-[#0F4C3A] text-white'
                    : 'border-slate-200 bg-[#F8F9FA] text-slate-700 hover:border-[#0F4C3A]/40 hover:text-[#0F4C3A]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>

      {/* Article Cards Grid */}
      {visibleEntries.length === 0 ? (
        <div className="rounded-xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-600">
          No Noida property blog articles matched your filter. Try clearing the search or choosing
          another sector.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {visibleEntries.map((item) => (
            <Link
              key={item.slug}
              href={`/blog/${item.slug}`}
              prefetch={false}
              className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 transition-colors hover:border-[#0F4C3A]/50"
            >
              <div>
                <div className="flex flex-wrap items-center gap-x-2 text-xs text-slate-500">
                  <span className="font-medium text-[#0F4C3A]">{item.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{item.readTime}</span>
                </div>
                <h3 className="mt-2 text-base font-semibold leading-snug text-slate-950 transition-colors group-hover:text-[#0F4C3A]">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-xs text-slate-600">
                  {item.marketName} · Avg. {item.avgRateSqFt}/sq.ft
                </p>
              </div>
              <span className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-[#0F4C3A]">
                <span>Read Complete Blog</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </span>
            </Link>
          ))}
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-5 text-xs text-slate-600">
          <span className="tabular-nums">
            Page {formatCommaNumber(safePage)} of {formatCommaNumber(totalPages)}
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={safePage <= 1}
              onClick={() => setPage((prev) => Math.max(1, prev - 1))}
              className="min-h-10 rounded-lg border border-slate-300 bg-white px-4 py-2 font-medium text-slate-800 transition-colors hover:border-[#0F4C3A] hover:text-[#0F4C3A] disabled:cursor-not-allowed disabled:opacity-40"
            >
              Previous
            </button>
            <button
              type="button"
              disabled={safePage >= totalPages}
              onClick={() => setPage((prev) => Math.min(totalPages, prev + 1))}
              className="min-h-10 rounded-lg border border-slate-300 bg-white px-4 py-2 font-medium text-slate-800 transition-colors hover:border-[#0F4C3A] hover:text-[#0F4C3A] disabled:cursor-not-allowed disabled:opacity-40"
            >
              Next
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
