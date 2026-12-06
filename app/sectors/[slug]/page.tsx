import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { Check } from 'lucide-react';
import { fraunces, ibmPlexMono } from '@/lib/fonts';
import { SECTORS, getSectorBySlug } from '@/lib/data/sectors';
import { PROPERTIES } from '@/lib/data/properties';
import { buildPageMetadata, getBreadcrumbJsonLd, getFaqJsonLd, serializeJsonLd } from '@/lib/seo';
import PropertyCard from '@/components/PropertyCard';
import LeadCaptureForm from '@/components/LeadCaptureForm';
import FaqAccordion from '@/components/FaqAccordion';

interface SectorPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return SECTORS.map((sector) => ({ slug: sector.slug }));
}

export async function generateMetadata({ params }: SectorPageProps): Promise<Metadata> {
  const { slug } = await params;
  const sector = getSectorBySlug(slug);
  if (!sector) {
    return { title: 'Sector Not Found', robots: { index: false, follow: false } };
  }

  return buildPageMetadata({
    title: sector.seoTitle,
    description: sector.seoDescription,
    path: `/sectors/${sector.slug}`,
    keywords: [
      sector.name,
      `${sector.name} duplex`,
      `${sector.name} apartments`,
      `${sector.name} property rates 2026`,
    ],
    image: sector.publicImagePath,
    imageAlt: sector.imageAlt,
  });
}

