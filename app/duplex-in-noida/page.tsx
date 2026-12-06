import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { fraunces, ibmPlexMono } from '@/lib/fonts';
import { getDuplexInventory, SITE_IMAGES } from '@/lib/data/properties';
import { getBreadcrumbJsonLd, getFaqJsonLd, serializeJsonLd } from '@/lib/seo';
import PropertyCard from '@/components/PropertyCard';
import LeadCaptureForm from '@/components/LeadCaptureForm';
import EmiCalculator from '@/components/EmiCalculator';
import FaqAccordion from '@/components/FaqAccordion';

export const metadata: Metadata = {
  title: 'Luxury Duplex in Noida (2026) – 4 BHK & 5 BHK Sky Duplexes',
  description:
    'Explore UP-RERA verified 4 BHK and 5 BHK duplex apartments in Noida across Sector 150, Sector 128, and Sector 94. Compare carpet area, pricing, and book a site visit.',
  alternates: { canonical: '/duplex-in-noida' },
  openGraph: {
    title: 'Luxury Duplex in Noida – 4 BHK & 5 BHK Sky Duplexes | Noida Estate',
    description:
      'Compare double-height duplex residences in Sector 150, Sector 128, and Sector 94 Noida with verified RERA IDs and direct site visit scheduling.',
    images: [{ url: '/images/duplex-interior.jpg', width: 1200, height: 900 }],
  },
};

const DUPLEX_PRICE_MATRIX = [
  {
    sector: 'Sector 150, Noida',
    format: '4 BHK Double-Height Duplex',
    superArea: '4,100 – 4,800 sq.ft',
    priceBand: '₹4.75 Cr – ₹6.20 Cr',
    highlight: '80% green belt & 9-hole golf course',
  },
  {
    sector: 'Sector 128, Noida',
    format: '5 BHK Golf-View Duplex',
    superArea: '5,000 – 5,800 sq.ft',
    priceBand: '₹7.25 Cr – ₹8.90 Cr',
    highlight: '18-hole championship fairway · 12 mins to DND',
  },
  {
    sector: 'Sector 94, Noida',
    format: '5 BHK Duplex Penthouse',
    superArea: '5,600 – 6,400 sq.ft',
    priceBand: '₹8.80 Cr – ₹10.40 Cr',
    highlight: '0 km South Delhi gateway · Private sky deck',
  },
  {
    sector: 'Sector 44, Noida',
    format: '4 BHK Duplex Builder Floor',
    superArea: '3,800 – 4,500 sq.ft',
    priceBand: '₹5.40 Cr – ₹7.10 Cr',
    highlight: 'Central Noida · 5 mins Botanical Garden Metro',
  },
];

const DUPLEX_FAQS = [
  {
    question: 'What is the average price of a 4 BHK duplex in Noida in 2026?',
    answer:
      'A RERA-verified 4 BHK double-height duplex in Sector 150 Noida ranges between ₹4.75 Cr and ₹6.20 Cr (approx. ₹11,400–₹13,200/sq.ft), while 5 BHK golf-view duplexes in Sector 128 range from ₹7.25 Cr to ₹8.90 Cr.',
  },
  {
    question: 'Is double-height living area counted twice in Noida duplex carpet area?',
    answer:
      'Under UP-RERA regulations, the open double-height air void cannot be counted as usable carpet area on the upper floor. Always review the sanctioned RERA carpet schedule before comparing quotes.',
  },
  {
    question: 'Which Noida duplexes are ready to move for immediate registry?',
    answer:
      'Select golf-facing towers in Sector 150 and established low-density blocks in Sector 128 hold active Occupancy Certificates (OC) for immediate possession and bank disbursement.',
  },
];

