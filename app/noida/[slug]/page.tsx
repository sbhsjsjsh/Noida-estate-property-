import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { ArrowUpRight, Check, MapPin, AlertCircle } from 'lucide-react';
import { fraunces, ibmPlexMono } from '@/lib/fonts';
import {
  SEO_LANDING_PAGES,
  getSeoLandingPageBySlug,
  getIndependentKitForSeoPage,
  getMatchedPropertiesForSeoPage,
  getRelatedSeoPages,
} from '@/lib/data/seo-pages';
import {
  buildAbsoluteUrl,
  buildPageMetadata,
  getBreadcrumbJsonLd,
  getFaqJsonLd,
  serializeJsonLd,
} from '@/lib/seo';
import { BUYER_REQUIREMENT_GUIDES } from '@/lib/data/buyer-guides';
import PropertyCard from '@/components/PropertyCard';
import LeadCaptureForm from '@/components/LeadCaptureForm';
import FaqAccordion from '@/components/FaqAccordion';
import SeoUtilityCalculator from '@/components/SeoUtilityCalculator';

interface NoidaSeoPageProps {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = true;
export const revalidate = 86400;

export async function generateStaticParams() {
  // Pre-render the top 100 flagship slugs at build time; remaining 900 pages
  // render on-demand with full SSR HTML and 24-hour ISR caching.
  return SEO_LANDING_PAGES.slice(0, 100).map((page) => ({ slug: page.slug }));
}

export async function generateMetadata({ params }: NoidaSeoPageProps): Promise<Metadata> {
  const { slug } = await params;
  const page = getSeoLandingPageBySlug(slug);
  if (!page) {
    return {
      title: { absolute: 'Page Not Found | Noida Estate' },
      robots: { index: false, follow: false },
    };
  }

  return buildPageMetadata({
    title: page.metaTitle,
    description: page.metaDescription,
    path: page.path,
    keywords: page.keywords,
    image: page.publicImagePath,
    imageAlt: page.imageAlt,
  });
}

export default async function NoidaProgrammaticSeoPage({ params }: NoidaSeoPageProps) {
  const { slug } = await params;
  const page = getSeoLandingPageBySlug(slug);
  if (!page) {
    notFound();
  }

  const matchedProperties = getMatchedPropertiesForSeoPage(page);
  const relatedPages = getRelatedSeoPages(page);
  const independentKit = getIndependentKitForSeoPage(page);
  const isConsultationPage = page.category === 'Buyer Consultation';
  const defaultBudget =
    page.slug.includes('under-1-crore') ||
    page.slug.includes('affordable') ||
    page.slug.includes('2bhk')
      ? '₹50L – ₹1 Cr'
      : isConsultationPage
        ? '₹1 Cr – ₹2 Cr'
        : undefined;

  const breadcrumbJsonLd = getBreadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Noida Guides', path: '/noida' },
    { name: page.h1, path: page.path },
  ]);
  const faqJsonLd = getFaqJsonLd(page.faqs);
  const webPageJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: page.metaTitle,
    description: page.metaDescription,
    url: buildAbsoluteUrl(page.path),
    about: {
      '@type': 'Thing',
      name: page.primaryKeyword,
    },
    keywords: [page.primaryKeyword, ...page.relatedKeywords].join(', '),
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
            <span className="text-slate-900">{page.marketName}</span>
          </nav>

          <div className="mt-6 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="flex flex-col justify-center lg:col-span-7">
              <div className="flex flex-wrap items-center gap-x-2 text-xs text-slate-500">
                <span className="font-medium text-[#0F4C3A]">{page.intentLabel}</span>
                <span aria-hidden="true">·</span>
                <span>{page.corridor}</span>
                <span aria-hidden="true">·</span>
                <span>Noida Estate Verified</span>
              </div>

              <h1
                className={`${fraunces.className} mt-3 text-balance text-3xl font-semibold leading-[1.12] tracking-tight text-slate-950 sm:text-5xl`}
              >
                {page.h1}
              </h1>

              <p className="mt-4 text-base leading-relaxed text-slate-600">{page.intro}</p>

              <div className="mt-6 flex flex-wrap items-center gap-4">
                <a
                  href="#sector-inquiry"
                  className="inline-flex min-h-12 items-center rounded-lg bg-[#0F4C3A] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#0B3B2D]"
                >
                  {isConsultationPage
                    ? `Share ${page.marketName} Requirement`
                    : `Get ${page.marketName} Price Sheet`}
                </a>
                <Link
                  href={isConsultationPage ? '/buy-property-in-noida' : '/properties'}
                  className="inline-flex min-h-12 items-center px-3 py-3 text-sm font-medium text-slate-700 hover:text-[#0F4C3A]"
                >
                  {isConsultationPage ? 'Noida Buyer Consultation Guide' : 'Browse Verified Inventory'}
                </Link>
              </div>
            </div>

            <div className="relative min-h-[240px] overflow-hidden rounded-xl bg-slate-100 sm:min-h-[320px] lg:col-span-5">
              <Image
                src={page.image}
                alt={page.imageAlt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 42vw"
                referrerPolicy="no-referrer"
                className="object-cover"
              />
            </div>
          </div>

          {/* 4-Column Tabular KPI Strip */}
          <dl className="mt-10 grid grid-cols-2 gap-6 border-t border-slate-200 pt-8 lg:grid-cols-4">
            <div>
              <dt className="text-xs text-slate-500">Indicative Band ({page.intentLabel})</dt>
              <dd className={`${ibmPlexMono.className} mt-1 text-lg font-semibold text-[#0F4C3A] tabular-nums sm:text-xl`}>
                {page.ticketRange}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-slate-500">2026 Avg. Sector Rate</dt>
              <dd className={`${ibmPlexMono.className} mt-1 text-lg font-semibold text-slate-950 tabular-nums sm:text-xl`}>
                {page.avgRateSqFt}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-slate-500">3-Year Appreciation</dt>
              <dd className={`${ibmPlexMono.className} mt-1 text-lg font-semibold text-slate-950 tabular-nums sm:text-xl`}>
                {page.appreciation3Yr}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-slate-500">Avg. Rental Yield</dt>
              <dd className={`${ibmPlexMono.className} mt-1 text-lg font-semibold text-slate-950 tabular-nums sm:text-xl`}>
                {page.rentalYield}
              </dd>
            </div>
          </dl>
        </div>
      </section>

      {/* Main Content + Sticky Lead Form */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          <div className="space-y-10 lg:col-span-7">
            {/* Key Buyer Highlights */}
            <div>
              <h2 className={`${fraunces.className} text-2xl font-semibold text-slate-950`}>
                Why Buyers Target {page.intentLabel} in {page.marketName}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">{page.sectorOverview}</p>
              <ul className="mt-5 space-y-3">
                {page.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-slate-700">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#0F4C3A]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Connectivity & Landmarks Table */}
            <div>
              <h2 className={`${fraunces.className} text-2xl font-semibold text-slate-950`}>
                {page.marketName} Connectivity &amp; Local Landmarks
              </h2>
              <div className="mt-4 overflow-hidden rounded-xl border border-slate-200 bg-white">
                <dl className="divide-y divide-slate-200">
                  <div className="grid grid-cols-1 gap-1 px-5 py-3.5 sm:grid-cols-12 sm:gap-4">
                    <dt className="text-xs font-medium text-slate-500 sm:col-span-5">
                      Nearest Metro Access
                    </dt>
                    <dd className="text-sm font-medium text-slate-900 sm:col-span-7">
                      {page.nearestMetro}
                    </dd>
                  </div>
                  <div className="grid grid-cols-1 gap-1 px-5 py-3.5 sm:grid-cols-12 sm:gap-4">
                    <dt className="text-xs font-medium text-slate-500 sm:col-span-5">
                      South Delhi / DND Commute
                    </dt>
                    <dd className="text-sm font-medium text-slate-900 sm:col-span-7">
                      {page.dndDriveTime}
                    </dd>
                  </div>
                  <div className="grid grid-cols-1 gap-1 px-5 py-3.5 sm:grid-cols-12 sm:gap-4">
                    <dt className="text-xs font-medium text-slate-500 sm:col-span-5">
                      Noida Int’l Airport (Jewar)
                    </dt>
                    <dd className="text-sm font-medium text-slate-900 sm:col-span-7">
                      {page.jewarDriveTime}
                    </dd>
                  </div>
                  <div className="grid grid-cols-1 gap-1 px-5 py-3.5 sm:grid-cols-12 sm:gap-4">
                    <dt className="text-xs font-medium text-slate-500 sm:col-span-5">
                      Primary Buyer Profile
                    </dt>
                    <dd className="text-sm font-medium text-slate-900 sm:col-span-7">
                      {page.buyerProfile}
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
                {page.landmarks.map((landmark) => (
                  <div
                    key={landmark}
                    className="flex items-start gap-2 rounded-lg border border-slate-200 bg-white p-3.5 text-xs font-medium text-slate-800"
                  >
                    <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0F4C3A]" />
                    <span>{landmark}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Intent-Specific Data & Cost Decision Table */}
            <div className="space-y-3">
              <h2 className={`${fraunces.className} text-2xl font-semibold text-slate-950`}>
                {independentKit.decisionTable.title}
              </h2>
              <p className="text-sm leading-relaxed text-slate-600">
                {independentKit.decisionTable.subtitle}
              </p>
              <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
                <table className="min-w-full divide-y divide-slate-200 text-left text-xs sm:text-sm">
                  <thead className="bg-[#F8F9FA]">
                    <tr>
                      {independentKit.decisionTable.headers.map((header) => (
                        <th
                          key={header}
                          scope="col"
                          className="whitespace-nowrap px-4 py-3 font-semibold text-slate-900"
                        >
                          {header}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {independentKit.decisionTable.rows.map((row) => (
                      <tr key={row[0]} className="align-top">
                        {row.map((cell, idx) => (
                          <td
                            key={`${row[0]}-${idx}`}
                            className={`px-4 py-3 ${
                              idx === 0
                                ? 'font-medium text-slate-950'
                                : 'text-slate-700 tabular-nums'
                            }`}
                          >
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Interactive Sector EMI, Zero-GST & Rental ROI Calculator */}
            <SeoUtilityCalculator
              marketName={page.marketName}
              unitLabel={independentKit.calculatorDefaults.unitLabel}
              defaultPriceLakhs={independentKit.calculatorDefaults.defaultPriceLakhs}
              minPriceLakhs={independentKit.calculatorDefaults.minPriceLakhs}
              maxPriceLakhs={independentKit.calculatorDefaults.maxPriceLakhs}
              defaultYieldPct={independentKit.calculatorDefaults.defaultYieldPct}
              defaultTab={independentKit.calculatorDefaults.defaultTab}
            />

            {/* Natural Ground-Reality Editorial Section */}
            <article className="space-y-4 border-t border-slate-200 pt-8">
              <p className="text-xs font-medium text-[#0F4C3A]">
                Noida Estate Ground Report · {page.corridor}
              </p>
              <h2 className={`${fraunces.className} text-2xl font-semibold text-slate-950`}>
                {page.editorialHeading}
              </h2>
              <p className="text-sm leading-relaxed text-slate-700">{page.commuteStory}</p>
              <p className="text-sm leading-relaxed text-slate-700">{page.marketPerspective}</p>

              <div className="grid grid-cols-1 gap-4 pt-2 sm:grid-cols-2">
                <div className="rounded-xl border border-slate-200 bg-white p-5">
                  <h3 className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Notable Enclaves &amp; Pockets
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-800">
                    {page.localSocieties}
                  </p>
                </div>
                <div className="rounded-xl border border-slate-200 bg-white p-5">
                  <h3 className="text-xs font-semibold uppercase tracking-wide text-[#0F4C3A]">
                    Practical Buyer Advice
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-700">{page.buyerAdvice}</p>
                </div>
              </div>
            </article>

            {/* Honest Local Strengths vs Watch-Outs */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-slate-200 bg-white p-5">
                <h2 className="text-sm font-semibold text-slate-950">
                  Key Strengths in {page.marketName}
                </h2>
                <ul className="mt-3 space-y-2.5">
                  {independentKit.prosAndCons.pros.map((pro) => (
                    <li key={pro} className="flex items-start gap-2.5 text-xs leading-relaxed text-slate-700 sm:text-sm">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#0F4C3A]" />
                      <span>{pro}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-xl border border-slate-200 bg-white p-5">
                <h2 className="text-sm font-semibold text-slate-950">
                  Local Watch-Outs Before Booking
                </h2>
                <ul className="mt-3 space-y-2.5">
                  {independentKit.prosAndCons.watchOuts.map((caution) => (
                    <li key={caution} className="flex items-start gap-2.5 text-xs leading-relaxed text-slate-700 sm:text-sm">
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
                      <span>{caution}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Step-by-Step Buyer Action Plan */}
            <div>
              <h2 className={`${fraunces.className} text-2xl font-semibold text-slate-950`}>
                4-Step Action Plan for {page.marketName} Buyers
              </h2>
              <ol className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {independentKit.actionSteps.map((step, index) => (
                  <li
                    key={step.title}
                    className="rounded-xl border border-slate-200 bg-white p-4"
                  >
                    <p className={`${ibmPlexMono.className} text-xs font-semibold text-[#0F4C3A]`}>
                      STEP 0{index + 1}
                    </p>
                    <p className="mt-1 text-sm font-semibold text-slate-950">{step.title}</p>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-600">{step.detail}</p>
                  </li>
                ))}
              </ol>
            </div>

            {/* Nearby Comparable Noida Sectors Benchmark */}
            <div>
              <h2 className={`${fraunces.className} text-2xl font-semibold text-slate-950`}>
                Compare {page.marketName} Against Nearby Noida Sectors
              </h2>
              <p className="mt-1.5 text-sm text-slate-600">
                Benchmark 2026 capital rates, 3-year appreciation, and metro reach across similar
                Noida residential pockets.
              </p>
              <div className="mt-4 overflow-x-auto rounded-xl border border-slate-200 bg-white">
                <table className="min-w-full divide-y divide-slate-200 text-left text-xs sm:text-sm">
                  <thead className="bg-[#F8F9FA]">
                    <tr>
                      <th scope="col" className="whitespace-nowrap px-4 py-3 font-semibold text-slate-900">
                        Noida Sector
                      </th>
                      <th scope="col" className="whitespace-nowrap px-4 py-3 font-semibold text-slate-900">
                        2026 Rate / sq.ft
                      </th>
                      <th scope="col" className="whitespace-nowrap px-4 py-3 font-semibold text-slate-900">
                        3-Yr Growth
                      </th>
                      <th scope="col" className="whitespace-nowrap px-4 py-3 font-semibold text-slate-900">
                        Gross Yield
                      </th>
                      <th scope="col" className="whitespace-nowrap px-4 py-3 font-semibold text-slate-900">
                        Compare
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    <tr className="bg-[#0F4C3A]/5">
                      <td className="px-4 py-3 font-semibold text-slate-950">
                        {page.marketName} (Current)
                      </td>
                      <td className={`${ibmPlexMono.className} whitespace-nowrap px-4 py-3 text-slate-900 tabular-nums`}>
                        {page.avgRateSqFt}
                      </td>
                      <td className={`${ibmPlexMono.className} whitespace-nowrap px-4 py-3 text-[#0F4C3A] tabular-nums`}>
                        {page.appreciation3Yr}
                      </td>
                      <td className={`${ibmPlexMono.className} whitespace-nowrap px-4 py-3 text-slate-900 tabular-nums`}>
                        {page.rentalYield}
                      </td>
                      <td className="whitespace-nowrap px-4 py-3 text-xs font-medium text-slate-500">
                        Viewing
                      </td>
                    </tr>
                    {independentKit.nearbyBenchmarks.map((peer) => (
                      <tr key={peer.slugPart}>
                        <td className="px-4 py-3 font-medium text-slate-900">{peer.name}</td>
                        <td className={`${ibmPlexMono.className} whitespace-nowrap px-4 py-3 text-slate-700 tabular-nums`}>
                          {peer.avgRateSqFt}
                        </td>
                        <td className={`${ibmPlexMono.className} whitespace-nowrap px-4 py-3 text-slate-700 tabular-nums`}>
                          {peer.appreciation3Yr}
                        </td>
                        <td className={`${ibmPlexMono.className} whitespace-nowrap px-4 py-3 text-slate-700 tabular-nums`}>
                          {peer.rentalYield}
                        </td>
                        <td className="whitespace-nowrap px-4 py-3">
                          <Link
                            href={peer.comparePath}
                            prefetch={false}
                            className="inline-flex items-center gap-1 text-xs font-medium text-[#0F4C3A] hover:underline"
                          >
                            <span>View Guide</span>
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </Link>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* UP-RERA Advisory Note */}
            <div className="rounded-xl border border-slate-200 bg-white p-6">
              <h2 className="text-sm font-semibold text-slate-950">
                Noida Estate UP-RERA Verification Note
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{page.reraNote}</p>
            </div>

            {/* Dedicated Buyer Enquiry CTA Banner */}
            <div className="rounded-xl border border-[#0F4C3A]/20 bg-[#0F4C3A] p-6 text-white sm:p-7">
              <p className="text-xs font-medium text-emerald-200">
                Direct Buyer Enquiry · Noida Estate Advisory
              </p>
              <h2 className={`${fraunces.className} mt-2 text-2xl font-semibold text-white`}>
                {isConsultationPage
                  ? `Share Your ${page.marketName} Property Requirement`
                  : `Get Verified ${page.marketName} Options Matched to Your Budget`}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-emerald-50/90">
                Tell us your exact budget, BHK requirement, and timeline—Noida Estate connects you
                with vetted builders, local dealers, and UP-RERA channel partners without portal
                spam.
              </p>
              <div className="mt-5 flex flex-wrap items-center gap-4">
                <a
                  href="#sector-inquiry"
                  className="inline-flex min-h-11 items-center rounded-lg bg-white px-5 py-2.5 text-sm font-semibold text-[#0F4C3A] transition-colors hover:bg-emerald-50"
                >
                  {isConsultationPage
                    ? 'Submit Property Requirement'
                    : `Request ${page.marketName} Shortlist`}
                </a>
                <span className="text-xs text-emerald-100/90">
                  Zero owned stock · Verified cost sheets &amp; site visits
                </span>
              </div>
            </div>

            {/* FAQs */}
            <div>
              <h2 className={`${fraunces.className} text-2xl font-semibold text-slate-950`}>
                Frequently Asked Questions
              </h2>
              <div className="mt-4">
                <FaqAccordion items={page.faqs} />
              </div>
            </div>

            {/* Editorial Primary & Related Buyer Topics */}
            <div className="border-t border-slate-200 pt-6 text-xs leading-relaxed text-slate-600">
              <p>
                <span className="font-semibold text-slate-900">Primary Topic:</span>{' '}
                {page.primaryKeyword}
              </p>
              <p className="mt-1.5">
                <span className="font-semibold text-slate-900">Related Buyer Searches:</span>{' '}
                {page.relatedKeywords.join(' · ')}
              </p>
            </div>
          </div>

          {/* Sticky Lead Capture Sidebar */}
          <aside id="sector-inquiry" className="lg:sticky lg:top-24 lg:col-span-5">
            <LeadCaptureForm
              sourcePage={`seo-${page.slug}`}
              defaultInterest={page.formInterest}
              defaultSector="Open to Recommendations"
              defaultBudget={defaultBudget}
              propertyTitle={`${page.intentLabel} in ${page.marketName}`}
              heading={
                isConsultationPage
                  ? `Share Your ${page.marketName} Requirement`
                  : `Request Verified ${page.marketName} Shortlist`
              }
              subheading={
                isConsultationPage
                  ? 'Noida Estate holds zero owned inventory—tell us your budget and BHK need to get matched via vetted builders, local dealers & channel partners.'
                  : 'Receive Noida Estate’s RERA-checked floor plans, exact pricing, and guided site visit slots.'
              }
              ctaLabel={
                isConsultationPage
                  ? 'Submit Property Requirement'
                  : 'Get Verified Floor Plans & Visit'
              }
            />
          </aside>
        </div>
      </section>

      {/* Consultation Advisory Block OR Matched Residences */}
      {isConsultationPage ? (
        <section className="border-t border-slate-200 bg-white">
          <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div className="max-w-2xl">
                <p className="text-xs font-medium text-[#0F4C3A]">
                  Zero-Inventory Buyer Matching · Noida Estate
                </p>
                <h2 className={`${fraunces.className} mt-1 text-2xl font-semibold text-slate-950 sm:text-3xl`}>
                  How Noida Estate Matches Your {page.marketName} Requirement
                </h2>
              </div>
              <Link
                href="/buy-property-in-noida"
                className="text-sm font-medium text-[#0F4C3A] hover:underline"
              >
                Explore All Buyer Guides →
              </Link>
            </div>

            <ol className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
              <li className="rounded-xl border border-slate-200 bg-[#F8F9FA] p-6">
                <p className={`${ibmPlexMono.className} text-xs font-semibold text-[#0F4C3A]`}>
                  01 / SHARE BRIEF
                </p>
                <p className="mt-2 text-base font-semibold text-slate-950">
                  Submit Budget, BHK &amp; Timeline
                </p>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  Tell us your real all-inclusive budget and whether you prefer ready-to-move or
                  under-construction units near {page.marketName}.
                </p>
              </li>
              <li className="rounded-xl border border-slate-200 bg-[#F8F9FA] p-6">
                <p className={`${ibmPlexMono.className} text-xs font-semibold text-[#0F4C3A]`}>
                  02 / PARTNER SOURCING
                </p>
                <p className="mt-2 text-base font-semibold text-slate-950">
                  Vetted Builders, Dealers &amp; Channel Partners
                </p>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  Because Noida Estate owns zero unsold stock, we source unbiased matching options
                  across multiple UP-RERA builders and active local dealers.
                </p>
              </li>
              <li className="rounded-xl border border-slate-200 bg-[#F8F9FA] p-6">
                <p className={`${ibmPlexMono.className} text-xs font-semibold text-[#0F4C3A]`}>
                  03 / VERIFIED SHORTLIST
                </p>
                <p className="mt-2 text-base font-semibold text-slate-950">
                  All-Inclusive Cost Sheets &amp; Site Visits
                </p>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  Review true carpet area, UP stamp duty, and tower OC status upfront before
                  scheduling focused weekend inspections.
                </p>
              </li>
            </ol>

            <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {BUYER_REQUIREMENT_GUIDES.slice(0, 4).map((pillar) => (
                <Link
                  key={pillar.slug}
                  href={pillar.path}
                  className="group flex items-center justify-between gap-3 rounded-lg border border-slate-200 bg-white px-4 py-3.5 transition-colors hover:border-[#0F4C3A]/40"
                >
                  <span className="text-sm font-medium text-slate-900 group-hover:text-[#0F4C3A]">
                    {pillar.navLabel}
                  </span>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-slate-400 group-hover:text-[#0F4C3A]" />
                </Link>
              ))}
            </div>
          </div>
        </section>
      ) : (
        <section className="border-t border-slate-200 bg-white">
          <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-medium text-[#0F4C3A]">Noida Estate Featured Inventory</p>
                <h2 className={`${fraunces.className} mt-1 text-2xl font-semibold text-slate-950 sm:text-3xl`}>
                  Recommended UP-RERA Residences in Noida
                </h2>
              </div>
              <Link
                href="/properties"
                className="text-sm font-medium text-[#0F4C3A] hover:underline"
              >
                View All Residences →
              </Link>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
              {matchedProperties.map((property) => (
                <PropertyCard key={property.slug} property={property} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Internal Cross-Links for Crawl Depth & Topic Authority */}
      <section className="border-t border-slate-200 bg-[#F8F9FA]">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <h2 className={`${fraunces.className} text-xl font-semibold text-slate-950 sm:text-2xl`}>
              Related Noida Estate Local Property Guides
            </h2>
            <Link href="/noida" className="text-xs font-medium text-[#0F4C3A] hover:underline">
              Explore All {SEO_LANDING_PAGES.length.toLocaleString('en-US')} Noida Guides →
            </Link>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {relatedPages.map((rel) => (
              <Link
                key={rel.slug}
                href={rel.path}
                className="group flex flex-col justify-between rounded-lg border border-slate-200 bg-white p-4 transition-colors hover:border-[#0F4C3A]/40"
              >
                <div>
                  <p className="text-xs text-slate-500">
                    {rel.marketName} · {rel.intentLabel}
                  </p>
                  <p className="mt-1.5 text-sm font-medium text-slate-900 transition-colors group-hover:text-[#0F4C3A]">
                    {rel.h1}
                  </p>
                </div>
                <span className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-[#0F4C3A]">
                  <span>View Guide</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
