import type { Metadata } from 'next';
import Link from 'next/link';
import { fraunces } from '@/lib/fonts';
import { PROPERTIES } from '@/lib/data/properties';
import { buildPageMetadata, getBreadcrumbJsonLd, serializeJsonLd } from '@/lib/seo';
import PropertyBrowser from '@/components/PropertyBrowser';
import LeadCaptureForm from '@/components/LeadCaptureForm';

export const metadata: Metadata = buildPageMetadata({
  title: 'Verified Noida Properties – Duplexes, 3 & 4 BHK Apartments & Penthouses',
  description:
    'Browse all UP-RERA verified residential properties in Noida. Filter by duplex, 3 BHK flat, 4 BHK luxury apartment, sector, and budget to book direct site visits.',
  path: '/properties',
  keywords: [
    'Noida property listings',
    'UP-RERA verified flats Noida',
    'duplex and apartments in Noida',
  ],
  image: '/images/hero-noida-duplex.jpg',
});

interface PropertiesPageProps {
  searchParams: Promise<{ q?: string }>;
}

export default async function PropertiesPage({ searchParams }: PropertiesPageProps) {
  const { q } = await searchParams;
  const initialQuery = typeof q === 'string' ? q.slice(0, 80) : '';

  const breadcrumbJsonLd = getBreadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Properties', path: '/properties' },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbJsonLd) }}
      />

      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
          <nav aria-label="Breadcrumb" className="text-xs text-slate-500">
            <Link href="/" className="hover:text-[#0F4C3A]">
              Home
            </Link>
            <span className="mx-2">/</span>
            <span className="text-slate-900">Properties</span>
          </nav>

          <h1
            className={`${fraunces.className} mt-4 text-balance text-3xl font-semibold tracking-tight text-slate-950 sm:text-5xl`}
          >
            All Verified Residences in Noida
          </h1>
          <p className="mt-3 max-w-2xl text-base text-slate-600">
            Filter active duplexes, penthouses, and 3–4 BHK apartments across Sector 150, Sector
            128, Sector 94, Sector 79, Sector 44, and Sector 137.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <PropertyBrowser properties={PROPERTIES} initialQuery={initialQuery} showSearch={true} />
      </section>

      <section className="border-t border-slate-200 bg-white">
        <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8">
          <LeadCaptureForm
            sourcePage="properties-directory"
            heading="Looking for Off-Market or Resale Units in Noida?"
            subheading="Our partner realtors hold verified developer and resale duplexes not listed publicly. Share your exact brief."
          />
        </div>
      </section>
    </>
  );
}