export default function DuplexInNoidaPage() {
  const duplexes = getDuplexInventory();
  const breadcrumbJsonLd = getBreadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Duplex in Noida', path: '/duplex-in-noida' },
  ]);
  const faqJsonLd = getFaqJsonLd(DUPLEX_FAQS);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(faqJsonLd) }}
      />

      {/* Hero */}
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
          <nav aria-label="Breadcrumb" className="text-xs text-slate-500">
            <Link href="/" className="hover:text-[#0F4C3A]">
              Home
            </Link>
            <span className="mx-2">/</span>
            <span className="text-slate-900">Duplex in Noida</span>
          </nav>

          <div className="mt-6 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="flex flex-col justify-center lg:col-span-6">
              <p className="text-xs font-medium text-[#0F4C3A]">
                4 BHK &amp; 5 BHK Sky Duplexes · UP-RERA Verified
              </p>
              <h1
                className={`${fraunces.className} mt-3 text-balance text-[clamp(2.1rem,3.8vw,3.4rem)] font-semibold leading-[1.1] tracking-tight text-slate-950`}
              >
                Luxury Duplex Apartments in Noida.
              </h1>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                Villa-scale double-height living combined with high-rise security across Sector
                150, Sector 128, and Sector 94. Inspect verified RERA carpet ratios, private lift
                foyers, and direct all-inclusive pricing.
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-4">
                <a
                  href="#duplex-inquiry"
                  className="inline-flex min-h-12 items-center gap-2 whitespace-nowrap rounded-lg bg-[#0F4C3A] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#0B3B2D]"
                >
                  <span>Request Duplex Floor Plans</span>
                  <ArrowRight className="h-4 w-4" />
                </a>
                <Link
                  href="/blog/complete-guide-buying-duplex-in-noida-2026"
                  className="inline-flex min-h-12 items-center px-3 py-3 text-sm font-medium text-slate-700 hover:text-[#0F4C3A]"
                >
                  Read 2026 Duplex Buyer Guide
                </Link>
              </div>
            </div>

            <div className="relative min-h-[260px] overflow-hidden rounded-xl bg-slate-100 sm:min-h-[340px] lg:col-span-6">
              <Image
                src={SITE_IMAGES.duplexInterior}
                alt="Double-height luxury duplex apartment living room in Noida"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                referrerPolicy="no-referrer"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Duplex Inventory */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className={`${fraunces.className} text-3xl font-semibold text-slate-950`}>
            Verified Duplex &amp; Sky Penthouse Listings
          </h2>
          <p className="mt-2 text-sm text-slate-600">
            Handpicked low-density residences with 2 units per floor, private elevator lobbies, and
            clear Noida Authority registry status.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {duplexes.map((property) => (
            <PropertyCard key={property.slug} property={property} />
          ))}
        </div>
      </section>

      {/* Price Matrix Table */}
      <section className="border-y border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <h2 className={`${fraunces.className} text-2xl font-semibold text-slate-950 sm:text-3xl`}>
            2026 Noida Duplex Price &amp; Size Matrix by Sector
          </h2>
          <p className="mt-2 text-sm text-slate-600">
            Indicative market benchmarks compiled from active UP-RERA transactions across prime
            Noida corridors.
          </p>

          <div className="mt-6 overflow-x-auto rounded-xl border border-slate-200">
            <table className="w-full min-w-[640px] border-collapse text-left text-sm">
              <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-700">
                <tr>
                  <th className="px-5 py-3.5">Noida Sector</th>
                  <th className="px-5 py-3.5">Duplex Format</th>
                  <th className="px-5 py-3.5">Super Area</th>
                  <th className="px-5 py-3.5">2026 Price Range</th>
                  <th className="px-5 py-3.5">Key Advantage</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                {DUPLEX_PRICE_MATRIX.map((row) => (
                  <tr key={row.sector} className="hover:bg-slate-50/70">
                    <td className="px-5 py-4 font-medium text-slate-950">{row.sector}</td>
                    <td className="px-5 py-4 text-slate-700">{row.format}</td>
                    <td className={`${ibmPlexMono.className} px-5 py-4 text-slate-700 tabular-nums`}>
                      {row.superArea}
                    </td>
                    <td className={`${ibmPlexMono.className} px-5 py-4 font-semibold text-[#0F4C3A] tabular-nums`}>
                      {row.priceBand}
                    </td>
                    <td className="px-5 py-4 text-slate-600">{row.highlight}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* EMI Calculator + Lead Form */}
      <section id="duplex-inquiry" className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <EmiCalculator defaultPriceCrores={4.85} />
          </div>
          <div className="lg:col-span-5">
            <LeadCaptureForm
              sourcePage="duplex-in-noida"
              defaultInterest="4 BHK / 5 BHK Luxury Duplex"
              defaultSector="Sector 150, Noida"
              heading="Book a Private Duplex Walkthrough"
              subheading="Receive RERA carpet schedules and unpublished corner duplex inventory."
              ctaLabel="Get Duplex Floor Plans & Price Sheet"
              compact
            />
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="border-t border-slate-200 bg-white">
        <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8">
          <h2 className={`${fraunces.className} text-2xl font-semibold text-slate-950 sm:text-3xl`}>
            Duplex in Noida — Buyer FAQs
          </h2>
          <div className="mt-6">
            <FaqAccordion items={DUPLEX_FAQS} />
          </div>
        </div>
      </section>
    </>
  );
}
