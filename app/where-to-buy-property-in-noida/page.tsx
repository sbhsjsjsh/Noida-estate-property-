import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight, Check, MapPin } from 'lucide-react';
import { fraunces } from '@/lib/fonts';
import { SITE_IMAGES } from '@/lib/data/properties';
import {
  buildAbsoluteUrl,
  buildPageMetadata,
  getBreadcrumbJsonLd,
  getFaqJsonLd,
  serializeJsonLd,
} from '@/lib/seo';
import BuyerRequirementEnquiryForm from '@/components/BuyerRequirementEnquiryForm';
import FaqAccordion from '@/components/FaqAccordion';

const PRIMARY_KEYWORD = 'Where to Buy Property in Noida';
const RELATED_KEYWORDS = [
  'Best areas to buy property in Noida',
  'Best residential sectors in Noida',
  'Where to buy flats in Noida',
  'Best location for buying a flat in Noida',
  'Noida property buying guide',
];

const PAGE_PATH = '/where-to-buy-property-in-noida';
const META_TITLE = 'Where to Buy Property in Noida? Explore Best Areas | Noida Estate';
const META_DESCRIPTION =
  'Looking for where to buy property in Noida? Explore popular residential sectors, compare locations and find suitable property options based on your budget — Noida Estate.';

export const metadata: Metadata = buildPageMetadata({
  title: META_TITLE,
  description: META_DESCRIPTION,
  path: PAGE_PATH,
  keywords: [PRIMARY_KEYWORD, ...RELATED_KEYWORDS],
  image: '/images/noida-corridor.jpg',
  imageAlt: 'Residential sectors and expressway skyline in Noida — Noida Estate',
});

const RESIDENTIAL_AREAS = [
  {
    name: 'Sector 150 Noida',
    description:
      'Explore residential apartments, planned communities and connectivity to the Noida-Greater Noida Expressway.',
    href: '/property-in-sector-150-noida',
    cta: 'Explore Sector 150 Guide',
  },
  {
    name: 'Sector 137 Noida',
    description:
      'Consider this location for residential apartments, metro connectivity and access to nearby employment hubs.',
    href: '/property-in-sector-137-noida',
    cta: 'Explore Sector 137 Guide',
  },
  {
    name: 'Sector 75 Noida',
    description:
      'Explore established residential communities, daily conveniences and connectivity to other parts of Noida.',
    href: '/affordable-flats-sector-75-noida',
    cta: 'Explore Sector 75 Guide',
  },
  {
    name: 'Sector 76 Noida',
    description: 'Compare residential apartments, nearby facilities and metro connectivity.',
    href: '/ready-to-move-flats-sector-76-noida',
    cta: 'Explore Sector 76 Guide',
  },
  {
    name: 'Sector 128 Noida',
    description: 'Explore premium residential developments and access to the Noida Expressway.',
    href: '/sectors/sector-128-noida',
    cta: 'Explore Sector 128 Guide',
  },
  {
    name: 'Sector 143 Noida',
    description: 'Consider residential options near the expressway and metro connectivity.',
    href: '/noida/looking-for-flats-in-sector-143-noida',
    cta: 'Explore Sector 143 Guide',
  },
  {
    name: 'Greater Noida West',
    description:
      'Explore different residential communities, apartment configurations and property options across different budget ranges.',
    href: '/property-in-greater-noida-west',
    cta: 'Explore Greater Noida West Guide',
  },
];

const LOCATION_CHECKLIST = [
  'Your total property budget.',
  'Preferred BHK configuration.',
  'Distance from your workplace.',
  'Metro and road connectivity.',
  'Nearby schools and hospitals.',
  'Property status and possession timeline.',
  'Legal approvals and RERA registration where applicable.',
];

