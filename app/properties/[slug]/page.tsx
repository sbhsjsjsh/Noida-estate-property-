import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { Check, MapPin, ShieldCheck } from 'lucide-react';
import { fraunces, ibmPlexMono } from '@/lib/fonts';
import { PROPERTIES, getPropertyBySlug } from '@/lib/data/properties';
import {
  buildPageMetadata,
  getBreadcrumbJsonLd,
  getFaqJsonLd,
  getSiteUrl,
  serializeJsonLd,
} from '@/lib/seo';
import LeadCaptureForm from '@/components/LeadCaptureForm';
import EmiCalculator from '@/components/EmiCalculator';
import FaqAccordion from '@/components/FaqAccordion';
import PropertyCard from '@/components/PropertyCard';

interface PropertyPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return PROPERTIES.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PropertyPageProps): Promise<Metadata> {
  const { slug } = await params;
  const property = getPropertyBySlug(slug);
  if (!property) {
    return { title: 'Property Not Found', robots: { index: false, follow: false } };
  }

  return buildPageMetadata({
    title: property.seoTitle,
    description: property.seoDescription,
    path: `/properties/${property.slug}`,
    keywords: [
      property.title,
      property.configuration,
      property.sector,
      `${property.type} in Noida`,
      property.reraId,
    ],
    image: property.publicImagePath,
    imageAlt: property.imageAlt,
  });
}

