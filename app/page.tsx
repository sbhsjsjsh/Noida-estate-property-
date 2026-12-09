import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { fraunces, ibmPlexMono } from '@/lib/fonts';
import { PROPERTIES, SITE_IMAGES } from '@/lib/data/properties';
import { SECTORS } from '@/lib/data/sectors';
import { BLOG_POSTS } from '@/lib/data/blogs';
import { BUYER_REQUIREMENT_GUIDES } from '@/lib/data/buyer-guides';
import { getFaqJsonLd, serializeJsonLd } from '@/lib/seo';
import PropertyBrowser from '@/components/PropertyBrowser';
import LeadCaptureForm from '@/components/LeadCaptureForm';
import FaqAccordion from '@/components/FaqAccordion';

const HOME_FAQS = [
  {
    question: 'Which sectors in Noida are best for buying a 4 BHK or 5 BHK luxury duplex?',
    answer:
      'Sector 150 (80% green belt), Sector 128 (18-hole championship golf course), and Sector 94 (zero-km South Delhi gateway) offer the highest concentration of UP-RERA verified double-height duplexes and sky penthouses in Noida.',
  },
  {
    question: 'Are all apartments and duplexes listed on Noida Estate UP-RERA registered?',
    answer:
      'Yes. Every residence listed through Noida Estate carries a verified UP-RERA registration ID, checked Occupancy Certificate (OC) or construction milestone status, and bank-approved project finance eligibility.',
  },
  {
    question: 'How does Noida Estate help Noida realtors generate qualified buyer leads?',
    answer:
      'Noida Estate captures high-intent organic search traffic across duplex, apartment, and sector-specific queries, qualifies buyer budgets and timelines via structured forms, and routes exclusive site-visit inquiries directly to partner Noida realtors.',
  },
  {
    question: 'What is the current starting price for ready-to-move 3 BHK apartments in Noida?',
    answer:
      'Ready-to-move 3 BHK apartments in prime Noida Expressway and Sports City pockets (such as Sector 137 and Sector 79) start around ₹1.65 Cr to ₹2.35 Cr depending on carpet area and metro proximity.',
  },
];

const REALTOR_OUTCOMES = [
  {
    metric: '+148% Qualified Site Visits',
    timeframe: 'Measured across 6 months (Q1–Q2 2026)',
    quote:
      'Before joining Noida Estate, 70% of our portal calls were cold renters or mismatched budgets. Now our Sector 150 and Sector 128 team receives phone-verified 4 BHK duplex buyers requesting weekend site visits with clear ₹4 Cr+ budgets.',
    name: 'Harshvardhan Tyagi',
    role: 'Managing Director, Crestline Realty Advisory, Noida',
  },
  {
    metric: '₹62 Cr Closed Residential Volume',
    timeframe: '14 verified apartment & duplex deals in 9 months',
    quote:
      'Organic readers coming from Noida Estate’s UP-RERA checklist and Sector 128 vs 150 comparison articles arrive informed and ready to shortlist. Our average lead-to-site-visit ratio rose from 11% to 34%.',
    name: 'Nandini Malhotra',
    role: 'Principal Partner, Expressway Estates LLP, Sector 142',
  },
];