export default async function SectorGuidePage({ params }: SectorPageProps) {
  const { slug } = await params;
  const sector = getSectorBySlug(slug);
  if (!sector) {
    notFound();
  }

  const sectorProperties = PROPERTIES.filter((p) => p.sectorSlug === sector.slug);
  const displayProperties =
    sectorProperties.length > 0 ? sectorProperties : PROPERTIES.slice(0, 3);

  const breadcrumbJsonLd = getBreadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: sector.name, path: `/sectors/${sector.slug}` },
  ]);
  const faqJsonLd = getFaqJsonLd(sector.faqs);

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

      {/* Sector Hero */}
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
          <nav aria-label="Breadcrumb" className="text-xs text-slate-500">
            <Link href="/" className="hover:text-[#0F4C3A]">
              Home
            </Link>
            <span className="mx-2">/</span>
            <span className="text-slate-900">{sector.name}</span>
          </nav>

          <div className="mt-6 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="flex flex-col justify-center lg:col-span-6">
              <p className="text-xs font-medium text-[#0F4C3A]">
                Noida Micro-Market Guide · 2026 Market Data
              </p>
              <h1
                className={`${fraunces.className} mt-3 text-balance text-3xl font-semibold leading-tight tracking-tight text-slate-950 sm:text-5xl`}
              >
                {sector.name} Real Estate &amp; Property Guide
              </h1>
              <p className="mt-4 text-base leading-relaxed text-slate-600">{sector.overview}</p>
              <p className="mt-4 text-xs text-slate-500">{sector.connectivitySummary}</p>
            </div>

            <div className="relative min-h-[260px] overflow-hidden rounded-xl bg-slate-100 sm:min-h-[340px] lg:col-span-6">
              <Image
                src={sector.image}
                alt={sector.imageAlt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                referrerPolicy="no-referrer"
                className="object-cover"
              />
            </div>
          </div>

          <dl className="mt-10 grid grid-cols-2 gap-6 border-t border-slate-200 pt-8 lg:grid-cols-4">
            <div>
              <dt className="text-xs text-slate-500">Average Rate (2026)</dt>
              <dd className={`${ibmPlexMono.className} mt-1 text-xl font-semibold text-slate-950 tabular-nums`}>
                {sector.avgPriceSqFt}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-slate-500">3-Year Appreciation</dt>
              <dd className={`${ibmPlexMono.className} mt-1 text-xl font-semibold text-[#0F4C3A] tabular-nums`}>
                {sector.threeYearGrowth}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-slate-500">Typical Rental Yield</dt>
              <dd className={`${ibmPlexMono.className} mt-1 text-xl font-semibold text-slate-950 tabular-nums`}>
                {sector.rentalYield}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-slate-500">Ideal Buyer Profile</dt>
              <dd className="mt-1 text-sm font-medium text-slate-900">{sector.bestFor}</dd>
            </div>
          </dl>
        </div>
      </section>

      {/* Main Sector Analysis + Lead Capture */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          <div className="space-y-10 lg:col-span-7">
            <div>
              <h2 className={`${fraunces.className} text-2xl font-semibold text-slate-950`}>
                Why Homebuyers &amp; Investors Choose {sector.name}
              </h2>
              <ul className="mt-4 space-y-3">
                {sector.whyBuyersChoose.map((point) => (
                  <li key={point} className="flex items-start gap-3 text-sm text-slate-700">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#0F4C3A]" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className={`${fraunces.className} text-2xl font-semibold text-slate-950`}>
                Duplex &amp; Apartment Price Bands in {sector.name}
              </h2>
              <div className="mt-4 overflow-x-auto rounded-xl border border-slate-200 bg-white">
                <table className="w-full min-w-[480px] border-collapse text-left text-sm">
                  <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-700">
                    <tr>
                      <th className="px-5 py-3">Property Format</th>
                      <th className="px-5 py-3">Typical Super Area</th>
                      <th className="px-5 py-3">2026 Price Band</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {sector.duplexAndApartmentMix.map((row) => (
                      <tr key={row.category}>
                        <td className="px-5 py-3.5 font-medium text-slate-950">{row.category}</td>
                        <td className={`${ibmPlexMono.className} px-5 py-3.5 text-slate-700 tabular-nums`}>
                          {row.typicalSize}
                        </td>
                        <td className={`${ibmPlexMono.className} px-5 py-3.5 font-semibold text-[#0F4C3A] tabular-nums`}>
                          {row.priceBand}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div>
              <h2 className={`${fraunces.className} text-2xl font-semibold text-slate-950`}>
                Key Infrastructure Catalysts
              </h2>
              <ul className="mt-4 space-y-2.5 text-sm text-slate-700">
                {sector.infrastructureCatalysts.map((item, idx) => (
                  <li key={item}>
                    <span className={`${ibmPlexMono.className} mr-2 text-xs font-semibold text-[#0F4C3A]`}>
                      0{idx + 1}.
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {sector.faqs.length > 0 && (
              <div>
                <h2 className={`${fraunces.className} text-2xl font-semibold text-slate-950`}>
                  {sector.name} FAQs
                </h2>
                <div className="mt-4">
                  <FaqAccordion items={sector.faqs} />
                </div>
              </div>
            )}
          </div>

          <aside className="lg:sticky lg:top-24 lg:col-span-5">
            <LeadCaptureForm
              sourcePage={`sector-${sector.slug}`}
              defaultSector={sector.name}
              heading={`Shortlist Verified Homes in ${sector.name}`}
              subheading="Get RERA-checked duplex & apartment availability sheets with exact pricing."
              ctaLabel={`Request ${sector.name} Shortlist`}
            />
          </aside>
        </div>
      </section>

      {/* Featured Properties in Sector */}
      <section className="border-t border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className={`${fraunces.className} text-2xl font-semibold text-slate-950 sm:text-3xl`}>
                Featured Residences Around {sector.name}
              </h2>
            </div>
            <div className="flex flex-wrap gap-4 text-xs font-medium text-slate-600">
              {SECTORS.filter((s) => s.slug !== sector.slug).map((other) => (
                <Link
                  key={other.slug}
                  href={`/sectors/${other.slug}`}
                  className="hover:text-[#0F4C3A] hover:underline"
                >
                  {other.name} Guide
                </Link>
              ))}
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {displayProperties.map((property) => (
              <PropertyCard key={property.slug} property={property} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
