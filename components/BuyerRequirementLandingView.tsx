import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight, Check, Handshake, ClipboardList, ShieldCheck } from 'lucide-react';
import { fraunces, ibmPlexMono } from '@/lib/fonts';
import {
  BUYER_REQUIREMENT_GUIDES,
  type BuyerGuidePageData,
} from '@/lib/data/buyer-guides';
import { LONGTAIL_BUYER_GUIDES } from '@/lib/data/longtail-buyer-guides';
import { ULTRA_LOW_VOLUME_GUIDES } from '@/lib/data/ultra-low-volume-guides';
import { NOIDA_KEYWORD_GUIDES } from '@/lib/data/noida-keyword-guides';
import {
  buildAbsoluteUrl,
  getBreadcrumbJsonLd,
  getFaqJsonLd,
  serializeJsonLd,
} from '@/lib/seo';
import LeadCaptureForm from '@/components/LeadCaptureForm';
import FaqAccordion from '@/components/FaqAccordion';
import SeoUtilityCalculator from '@/components/SeoUtilityCalculator';

interface BuyerRequirementLandingViewProps {
  guide: BuyerGuidePageData;
}

export default function BuyerRequirementLandingView({
  guide,
}: BuyerRequirementLandingViewProps) {
  const breadcrumbJsonLd = getBreadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Buyer Guides', path: '/buy-property-in-noida' },
    { name: guide.navLabel, path: guide.path },
  ]);
  const faqJsonLd = getFaqJsonLd(guide.faqs);
  const primaryKeyword = guide.primaryKeyword ?? guide.keywords[0] ?? guide.navLabel;
  const relatedKeywords =
    guide.relatedKeywords && guide.relatedKeywords.length > 0
      ? guide.relatedKeywords
      : guide.keywords.slice(1, 5);
  const webPageJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: guide.metaTitle,
    description: guide.metaDescription,
    url: buildAbsoluteUrl(guide.path),
    about: {
      '@type': 'Thing',
      name: primaryKeyword,
    },
    keywords: [primaryKeyword, ...relatedKeywords].join(', '),
  };

  const allBuyerGuides = [
    ...BUYER_REQUIREMENT_GUIDES,
    ...LONGTAIL_BUYER_GUIDES,
    ...ULTRA_LOW_VOLUME_GUIDES,
    ...NOIDA_KEYWORD_GUIDES,
  ];
  const relatedGuides = guide.relatedGuideSlugs
    .map((slug) => allBuyerGuides.find((g) => g.slug === slug))
    .filter((g): g is BuyerGuidePageData => Boolean(g));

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

      {/* Editorial Hero */}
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
            <span className="text-slate-900">{guide.navLabel}</span>
          </nav>

          <div className="mt-6 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="flex flex-col justify-center lg:col-span-7">
              <p className="text-xs font-medium text-[#0F4C3A]">{guide.heroEyebrow}</p>
              <h1
                className={`${fraunces.className} mt-3 text-balance text-3xl font-semibold leading-[1.12] tracking-tight text-slate-950 sm:text-5xl`}
              >
                {guide.h1}
              </h1>
              <p className="mt-4 text-base leading-relaxed text-slate-600">{guide.heroSummary}</p>

              <div className="mt-6 flex flex-wrap items-center gap-4">
                <a
                  href="#submit-requirement"
                  className="inline-flex min-h-12 items-center rounded-lg bg-[#0F4C3A] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#0B3B2D]"
                >
                  {guide.formDefaults.ctaLabel}
                </a>
                <Link
                  href="/noida"
                  className="inline-flex min-h-12 items-center px-3 py-3 text-sm font-medium text-slate-700 hover:text-[#0F4C3A]"
                >
                  Explore 2,700 Sector Guides
                </Link>
              </div>
            </div>

            <div className="relative min-h-[240px] overflow-hidden rounded-xl bg-slate-100 sm:min-h-[320px] lg:col-span-5">
              <Image
                src={guide.image}
                alt={guide.imageAlt}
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
            {guide.kpis.map((kpi) => (
              <div key={kpi.label}>
                <dt className="text-xs text-slate-500">{kpi.label}</dt>
                <dd
                  className={`${ibmPlexMono.className} mt-1 text-lg font-semibold text-slate-950 tabular-nums sm:text-xl`}
                >
                  {kpi.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Transparent Buyer-Matching Model Strip */}
      <section className="border-b border-slate-200 bg-[#F8F9FA]">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            <div className="flex items-start gap-3">
              <ClipboardList className="mt-0.5 h-5 w-5 shrink-0 text-[#0F4C3A]" />
              <div>
                <p className="text-sm font-semibold text-slate-950">01. Share Your Requirement Once</p>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">
                  Tell us your real budget, BHK/plot size, and preferred commute—no endless portal calls.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Handshake className="mt-0.5 h-5 w-5 shrink-0 text-[#0F4C3A]" />
              <div>
                <p className="text-sm font-semibold text-slate-950">02. Matched via Vetted Partners</p>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">
                  We hold zero owned stock—we source matching options across builders, local dealers &amp; channel partners.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#0F4C3A]" />
              <div>
                <p className="text-sm font-semibold text-slate-950">03. Compare &amp; Verify Before Visiting</p>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">
                  Review UP-RERA IDs, OC status, Authority registry clearance, and true closing costs upfront.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content + Sticky Buyer Requirement Form */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          <div className="space-y-10 lg:col-span-7">
            {/* Editorial Sections */}
            {guide.sections.map((section) => (
              <article key={section.heading} className="space-y-3">
                <h2 className={`${fraunces.className} text-2xl font-semibold text-slate-950`}>
                  {section.heading}
                </h2>
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph} className="text-sm leading-relaxed text-slate-700">
                    {paragraph}
                  </p>
                ))}
                {section.bullets && (
                  <ul className="space-y-2.5 pt-1">
                    {section.bullets.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#0F4C3A]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </article>
            ))}

            {/* Decision Comparison Table */}
            <div className="space-y-3">
              <h2 className={`${fraunces.className} text-2xl font-semibold text-slate-950`}>
                {guide.comparisonTable.title}
              </h2>
              <p className="text-sm leading-relaxed text-slate-600">
                {guide.comparisonTable.subtitle}
              </p>
              <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
                <table className="min-w-full divide-y divide-slate-200 text-left text-xs sm:text-sm">
                  <thead className="bg-[#F8F9FA]">
                    <tr>
                      {guide.comparisonTable.headers.map((header) => (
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
                    {guide.comparisonTable.rows.map((row) => (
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

            {/* Interactive Budget & EMI Planner */}
            <SeoUtilityCalculator
              marketName={guide.calculatorDefaults.marketName}
              unitLabel={guide.calculatorDefaults.unitLabel}
              defaultPriceLakhs={guide.calculatorDefaults.defaultPriceLakhs}
              minPriceLakhs={guide.calculatorDefaults.minPriceLakhs}
              maxPriceLakhs={guide.calculatorDefaults.maxPriceLakhs}
              defaultYieldPct={guide.calculatorDefaults.defaultYieldPct}
              defaultTab={guide.calculatorDefaults.defaultTab}
            />

            {/* Actionable Buyer Checklist */}
            <div className="rounded-xl border border-slate-200 bg-white p-6">
              <h2 className={`${fraunces.className} text-xl font-semibold text-slate-950`}>
                Noida Estate Buyer Verification Checklist
              </h2>
              <ul className="mt-4 space-y-3">
                {guide.buyingChecklist.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#0F4C3A]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Dedicated Buyer Enquiry CTA Banner */}
            <div className="rounded-xl border border-[#0F4C3A]/20 bg-[#0F4C3A] p-6 text-white sm:p-7">
              <p className="text-xs font-medium text-emerald-200">
                Free Buyer Requirement Matching · Noida Estate
              </p>
              <h2 className={`${fraunces.className} mt-2 text-2xl font-semibold text-white`}>
                {guide.formDefaults.heading}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-emerald-50/90">
                {guide.formDefaults.subheading}
              </p>
              <div className="mt-5 flex flex-wrap items-center gap-4">
                <a
                  href="#submit-requirement"
                  className="inline-flex min-h-11 items-center rounded-lg bg-white px-5 py-2.5 text-sm font-semibold text-[#0F4C3A] transition-colors hover:bg-emerald-50"
                >
                  {guide.formDefaults.ctaLabel}
                </a>
                <span className="text-xs text-emerald-100/90">
                  Zero owned stock · Vetted builders, dealers &amp; UP-RERA partners
                </span>
              </div>
            </div>

            {/* FAQs */}
            <div>
              <h2 className={`${fraunces.className} text-2xl font-semibold text-slate-950`}>
                Frequently Asked Questions
              </h2>
              <div className="mt-4">
                <FaqAccordion items={guide.faqs} />
              </div>
            </div>

            {/* Editorial Primary & Related Search Focus */}
            <div className="border-t border-slate-200 pt-6 text-xs leading-relaxed text-slate-600">
              <p>
                <span className="font-semibold text-slate-900">Buyer Guide Focus:</span>{' '}
                {primaryKeyword}
              </p>
              {relatedKeywords.length > 0 && (
                <p className="mt-1.5">
                  <span className="font-semibold text-slate-900">Related Buyer Searches:</span>{' '}
                  {relatedKeywords.join(' · ')}
                </p>
              )}
            </div>
          </div>

          {/* Sticky Requirement Form */}
          <aside id="submit-requirement" className="lg:sticky lg:top-24 lg:col-span-5">
            <LeadCaptureForm
              sourcePage={`buyer-guide-${guide.slug}`}
              defaultInterest={guide.formDefaults.interest}
              defaultSector={guide.formDefaults.sector}
              defaultBudget={guide.formDefaults.budget}
              propertyTitle={guide.navLabel}
              heading={guide.formDefaults.heading}
              subheading={guide.formDefaults.subheading}
              ctaLabel={guide.formDefaults.ctaLabel}
            />
          </aside>
        </div>
      </section>

      {/* Related Buyer Consultation Guides */}
      <section className="border-t border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-medium text-[#0F4C3A]">Noida Estate Consultation Guides</p>
              <h2 className={`${fraunces.className} mt-1 text-2xl font-semibold text-slate-950`}>
                Explore Related Noida Buying Guides
              </h2>
            </div>
            <Link href="/noida" className="text-xs font-medium text-[#0F4C3A] hover:underline">
              Browse All 2,700 Local Sector Guides →
            </Link>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {relatedGuides.map((rel) => (
              <Link
                key={rel.slug}
                href={rel.path}
                className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-[#F8F9FA] p-5 transition-colors hover:border-[#0F4C3A]/40 hover:bg-white"
              >
                <div>
                  <p className="text-xs text-slate-500">{rel.heroEyebrow.split('·')[0].trim()}</p>
                  <p className="mt-1.5 text-sm font-semibold text-slate-950 transition-colors group-hover:text-[#0F4C3A]">
                    {rel.navLabel}
                  </p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-[#0F4C3A]">
                  <span>Read Buyer Guide</span>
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