export default async function PropertyDetailPage({ params }: PropertyPageProps) {
  const { slug } = await params;
  const property = getPropertyBySlug(slug);
  if (!property) {
    notFound();
  }

  const siteUrl = getSiteUrl();
  const related = PROPERTIES.filter((p) => p.slug !== property.slug).slice(0, 3);

  const listingJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'RealEstateListing',
    name: property.title,
    description: property.summary,
    url: `${siteUrl}/properties/${property.slug}`,
    image: `${siteUrl}${property.publicImagePath}`,
    offers: {
      '@type': 'Offer',
      price: Math.round(property.priceCrores * 10000000),
      priceCurrency: 'INR',
      availability: 'https://schema.org/InStock',
    },
    address: {
      '@type': 'PostalAddress',
      streetAddress: property.sector,
      addressLocality: 'Noida',
      addressRegion: 'Uttar Pradesh',
      addressCountry: 'IN',
    },
  };

  const breadcrumbJsonLd = getBreadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Properties', path: '/properties' },
    { name: property.title, path: `/properties/${property.slug}` },
  ]);

  const faqJsonLd = getFaqJsonLd(property.faqs);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(listingJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(faqJsonLd) }}
      />

      {/* Property Header */}
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center text-xs text-slate-500">
            <Link href="/" className="hover:text-[#0F4C3A]">
              Home
            </Link>
            <span className="mx-2">/</span>
            <Link href="/properties" className="hover:text-[#0F4C3A]">
              Properties
            </Link>
            <span className="mx-2">/</span>
            <span className="text-slate-900">{property.title}</span>
          </nav>

          <div className="mt-5 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <div className="flex flex-wrap items-center gap-x-2 text-xs text-slate-500">
                <span className="font-medium text-[#0F4C3A]">{property.type}</span>
                <span aria-hidden="true">·</span>
                <span>{property.sector}</span>
                <span aria-hidden="true">·</span>
                <span>{property.possession}</span>
                <span aria-hidden="true">·</span>
                <span className={`${ibmPlexMono.className} tabular-nums`}>
                  UP-RERA: {property.reraId}
                </span>
              </div>

              <h1
                className={`${fraunces.className} mt-2 text-balance text-3xl font-semibold tracking-tight text-slate-950 sm:text-5xl`}
              >
                {property.title}
              </h1>

              <p className="mt-2 text-base text-slate-600">
                {property.configuration} · {property.floorInfo}
              </p>
            </div>

            <div className="flex flex-wrap items-end gap-6 border-t border-slate-100 pt-4 lg:border-t-0 lg:pt-0">
              <div>
                <p className="text-xs text-slate-500">Indicative Price</p>
                <p className={`${ibmPlexMono.className} text-3xl font-semibold text-slate-950 tabular-nums`}>
                  {property.priceDisplay}
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-500">Rate</p>
                <p className={`${ibmPlexMono.className} text-base font-medium text-slate-700 tabular-nums`}>
                  {property.pricePerSqFt}
                </p>
              </div>
            </div>
          </div>

          {/* Primary Architectural Image */}
          <div className="relative mt-8 aspect-[16/9] w-full overflow-hidden rounded-xl bg-slate-100">
            <Image
              src={property.image}
              alt={property.imageAlt}
              fill
              priority
              sizes="(max-width: 1280px) 100vw, 1200px"
              referrerPolicy="no-referrer"
              className="object-cover"
            />
          </div>

          {/* 4-Column Quick Spec Strip */}
          <dl className="mt-6 grid grid-cols-2 gap-6 border-t border-slate-200 pt-6 lg:grid-cols-4">
            <div>
              <dt className="text-xs text-slate-500">Super Built-Up Area</dt>
              <dd className={`${ibmPlexMono.className} mt-1 text-lg font-semibold text-slate-950 tabular-nums`}>
                {property.areaSqFt.toLocaleString('en-IN')} sq.ft
              </dd>
            </div>
            <div>
              <dt className="text-xs text-slate-500">RERA Carpet Area</dt>
              <dd className={`${ibmPlexMono.className} mt-1 text-lg font-semibold text-slate-950 tabular-nums`}>
                {property.carpetSqFt.toLocaleString('en-IN')} sq.ft
              </dd>
            </div>
            <div>
              <dt className="text-xs text-slate-500">Orientation / View</dt>
              <dd className="mt-1 text-sm font-medium text-slate-900">{property.facing}</dd>
            </div>
            <div>
              <dt className="text-xs text-slate-500">Parking Allocation</dt>
              <dd className="mt-1 text-sm font-medium text-slate-900">{property.parking}</dd>
            </div>
          </dl>
        </div>
      </section>

      {/* Main Content + Sticky Lead Sidebar */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          <div className="space-y-12 lg:col-span-7">
            {/* Overview & Highlights */}
            <div>
              <h2 className={`${fraunces.className} text-2xl font-semibold text-slate-950`}>
                Architectural Highlights
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">{property.summary}</p>
              <ul className="mt-5 space-y-3">
                {property.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-slate-700">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#0F4C3A]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Specifications Table */}
            <div>
              <h2 className={`${fraunces.className} text-2xl font-semibold text-slate-950`}>
                Technical Specifications &amp; RERA Details
              </h2>
              <div className="mt-4 overflow-hidden rounded-xl border border-slate-200 bg-white">
                <dl className="divide-y divide-slate-200">
                  {property.specifications.map((spec) => (
                    <div
                      key={spec.label}
                      className="grid grid-cols-1 gap-1 px-5 py-3.5 sm:grid-cols-12 sm:gap-4"
                    >
                      <dt className="text-xs font-medium text-slate-500 sm:col-span-5">
                        {spec.label}
                      </dt>
                      <dd className="text-sm font-medium text-slate-900 sm:col-span-7">
                        {spec.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>

            {/* Connectivity */}
            <div>
              <div className="flex items-center justify-between gap-4">
                <h2 className={`${fraunces.className} text-2xl font-semibold text-slate-950`}>
                  Location &amp; Connectivity
                </h2>
                <Link
                  href={`/sectors/${property.sectorSlug}`}
                  className="text-xs font-medium text-[#0F4C3A] hover:underline"
                >
                  Explore {property.sector} Guide
                </Link>
              </div>

              <div className="mt-4 divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white">
                {property.connectivity.map((item) => (
                  <div
                    key={item.label}
                    className="flex items-center justify-between gap-4 px-5 py-3.5 text-sm"
                  >
                    <span className="flex items-center gap-2.5 text-slate-700">
                      <MapPin className="h-4 w-4 shrink-0 text-slate-400" />
                      {item.label}
                    </span>
                    <span className={`${ibmPlexMono.className} shrink-0 text-xs font-medium text-slate-900 tabular-nums`}>
                      {item.distance}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Amenities */}
            <div>
              <h2 className={`${fraunces.className} text-2xl font-semibold text-slate-950`}>
                Clubhouse &amp; Lifestyle Amenities
              </h2>
              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {property.amenities.map((amenity) => (
                  <div
                    key={amenity}
                    className="flex items-center gap-2.5 rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm text-slate-800"
                  >
                    <ShieldCheck className="h-4 w-4 shrink-0 text-[#0F4C3A]" />
                    <span>{amenity}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* EMI Estimator */}
            <EmiCalculator defaultPriceCrores={property.priceCrores} />

            {/* FAQs */}
            {property.faqs.length > 0 && (
              <div>
                <h2 className={`${fraunces.className} text-2xl font-semibold text-slate-950`}>
                  Property Questions &amp; Answers
                </h2>
                <div className="mt-4">
                  <FaqAccordion items={property.faqs} />
                </div>
              </div>
            )}
          </div>

          {/* Sticky Inquiry Form */}
          <aside className="lg:sticky lg:top-24 lg:col-span-5">
            <LeadCaptureForm
              sourcePage={`property-${property.slug}`}
              propertyTitle={`${property.title} (${property.sector})`}
              defaultInterest={
                property.type === 'Apartment'
                  ? `${property.bedrooms} BHK Luxury Apartment`
                  : '4 BHK / 5 BHK Luxury Duplex'
              }
              defaultSector={property.sector}
              heading="Request Verified Floor Plan & Price Sheet"
              subheading="Connect directly with our sector specialist for unit availability and private inspection."
              ctaLabel="Schedule Private Site Visit"
            />
          </aside>
        </div>
      </section>

      {/* Related Listings */}
      <section className="border-t border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <h2 className={`${fraunces.className} text-2xl font-semibold text-slate-950 sm:text-3xl`}>
            Similar Verified Residences in Noida
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {related.map((item) => (
              <PropertyCard key={item.slug} property={item} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
