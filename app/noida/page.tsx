import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { fraunces } from '@/lib/fonts';
import { ALL_NOIDA_MICRO_MARKETS, SEO_LANDING_PAGES } from '@/lib/data/seo-pages';
import { BUYER_REQUIREMENT_GUIDES } from '@/lib/data/buyer-guides';
import { LONGTAIL_BUYER_GUIDES } from '@/lib/data/longtail-buyer-guides';
import { ULTRA_LOW_VOLUME_GUIDES } from '@/lib/data/ultra-low-volume-guides';
import { buildPageMetadata, getBreadcrumbJsonLd, serializeJsonLd } from '@/lib/seo';
import SeoDirectoryBrowser, { type SeoDirectoryItem } from '@/components/SeoDirectoryBrowser';
import LeadCaptureForm from '@/components/LeadCaptureForm';

const TOTAL_GUIDES = SEO_LANDING_PAGES.length.toLocaleString('en-US');
const TOTAL_SECTORS = ALL_NOIDA_MICRO_MARKETS.length;

export const metadata: Metadata = buildPageMetadata({
  title: `${TOTAL_GUIDES} Noida Sector Property Guides, Duplexes & Rates | Noida Estate`,
  description: `Browse ${TOTAL_GUIDES} Noida Estate local property guides covering 4 & 5 BHK duplexes, ready-to-move 3 BHK flats, UP-RERA approvals, metro access, and 2026 rates across ${TOTAL_SECTORS} Noida sectors.`,
  path: '/noida',
  keywords: [
    'Noida Estate property directory',
    'Noida sector wise flats and duplexes',
    'UP-RERA approved flats Noida sectors',
    'Noida 2026 property rates',
  ],
  image: '/images/noida-corridor.jpg',
  imageAlt: 'Noida residential sectors and tree-lined expressway corridor — Noida Estate',
});

export default function NoidaSeoDirectoryPage() {
  const breadcrumbJsonLd = getBreadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Noida Sector Guides', path: '/noida' },
  ]);

  const items: SeoDirectoryItem[] = SEO_LANDING_PAGES.map((page) => ({
    slug: page.slug,
    path: page.path,
    marketSlug: page.marketSlug,
    marketName: page.marketName,
    corridor: page.corridor,
    category: page.category,
    intentLabel: page.intentLabel,
    h1: page.h1,
    ticketRange: page.ticketRange,
    avgRateSqFt: page.avgRateSqFt,
  }));

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbJsonLd) }}
      />

      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
          <nav aria-label="Breadcrumb" className="text-xs text-slate-500">
            <Link href="/" className="hover:text-[#0F4C3A]">
              Home
            </Link>
            <span className="mx-2">/</span>
            <span className="text-slate-900">Noida Sector Guides</span>
          </nav>

          <h1
            className={`${fraunces.className} mt-4 max-w-3xl text-balance text-3xl font-semibold tracking-tight text-slate-950 sm:text-5xl`}
          >
            {TOTAL_GUIDES} Local Noida Property, Duplex &amp; Sector Price Guides.
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-600">
            Explore Noida Estate’s independent decision guides across {TOTAL_SECTORS} prime Noida
            micro-markets—covering 4 &amp; 5 BHK duplexes, ready-to-move 3 BHK flats, home loan EMI
            &amp; zero-GST calculators, society CAM charges, Vastu layouts, and UP-RERA registry
            verification.
          </p>
        </div>
      </section>

      <section className="border-b border-slate-200 bg-[#F8F9FA]">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-[#0F4C3A]">
              Zero-Inventory Buyer Consultation · 22 Core &amp; Sector Guides
            </p>
            <h2 className={`${fraunces.className} mt-1 text-2xl font-semibold text-slate-950`}>
              Start With Your Budget, BHK, or Corridor Requirement
            </h2>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <Link
              href="/where-to-buy-property-in-noida"
              className="group flex min-h-14 items-center justify-between gap-3 rounded-lg border border-[#0F4C3A]/30 bg-white px-4 py-3 transition-colors hover:border-[#0F4C3A]"
            >
              <span className="text-sm font-medium text-slate-950 group-hover:text-[#0F4C3A]">
                Where to Buy Property in Noida
              </span>
              <ArrowUpRight className="h-4 w-4 shrink-0 text-[#0F4C3A]" />
            </Link>
            {[...BUYER_REQUIREMENT_GUIDES, ...LONGTAIL_BUYER_GUIDES].map((guide) => (
              <Link
                key={guide.slug}
                href={guide.path}
                className="group flex min-h-14 items-center justify-between gap-3 rounded-lg border border-slate-200 bg-white px-4 py-3 transition-colors hover:border-[#0F4C3A]/40"
              >
                <span className="text-sm font-medium text-slate-900 group-hover:text-[#0F4C3A]">
                  {guide.navLabel}
                </span>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-slate-400 group-hover:text-[#0F4C3A]" />
              </Link>
            ))}
          </div>
          <div className="mt-10 border-t border-slate-200 pt-8">
            <div className="max-w-2xl">
              <p className="text-xs font-medium text-[#0F4C3A]">
                Hyper-Specific Niche Buyer Guides · 20 Low-Competition Searches
              </p>
              <h3 className={`${fraunces.className} mt-1 text-xl font-semibold text-slate-950`}>
                Landmark, Registry, School &amp; Budget-Capped Noida Guides
              </h3>
            </div>
            <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {ULTRA_LOW_VOLUME_GUIDES.map((guide) => (
                <Link
                  key={guide.slug}
                  href={guide.path}
                  className="group flex min-h-14 items-center justify-between gap-3 rounded-lg border border-slate-200 bg-white px-4 py-3 transition-colors hover:border-[#0F4C3A]/40"
                >
                  <span className="text-sm font-medium text-slate-900 group-hover:text-[#0F4C3A]">
                    {guide.navLabel}
                  </span>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-slate-400 group-hover:text-[#0F4C3A]" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <SeoDirectoryBrowser items={items} />
      </section>

      <section className="border-t border-slate-200 bg-white">
        <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8">
          <LeadCaptureForm
            sourcePage="noida-directory-hub"
            heading="Need a Sector-Specific Noida Shortlist?"
            subheading="Share your target Noida sector and budget to get verified RERA floor plans and 2026 transaction prices from Noida Estate."
          />
        </div>
      </section>
    </>
  );
}