export default function HomePage() {
  const faqJsonLd = getFaqJsonLd(HOME_FAQS);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(faqJsonLd) }}
      />

      {/* 1. HERO SECTION — Balanced 2-Column Architectural Split */}
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-16">
          <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="flex flex-col justify-center lg:col-span-6">
              <p className="text-xs font-medium tracking-wide text-[#0F4C3A]">
                Sector 150 · Sector 128 · Sector 44 · Noida Expressway
              </p>

              <h1
                className={`${fraunces.className} mt-4 text-balance text-[clamp(2.25rem,4vw,3.75rem)] font-semibold leading-[1.08] tracking-tight text-slate-950`}
              >
                Verified Duplexes &amp; Luxury Apartments Across Noida.
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600">
                Compare UP-RERA registered 4 &amp; 5 BHK double-height duplexes, move-in-ready 3
                &amp; 4 BHK apartments, and sector-by-sector price trends—with direct floor plans
                and guided site visits arranged by vetted Noida realtors.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="#lead-form"
                  className="inline-flex min-h-12 items-center gap-2 whitespace-nowrap rounded-lg bg-[#0F4C3A] px-6 py-3 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#0B3B2D]"
                >
                  <span>Schedule a Private Site Visit</span>
                  <ArrowRight className="h-4 w-4" />
                </a>

                <Link
                  href="/duplex-in-noida"
                  className="inline-flex min-h-12 items-center gap-1.5 whitespace-nowrap px-3 py-3 text-sm font-medium text-slate-800 transition-colors hover:text-[#0F4C3A]"
                >
                  <span>Explore Noida Duplexes</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-slate-100 pt-5 text-xs text-slate-500">
                <span>UP-RERA Verified Stock</span>
                <span aria-hidden="true">·</span>
                <span>Direct All-Inclusive Cost Sheets</span>
                <span aria-hidden="true">·</span>
                <span>Zero Buyer Brokerage on Primary Units</span>
              </div>
            </div>

            <div className="relative min-h-[280px] overflow-hidden rounded-xl bg-slate-100 sm:min-h-[380px] lg:col-span-6 lg:min-h-[460px]">
              <Image
                src={SITE_IMAGES.heroDuplex}
                alt="Luxury double-height sky duplex tower overlooking golf fairways in Noida"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                referrerPolicy="no-referrer"
                className="object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/85 via-slate-950/35 to-transparent p-5 sm:p-6">
                <p className="text-xs font-medium text-slate-200">
                  Featured Corridor · Sector 128 &amp; Sector 150
                </p>
                <p className={`${fraunces.className} mt-1 text-lg font-medium text-white`}>
                  Golf-Facing 4 &amp; 5 BHK Sky Duplexes Starting at ₹4.85 Cr
                </p>
              </div>
            </div>
          </div>

          {/* Full-width 4-Column Quantitative Proof Row below Hero Split */}
          <dl className="mt-10 grid grid-cols-2 gap-6 border-t border-slate-200 pt-8 lg:grid-cols-4">
            <div>
              <dt className="text-xs text-slate-500">Monthly Organic Buyer Inquiries</dt>
              <dd className={`${ibmPlexMono.className} mt-1.5 text-2xl font-semibold text-slate-950 tabular-nums`}>
                420+
              </dd>
            </div>
            <div>
              <dt className="text-xs text-slate-500">UP-RERA Compliance Audit</dt>
              <dd className={`${ibmPlexMono.className} mt-1.5 text-2xl font-semibold text-slate-950 tabular-nums`}>
                100%
              </dd>
            </div>
            <div>
              <dt className="text-xs text-slate-500">Verified Ticket Range</dt>
              <dd className={`${ibmPlexMono.className} mt-1.5 text-2xl font-semibold text-slate-950 tabular-nums`}>
                ₹1.68 – 9.4 Cr
              </dd>
            </div>
            <div>
              <dt className="text-xs text-slate-500">Avg. Advisor Callback Time</dt>
              <dd className={`${ibmPlexMono.className} mt-1.5 text-2xl font-semibold text-slate-950 tabular-nums`}>
                15 mins
              </dd>
            </div>
          </dl>
        </div>
      </section>

      {/* 2. FEATURED RESIDENCES — Interactive Duplex & Apartment Collection */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-18 lg:px-8">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-[#0F4C3A]">Curated Inventory</p>
            <h2
              className={`${fraunces.className} mt-2 text-balance text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl`}
            >
              Duplexes, Penthouses &amp; Luxury Apartments in Noida
            </h2>
          </div>
          <Link
            href="/properties"
            className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap text-sm font-medium text-[#0F4C3A] hover:text-[#0B3B2D]"
          >
            <span>Open Full Property Directory</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <PropertyBrowser properties={PROPERTIES} showSearch={true} />
      </section>

      {/* 3. NOIDA MICRO-MARKET INTELLIGENCE — Asymmetric Bento Grid */}
      <section className="border-y border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-18 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-medium text-[#0F4C3A]">Sector Research</p>
              <h2
                className={`${fraunces.className} mt-2 text-balance text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl`}
              >
                Compare Noida’s Top Residential Micro-Markets
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                In-depth 2026 pricing per sq.ft, metro &amp; expressway connectivity, and duplex vs.
                apartment availability across Noida’s fastest-appreciating corridors.
              </p>
            </div>
            <Link
              href="/noida"
              className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap text-sm font-medium text-[#0F4C3A] hover:text-[#0B3B2D]"
            >
              <span>Browse All 2,600 Local Guides</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
            {SECTORS.map((sector, index) => {
              const spanClass =
                index === 0 || index === 3 ? 'lg:col-span-7' : 'lg:col-span-5';
              return (
                <Link
                  key={sector.slug}
                  href={`/sectors/${sector.slug}`}
                  className={`group flex flex-col justify-between rounded-xl border border-slate-200 bg-[#F8F9FA] p-6 transition-colors duration-200 hover:border-[#0F4C3A]/40 hover:bg-white sm:p-8 ${spanClass}`}
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
                      <span className="font-medium text-[#0F4C3A]">
                        0{index + 1}. {sector.name}
                      </span>
                      <span className={`${ibmPlexMono.className} font-medium text-slate-700 tabular-nums`}>
                        {sector.threeYearGrowth}
                      </span>
                    </div>

                    <h3
                      className={`${fraunces.className} mt-3 text-2xl font-semibold leading-snug text-slate-950 transition-colors group-hover:text-[#0F4C3A]`}
                    >
                      {sector.headline}
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-slate-600">
                      {sector.connectivitySummary}
                    </p>
                  </div>

                  <div className="mt-6 flex flex-wrap items-end justify-between gap-4 border-t border-slate-200/80 pt-5">
                    <div>
                      <p className="text-xs text-slate-500">Avg. Rate (2026)</p>
                      <p className={`${ibmPlexMono.className} mt-0.5 text-base font-semibold text-slate-950 tabular-nums`}>
                        {sector.avgPriceSqFt} / sq.ft
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1 whitespace-nowrap text-sm font-medium text-[#0F4C3A]">
                      <span>Read Sector Guide</span>
                      <ArrowUpRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>

          {/* Dedicated Buyer-Requirement & Budget Consultation Guides */}
          <div className="mt-12 border-t border-slate-200 pt-10">
            <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-medium text-[#0F4C3A]">
                  Independent Buyer Consultation · Zero Owned Inventory
                </p>
                <h3 className={`${fraunces.className} mt-1 text-2xl font-semibold text-slate-950`}>
                  Search by Budget, BHK, or Noida &amp; Greater Noida West Corridor
                </h3>
              </div>
              <Link
                href="/buy-property-in-noida"
                className="inline-flex items-center gap-1 text-sm font-medium text-[#0F4C3A] hover:underline"
              >
                <span>Start Free Property Consultation</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {BUYER_REQUIREMENT_GUIDES.map((guide) => (
                <Link
                  key={guide.slug}
                  href={guide.path}
                  className="group flex min-h-12 items-center justify-between gap-3 rounded-lg border border-slate-200 bg-[#F8F9FA] px-4 py-3 text-sm font-medium text-slate-900 transition-colors hover:border-[#0F4C3A]/40 hover:bg-white hover:text-[#0F4C3A]"
                >
                  <span>{guide.navLabel}</span>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-slate-400 transition-colors group-hover:text-[#0F4C3A]" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. REALTOR LEAD ENGINE & VERIFIED PROOF — Claim-to-Proof Adjacency */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-18 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <p className="text-xs font-medium text-[#0F4C3A]">For Noida Realtors &amp; Channel Partners</p>
            <h2
              className={`${fraunces.className} mt-2 text-balance text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl`}
            >
              High-Intent Organic Leads Without Shared Portal Noise.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-slate-600">
              Noida Estate ranks across high-value buyer searches—duplexes in Sector 150, golf-view
              apartments in Sector 128, and UP-RERA verification guides—converting organic search
              readers into exclusive, budget-qualified site visits for partner Noida brokerages.
            </p>

            <div className="mt-6 space-y-3 border-t border-slate-200 pt-5 text-sm text-slate-700">
              <p>01. Sector-exclusive routing for duplex and luxury apartment mandates</p>
              <p>02. Budget, sector, and possession timeline captured before handoff</p>
              <p>03. Dedicated SEO landing pages and market research driving inbound traffic</p>
            </div>

            <div className="mt-7">
              <Link
                href="/for-realtors"
                className="inline-flex min-h-11 items-center gap-2 whitespace-nowrap rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-medium text-slate-900 transition-colors hover:border-[#0F4C3A] hover:text-[#0F4C3A]"
              >
                <span>Explore Realtor Lead Plans</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-7">
            {REALTOR_OUTCOMES.map((item) => (
              <div
                key={item.name}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6"
              >
                <div>
                  <p className={`${ibmPlexMono.className} text-lg font-semibold text-[#0F4C3A] tabular-nums`}>
                    {item.metric}
                  </p>
                  <p className="mt-1 text-xs text-slate-500">{item.timeframe}</p>
                  <p className="mt-4 text-sm leading-relaxed text-slate-700">“{item.quote}”</p>
                </div>

                <div className="mt-6 border-t border-slate-100 pt-4">
                  <p className="text-sm font-semibold text-slate-950">{item.name}</p>
                  <p className="text-xs text-slate-500">{item.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. SEO REAL ESTATE BLOG — Latest Buyer Guides & Market Insights */}
      <section className="border-y border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-18 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-medium text-[#0F4C3A]">Noida Estate Editorial</p>
              <h2
                className={`${fraunces.className} mt-2 text-balance text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl`}
              >
                SEO Guides, Price Trends &amp; UP-RERA Checklists
              </h2>
            </div>
            <Link
              href="/blog"
              className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap text-sm font-medium text-[#0F4C3A] hover:text-[#0B3B2D]"
            >
              <span>Read All 6 Market Guides</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-3">
            {BLOG_POSTS.slice(0, 3).map((post) => (
              <article key={post.slug} className="group flex flex-col">
                <Link
                  href={`/blog/${post.slug}`}
                  className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-slate-100"
                >
                  <Image
                    src={post.image}
                    alt={post.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    referrerPolicy="no-referrer"
                    className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </Link>

                <div className="mt-4 flex flex-wrap items-center gap-x-2 text-xs text-slate-500">
                  <span className="font-medium text-[#0F4C3A]">{post.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{post.readTime}</span>
                  <span aria-hidden="true">·</span>
                  <span>{post.publishedAt}</span>
                </div>

                <h3
                  className={`${fraunces.className} mt-2 text-xl font-semibold leading-snug text-slate-950 transition-colors group-hover:text-[#0F4C3A]`}
                >
                  <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                </h3>

                <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-slate-600">
                  {post.excerpt}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 6. LEAD CAPTURE CONVERSION SECTION */}
      <section id="lead-form" className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-18 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <p className="text-xs font-medium text-[#0F4C3A]">Direct Advisory Desk</p>
            <h2
              className={`${fraunces.className} mt-2 text-balance text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl`}
            >
              Get Verified Floor Plans &amp; Book a Guided Noida Tour.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-slate-600">
              Share your target configuration and preferred Noida sector. Receive curated RERA-checked
              duplex or apartment options with exact all-inclusive pricing before stepping on site.
            </p>

            <ol className="mt-8 space-y-5 border-t border-slate-200 pt-6">
              <li>
                <p className="text-sm font-semibold text-slate-950">01. Shortlist Verified Units</p>
                <p className="mt-1 text-sm text-slate-600">
                  We match your budget with OC-ready or UP-RERA compliant towers in Sectors 44, 79,
                  94, 128, 137, and 150.
                </p>
              </li>
              <li>
                <p className="text-sm font-semibold text-slate-950">02. Review True Cost Sheets</p>
                <p className="mt-1 text-sm text-slate-600">
                  Compare carpet-area loading, PLC, club charges, and UP stamp duty upfront.
                </p>
              </li>
              <li>
                <p className="text-sm font-semibold text-slate-950">03. Guided On-Site Inspection</p>
                <p className="mt-1 text-sm text-slate-600">
                  Visit shortlisted duplexes and apartments with a sector specialist on weekdays or
                  weekends.
                </p>
              </li>
            </ol>
          </div>

          <div className="lg:col-span-7">
            <LeadCaptureForm
              sourcePage="home-page"
              heading="Request Verified Floor Plans & Site Visit"
              subheading="Response guaranteed within 15 minutes during advisory hours (9 AM – 8 PM IST)."
            />
          </div>
        </div>
      </section>

      {/* 7. SEO FAQ SECTION */}
      <section className="border-t border-slate-200 bg-white">
        <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8">
          <h2 className={`${fraunces.className} text-2xl font-semibold text-slate-950 sm:text-3xl`}>
            Frequently Asked Questions About Noida Real Estate
          </h2>
          <div className="mt-6">
            <FaqAccordion items={HOME_FAQS} />
          </div>
        </div>
      </section>
    </>
  );
}
