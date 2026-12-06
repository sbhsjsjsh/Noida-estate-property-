import type { Metadata } from 'next';
import Link from 'next/link';
import { fraunces } from '@/lib/fonts';
import { ALL_NOIDA_MICRO_MARKETS, SEO_LANDING_PAGES } from '@/lib/data/seo-pages';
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
            Explore Noida Estate’s sector-by-sector intelligence across {TOTAL_SECTORS} prime Noida
            micro-markets—covering 4 &amp; 5 BHK duplexes, ready-to-move 3 BHK flats, metro
            connectivity, rental yields, circle rates, and UP-RERA registry verification.
          </p>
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
