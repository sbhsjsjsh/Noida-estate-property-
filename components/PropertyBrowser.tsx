'use client';

import { useMemo, useState } from 'react';
import { Search, RotateCcw } from 'lucide-react';
import type { PropertyListing, PropertyCategory } from '@/lib/data/properties';
import PropertyCard from './PropertyCard';

interface PropertyBrowserProps {
  properties: PropertyListing[];
  initialCategory?: 'All' | PropertyCategory;
  initialQuery?: string;
  showSearch?: boolean;
}

const CATEGORIES: ('All' | PropertyCategory)[] = ['All', 'Duplex', 'Apartment', 'Penthouse'];

const BUDGET_OPTIONS = [
  { label: 'Any Budget', max: 99 },
  { label: 'Under ₹2.5 Cr', max: 2.5 },
  { label: 'Under ₹5.0 Cr', max: 5.0 },
  { label: 'Under ₹8.0 Cr', max: 8.0 },
];

export default function PropertyBrowser({
  properties,
  initialCategory = 'All',
  initialQuery = '',
  showSearch = true,
}: PropertyBrowserProps) {
  const [selectedCategory, setSelectedCategory] = useState<'All' | PropertyCategory>(initialCategory);
  const [selectedSector, setSelectedSector] = useState<string>('All Sectors');
  const [maxBudget, setMaxBudget] = useState<number>(99);
  const [query, setQuery] = useState<string>(initialQuery);

  const sectors = useMemo(() => {
    const unique = Array.from(new Set(properties.map((p) => p.sector)));
    return ['All Sectors', ...unique];
  }, [properties]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return properties.filter((item) => {
      if (selectedCategory !== 'All' && item.type !== selectedCategory) return false;
      if (selectedSector !== 'All Sectors' && item.sector !== selectedSector) return false;
      if (item.priceCrores > maxBudget) return false;
      if (q) {
        const haystack = `${item.title} ${item.sector} ${item.configuration} ${item.microMarket} ${item.reraId}`.toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });
  }, [properties, selectedCategory, selectedSector, maxBudget, query]);

  function resetFilters() {
    setSelectedCategory(initialCategory);
    setSelectedSector('All Sectors');
    setMaxBudget(99);
    setQuery('');
  }

  return (
    <div>
      {/* Interactive Filter Controls */}
      <div className="flex flex-col gap-4 border-b border-slate-200 pb-6 lg:flex-row lg:items-center lg:justify-between">
        <div
          role="group"
          aria-label="Filter residences by property type"
          className="inline-flex w-full overflow-x-auto rounded-lg bg-slate-100 p-1 sm:w-auto"
        >
          {CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`min-h-10 shrink-0 whitespace-nowrap rounded-md px-3.5 py-2 text-xs font-medium transition-colors duration-150 sm:text-sm ${
                  active
                    ? 'bg-white text-slate-950 shadow-sm'
                    : 'text-slate-600 hover:text-slate-950'
                }`}
              >
                {category === 'All' ? 'All Residences' : `${category}es`.replace('Apartmentes', 'Apartments').replace('Penthousees', 'Penthouses')}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 lg:flex lg:items-center">
          {showSearch && (
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search sector, 4 BHK, RERA..."
                aria-label="Search Noida properties"
                className="min-h-10 w-full rounded-lg border border-slate-200 bg-white py-2 pl-9 pr-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0F4C3A] focus:outline-none lg:w-56"
              />
            </div>
          )}

          <select
            aria-label="Filter by Noida sector"
            value={selectedSector}
            onChange={(e) => setSelectedSector(e.target.value)}
            className="min-h-10 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 focus:border-[#0F4C3A] focus:outline-none"
          >
            {sectors.map((sector) => (
              <option key={sector} value={sector}>
                {sector}
              </option>
            ))}
          </select>

          <select
            aria-label="Filter by maximum budget"
            value={maxBudget}
            onChange={(e) => setMaxBudget(Number(e.target.value))}
            className="min-h-10 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 focus:border-[#0F4C3A] focus:outline-none"
          >
            {BUDGET_OPTIONS.map((opt) => (
              <option key={opt.label} value={opt.max}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Results count */}
      <div className="mt-5 flex items-center justify-between text-xs text-slate-500">
        <span>
          Showing <strong className="font-semibold text-slate-900">{filtered.length}</strong>{' '}
          UP-RERA verified Noida {filtered.length === 1 ? 'residence' : 'residences'}
        </span>
        {(selectedCategory !== initialCategory ||
          selectedSector !== 'All Sectors' ||
          maxBudget !== 99 ||
          query) && (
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

      {/* Grid or Empty State */}
      {filtered.length === 0 ? (
        <div className="mt-8 rounded-xl border border-slate-200 bg-white p-10 text-center">
          <h3 className="text-base font-semibold text-slate-900">
            No matching residences found for these exact filters
          </h3>
          <p className="mt-2 text-sm text-slate-600">
            Reset your filters or request off-market Noida duplex and apartment inventory directly
            from our advisory team.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-5 inline-flex min-h-11 items-center rounded-lg bg-[#0F4C3A] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#0B3B2D]"
          >
            Show All Residences
          </button>
        </div>
      ) : (
        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((property) => (
            <PropertyCard key={property.slug} property={property} />
          ))}
        </div>
      )}
    </div>
  );
}