const FAQS = [
  {
    question: 'Q1. Where should I buy a flat in Noida?',
    answer:
      'You can explore Sector 150, Sector 137, Sector 75, Sector 76 and Sector 128 based on your budget and connectivity preferences.',
  },
  {
    question: 'Q2. Which areas in Noida have residential apartments?',
    answer:
      'Several locations including Sector 75, 76, 137, 143 and 150 have residential apartment developments.',
  },
  {
    question: 'Q3. How can I find a property within my budget in Noida?',
    answer:
      'Define your budget, preferred location and BHK configuration, then compare suitable property options.',
  },
  {
    question: 'Q4. Is Greater Noida West worth considering?',
    answer:
      'Greater Noida West offers multiple residential communities. Compare project quality, connectivity, facilities and legal documentation before buying.',
  },
  {
    question: 'Q5. What should I check before buying property in Noida?',
    answer:
      'Check ownership documents, project approvals, RERA details where applicable, construction status, maintenance charges and possession terms.',
  },
];

export default function WhereToBuyPropertyInNoidaPage() {
  const breadcrumbJsonLd = getBreadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Noida Guides', path: '/noida' },
    { name: 'Where to Buy Property in Noida', path: PAGE_PATH },
  ]);

  const faqJsonLd = getFaqJsonLd(FAQS);

  const webPageJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: META_TITLE,
    description: META_DESCRIPTION,
    url: buildAbsoluteUrl(PAGE_PATH),
    about: {
      '@type': 'Thing',
      name: PRIMARY_KEYWORD,
    },
    keywords: [PRIMARY_KEYWORD, ...RELATED_KEYWORDS].join(', '),
  };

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
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(webPageJsonLd) }}
      />

      {/* Hero Section */}
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center text-xs text-slate-500">
            <Link href="/" className="hover:text-[#0F4C3A]">
              Home
            </Link>
            <span className="mx-2">/</span>
            <Link href="/noida" className="hover:text-[#0F4C3A]">
              Noida Guides
            </Link>
            <span className="mx-2">/</span>
            <span className="text-slate-900">Where to Buy Property in Noida</span>
          </nav>

          <div className="mt-6 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="flex flex-col justify-center lg:col-span-7">
              <p className="text-xs font-medium text-[#0F4C3A]">
                Noida Property Buying Guide · Noida Estate
              </p>
              <h1
                className={`${fraunces.className} mt-3 text-balance text-3xl font-semibold leading-[1.12] tracking-tight text-slate-950 sm:text-5xl`}
              >
                Where to Buy Property in Noida? Explore the Best Residential Areas
              </h1>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                Finding the right property in Noida requires more than just comparing prices.
                Buyers should consider location, connectivity, nearby facilities, property
                configuration and budget before making a decision.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-4">
                <a
                  href="#buyer-requirement-form"
                  className="inline-flex min-h-12 items-center rounded-lg bg-[#0F4C3A] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#0B3B2D]"
                >
                  Find My Property
                </a>
                <Link
                  href="/buy-property-in-noida"
                  className="inline-flex min-h-12 items-center px-3 py-3 text-sm font-medium text-slate-700 hover:text-[#0F4C3A]"
                >
                  Compare Noida Budgets &amp; Guides
                </Link>
              </div>
            </div>

            <div className="relative min-h-[240px] overflow-hidden rounded-xl bg-slate-100 sm:min-h-[320px] lg:col-span-5">
              <Image
                src={SITE_IMAGES.noidaCorridor}
                alt="Residential sectors and expressway skyline in Noida — Noida Estate"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 42vw"
                referrerPolicy="no-referrer"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Main Content + Sticky 7-Field Buyer Enquiry Form */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          <div className="space-y-10 lg:col-span-7">
            {/* Introduction */}
            <article className="space-y-3">
              <h2 className={`${fraunces.className} text-2xl font-semibold text-slate-950`}>
                Introduction
              </h2>
              <p className="text-sm leading-relaxed text-slate-700">
                Finding the right property in Noida requires more than just comparing prices.
                Buyers should consider location, connectivity, nearby facilities, property
                configuration and budget before making a decision.
              </p>
              <p className="text-sm leading-relaxed text-slate-700">
                If you are wondering where to buy property in Noida, several residential areas
                offer different options for families, working professionals and property investors.
              </p>
              <p className="text-sm leading-relaxed text-slate-700">
                Explore popular locations and understand which areas may match your property
                requirements.
              </p>
            </article>

            {/* Best Residential Areas to Explore in Noida */}
            <div className="space-y-4">
              <h2 className={`${fraunces.className} text-2xl font-semibold text-slate-950`}>
                Best Residential Areas to Explore in Noida
              </h2>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {RESIDENTIAL_AREAS.map((area) => (
                  <div
                    key={area.name}
                    className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <MapPin className="h-4 w-4 shrink-0 text-[#0F4C3A]" />
                        <h3 className="text-base font-semibold text-slate-950">{area.name}</h3>
                      </div>
                      <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                        {area.description}
                      </p>
                    </div>
                    <Link
                      href={area.href}
                      className="mt-4 inline-flex min-h-9 items-center gap-1 text-xs font-medium text-[#0F4C3A] hover:underline"
                    >
                      <span>{area.cta}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                ))}
              </div>
            </div>

            {/* How to Choose the Right Property Location? */}
            <div className="rounded-xl border border-slate-200 bg-white p-6">
              <h2 className={`${fraunces.className} text-2xl font-semibold text-slate-950`}>
                How to Choose the Right Property Location?
              </h2>
              <p className="mt-2.5 text-sm text-slate-600">
                Before selecting a property, consider:
              </p>
              <ul className="mt-4 space-y-2.5">
                {LOCATION_CHECKLIST.map((point) => (
                  <li key={point} className="flex items-start gap-2.5 text-sm text-slate-700">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#0F4C3A]" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-sm font-medium text-slate-900">
                Compare different locations before making your final decision.
              </p>
            </div>

            {/* Find Property According to Your Requirements */}
            <article className="space-y-3">
              <h2 className={`${fraunces.className} text-2xl font-semibold text-slate-950`}>
                Find Property According to Your Requirements
              </h2>
              <p className="text-sm leading-relaxed text-slate-700">
                Every property buyer has different priorities. Some buyers prefer affordable
                apartments, while others look for premium residential communities or properties
                near their workplace.
              </p>
              <p className="text-sm leading-relaxed text-slate-700">
                Share your budget, preferred location and property requirements to explore suitable
                options in Noida and Greater Noida.
              </p>
            </article>

            {/* Buyer Enquiry CTA Banner */}
            <div className="rounded-xl border border-[#0F4C3A]/20 bg-[#0F4C3A] p-6 text-white sm:p-7">
              <p className="text-xs font-medium text-emerald-200">
                Buyer Requirement Matching · Noida Estate
              </p>
              <h2 className={`${fraunces.className} mt-2 text-2xl font-semibold text-white`}>
                Find Your Ideal Property in Noida
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-emerald-50/90">
                Tell us your property requirements, and we will help you explore suitable options
                through property developers and verified property partners.
              </p>
              <div className="mt-5">
                <a
                  href="#buyer-requirement-form"
                  className="inline-flex min-h-11 items-center rounded-lg bg-white px-5 py-2.5 text-sm font-semibold text-[#0F4C3A] transition-colors hover:bg-emerald-50"
                >
                  Find My Property
                </a>
              </div>
            </div>

            {/* Frequently Asked Questions */}
            <div>
              <h2 className={`${fraunces.className} text-2xl font-semibold text-slate-950`}>
                Frequently Asked Questions
              </h2>
              <div className="mt-4">
                <FaqAccordion items={FAQS} />
              </div>
            </div>

            {/* Editorial Primary & Related Search Focus */}
            <div className="border-t border-slate-200 pt-6 text-xs leading-relaxed text-slate-600">
              <p>
                <span className="font-semibold text-slate-900">Primary Topic:</span>{' '}
                {PRIMARY_KEYWORD}
              </p>
              <p className="mt-1.5">
                <span className="font-semibold text-slate-900">Related Buyer Searches:</span>{' '}
                {RELATED_KEYWORDS.join(' · ')}
              </p>
            </div>
          </div>

          {/* Sticky 7-Field Buyer Enquiry Form */}
          <aside id="buyer-requirement-form" className="lg:sticky lg:top-24 lg:col-span-5">
            <BuyerRequirementEnquiryForm
              sourcePage="where-to-buy-property-in-noida"
              heading="Find Your Ideal Property in Noida"
              description="Tell us your property requirements, and we will help you explore suitable options through property developers and verified property partners."
              submitLabel="Submit Your Property Requirement"
            />
          </aside>
        </div>
      </section>
    </>
  );
}
