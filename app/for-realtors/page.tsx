import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { fraunces, ibmPlexMono } from '@/lib/fonts';
import { buildPageMetadata, getBreadcrumbJsonLd, serializeJsonLd } from '@/lib/seo';
import LeadCaptureForm from '@/components/LeadCaptureForm';

export const metadata: Metadata = buildPageMetadata({
  title: 'For Noida Realtors – Organic Duplex & Apartment Buyer Leads',
  description:
    'Partner with Noida Estate to receive exclusive, budget-verified organic buyer leads for 4 & 5 BHK duplexes and luxury apartments across Noida sectors.',
  path: '/for-realtors',
  keywords: [
    'Noida real estate leads',
    'realtor lead generation Noida',
    'luxury property buyer leads Noida',
  ],
  image: '/images/hero-noida-duplex.jpg',
});

const PARTNER_PILLARS = [
  {
    index: '01.',
    title: 'High-Intent Search Acquisition',
    detail:
      'Every landing page and SEO guide targets bottom-of-funnel Noida search queries such as "4 BHK duplex in Sector 150 Noida", "ready-to-move apartments Sector 44", and "Sector 128 golf course flats".',
  },
  {
    index: '02.',
    title: 'Pre-Qualified Buyer Briefs',
    detail:
      'Forms capture exact property type, sector preference, ₹1.5 Cr–₹10 Cr+ budget band, and site-visit readiness before routing to your sales desk.',
  },
  {
    index: '03.',
    title: 'Sector-Exclusive Lead Allocation',
    detail:
      'No 10-broker bidding wars. Partner brokerages lock dedicated coverage across Sector 150, Sector 128, Sector 44, Sector 79, or Noida Expressway.',
  },
];

const PARTNER_CASE_STUDIES = [
  {
    agency: 'Crestline Realty Advisory (Sector 150 & 128)',
    headline: '+148% Qualified Site Visits in 6 Months',
    details:
      'Shifted from generic aggregator subscriptions to Noida Estate’s dedicated duplex SEO landing pages, cutting cost-per-verified-visit by 41%.',
    conversion: '32% Lead-to-Visit',
  },
  {
    agency: 'Expressway Estates LLP (Sector 137 & 142)',
    headline: '₹62 Cr Closed Residential Volume in 9 Months',
    details:
      'Captured organic buyers reading UP-RERA checklists and ready-to-move 3 BHK comparison guides, closing 14 verified transactions.',
    conversion: '34% Lead-to-Visit',
  },
];

export default function ForRealtorsPage() {
  const breadcrumbJsonLd = getBreadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'For Realtors', path: '/for-realtors' },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbJsonLd) }}
      />

      {/* Hero */}
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <nav aria-label="Breadcrumb" className="text-xs text-slate-500">
            <Link href="/" className="hover:text-[#0F4C3A]">
              Home
            </Link>
            <span className="mx-2">/</span>
            <span className="text-slate-900">For Realtors</span>
          </nav>

          <div className="mt-6 max-w-3xl">
            <p className="text-xs font-medium text-[#0F4C3A]">
              Noida Estate Channel Partner Network · UP-RERA Agents Only
            </p>
            <h1
              className={`${fraunces.className} mt-3 text-balance text-[clamp(2.1rem,3.8vw,3.5rem)] font-semibold leading-[1.08] tracking-tight text-slate-950`}
            >
              Qualified Duplex &amp; Apartment Leads for Noida Realtors.
            </h1>
            <p className="mt-5 text-base leading-relaxed text-slate-600">
              Stop competing over recycled portal phone numbers. Partner with Noida Estate to turn
              high-intent organic Google search traffic across Sector 150, Sector 128, Sector 44,
              and Noida Expressway into exclusive weekend site visits.
            </p>
            <div className="mt-7">
              <a
                href="#partner-application"
                className="inline-flex min-h-12 items-center gap-2 whitespace-nowrap rounded-lg bg-[#0F4C3A] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#0B3B2D]"
              >
                <span>Apply for Sector Exclusivity</span>
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>

          <dl className="mt-12 grid grid-cols-2 gap-6 border-t border-slate-200 pt-8 lg:grid-cols-4">
            <div>
              <dt className="text-xs text-slate-500">Avg. Buyer Ticket Size</dt>
              <dd className={`${ibmPlexMono.className} mt-1 text-2xl font-semibold text-slate-950 tabular-nums`}>
                ₹3.85 Cr
              </dd>
            </div>
            <div>
              <dt className="text-xs text-slate-500">Duplex &amp; 4 BHK Inquiry Share</dt>
              <dd className={`${ibmPlexMono.className} mt-1 text-2xl font-semibold text-[#0F4C3A] tabular-nums`}>
                64%
              </dd>
            </div>
            <div>
              <dt className="text-xs text-slate-500">Lead-to-Site-Visit Rate</dt>
              <dd className={`${ibmPlexMono.className} mt-1 text-2xl font-semibold text-slate-950 tabular-nums`}>
                31% – 36%
              </dd>
            </div>
            <div>
              <dt className="text-xs text-slate-500">Resharing Across Brokers</dt>
              <dd className={`${ibmPlexMono.className} mt-1 text-2xl font-semibold text-slate-950 tabular-nums`}>
                0%
              </dd>
            </div>
          </dl>
        </div>
      </section>

      {/* How It Works + Case Proof */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-6">
            <h2 className={`${fraunces.className} text-3xl font-semibold text-slate-950`}>
              Built Around Organic Search Intent, Not Cold Calling Lists.
            </h2>

            <div className="space-y-6 pt-2">
              {PARTNER_PILLARS.map((pillar) => (
                <div key={pillar.title} className="border-t border-slate-200 pt-5">
                  <h3 className="text-base font-semibold text-slate-950">
                    <span className={`${ibmPlexMono.className} mr-2 text-xs text-[#0F4C3A]`}>
                      {pillar.index}
                    </span>
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{pillar.detail}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-6 lg:col-span-6">
            <h2 className={`${fraunces.className} text-3xl font-semibold text-slate-950`}>
              Verified Noida Brokerage Outcomes
            </h2>
            {PARTNER_CASE_STUDIES.map((cs) => (
              <div
                key={cs.agency}
                className="rounded-xl border border-slate-200 bg-white p-6"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
                  <span>{cs.agency}</span>
                  <span className={`${ibmPlexMono.className} font-semibold text-[#0F4C3A] tabular-nums`}>
                    {cs.conversion}
                  </span>
                </div>
                <h3 className={`${fraunces.className} mt-2 text-xl font-semibold text-slate-950`}>
                  {cs.headline}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{cs.details}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Partner Application Form */}
      <section id="partner-application" className="border-t border-slate-200 bg-white">
        <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8">
          <LeadCaptureForm
            mode="realtor"
            sourcePage="for-realtors"
            heading="Apply to Become a Noida Estate Partner Realtor"
            subheading="Share your UP-RERA registration and target Noida sectors. Our partner desk will share current monthly lead volume and allocation slots."
            ctaLabel="Submit Partner Application"
          />
        </div>
      </section>
    </>
  );
}
