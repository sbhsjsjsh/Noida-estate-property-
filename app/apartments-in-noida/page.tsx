import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { fraunces, ibmPlexMono } from '@/lib/fonts';
import { getApartmentInventory, SITE_IMAGES } from '@/lib/data/properties';
import { getBreadcrumbJsonLd, getFaqJsonLd, serializeJsonLd } from '@/lib/seo';
import PropertyCard from '@/components/PropertyCard';
import LeadCaptureForm from '@/components/LeadCaptureForm';
import EmiCalculator from '@/components/EmiCalculator';
import FaqAccordion from '@/components/FaqAccordion';

export const metadata: Metadata = {
  title: 'Apartments in Noida (2026) – Ready-to-Move 3 BHK & 4 BHK Flats',
  description:
    'Buy UP-RERA verified 3 BHK and 4 BHK luxury apartments in Noida across Sector 44, Sector 79, Sector 137 & Noida Expressway. Zero GST OC-ready options with site visits.',
  alternates: { canonical: '/apartments-in-noida' },
  openGraph: {
    title: '3 BHK & 4 BHK Luxury Apartments in Noida | Noida Estate',
    description:
      'Verified ready-to-move 3 BHK & 4 BHK apartments in Sector 44, Sector 79, and Sector 137 Noida with metro connectivity and transparent pricing.',
    images: [{ url: '/images/apartment-tower.jpg', width: 1200, height: 900 }],
  },
};

const APARTMENT_BENCHMARKS = [
  {
    sector: 'Sector 137, Noida',
    config: '3 BHK (1,750 sq.ft)',
    price: '₹1.68 Cr',
    rental: '₹52,000 / mo',
    commute: '4 mins walk to Sector 137 Metro',
  },
  {
    sector: 'Sector 79, Noida',
    config: '3 BHK + Utility (2,160 sq.ft)',
    price: '₹2.35 Cr',
    rental: '₹62,000 / mo',
    commute: '6 mins to Sector 101 Aqua Metro',
  },
  {
    sector: 'Sector 44, Noida',
    config: '4 BHK + Study (2,900 sq.ft)',
    price: '₹3.95 Cr',
    rental: '₹1.05 Lakh / mo',
    commute: '5 mins to Botanical Garden Interchange',
  },
];

const APARTMENT_FAQS = [
  {
    question: 'Which Noida sectors offer ready-to-move 3 BHK apartments near Metro stations?',
    answer:
      'Sector 137 (Sector 137 Aqua Metro), Sector 79 (Sector 101 Metro), and Sector 44 (Botanical Garden Blue & Magenta Interchange) offer the strongest ready-to-move 3 BHK and 4 BHK apartment inventory within 5–7 minutes of metro stations.',
  },
  {
    question: 'Do I save GST when buying a ready-to-move apartment in Noida?',
    answer:
      'Yes. Properties that have received an Occupancy Certificate (OC) from the Noida Authority attract 0% GST, saving homebuyers 5% upfront compared to under-construction apartments.',
  },
  {
    question: 'What rental yield can investors expect from apartments on Noida Expressway?',
    answer:
      'Well-maintained 3 BHK apartments in Sector 137 and Sector 44 typically earn 3.8% to 4.4% gross annual rental yield due to steady demand from IT SEZ executives and South Delhi commuters.',
  },
];

export default function ApartmentsInNoidaPage() {
  const apartments = getApartmentInventory();
  const breadcrumbJsonLd = getBreadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Apartments in Noida', path: '/apartments-in-noida' },
  ]);
  const faqJsonLd = getFaqJsonLd(APARTMENT_FAQS);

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
            <span className="text-slate-900">Apartments in Noida</span>
          </nav>

          <div className="mt-6 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="flex flex-col justify-center lg:col-span-6">
              <p className="text-xs font-medium text-[#0F4C3A]">
                Ready-to-Move 3 BHK &amp; 4 BHK Flats · Zero GST OC Stock
              </p>
              <h1
                className={`${fraunces.className} mt-3 text-balance text-[clamp(2.1rem,3.8vw,3.4rem)] font-semibold leading-[1.1] tracking-tight text-slate-950`}
              >
                3 BHK &amp; 4 BHK Luxury Apartments in Noida.
              </h1>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                Move-in-ready residential towers across Central Noida, Sports City Sector 79, and
                the Noida Expressway IT corridor—vetted for OC status, bank loan approval, and high
                corporate rental liquidity.
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-4">
                <a
                  href="#apartment-inquiry"
                  className="inline-flex min-h-12 items-center gap-2 whitespace-nowrap rounded-lg bg-[#0F4C3A] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#0B3B2D]"
                >
                  <span>Book Apartment Site Visit</span>
                  <ArrowRight className="h-4 w-4" />
                </a>
                <Link
                  href="/blog/best-sectors-for-luxury-apartments-in-noida"
                  className="inline-flex min-h-12 items-center px-3 py-3 text-sm font-medium text-slate-700 hover:text-[#0F4C3A]"
                >
                  Compare Best Apartment Sectors
                </Link>
              </div>
            </div>

            <div className="relative min-h-[260px] overflow-hidden rounded-xl bg-slate-100 sm:min-h-[340px] lg:col-span-6">
              <Image
                src={SITE_IMAGES.apartmentTower}
                alt="Luxury residential apartment towers along tree-lined boulevard in Noida"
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

      {/* Apartment Listings */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className={`${fraunces.className} text-3xl font-semibold text-slate-950`}>
            Curated 3 BHK &amp; 4 BHK Noida Apartments
          </h2>
          <p className="mt-2 text-sm text-slate-600">
            Immediate possession inventory with verified society maintenance records and clear title
            chains.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {apartments.map((property) => (
            <PropertyCard key={property.slug} property={property} />
          ))}
        </div>
      </section>

      {/* Rental & Capital Benchmark Table */}
      <section className="border-y border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <h2 className={`${fraunces.className} text-2xl font-semibold text-slate-950 sm:text-3xl`}>
            Noida Apartment Capital &amp; Rental Yield Comparison
          </h2>

          <div className="mt-6 overflow-x-auto rounded-xl border border-slate-200">
            <table className="w-full min-w-[640px] border-collapse text-left text-sm">
              <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-700">
                <tr>
                  <th className="px-5 py-3.5">Sector</th>
                  <th className="px-5 py-3.5">Popular Config</th>
                  <th className="px-5 py-3.5">Indicative Price</th>
                  <th className="px-5 py-3.5">Avg. Monthly Rent</th>
                  <th className="px-5 py-3.5">Metro Connectivity</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                {APARTMENT_BENCHMARKS.map((row) => (
                  <tr key={row.sector} className="hover:bg-slate-50/70">
                    <td className="px-5 py-4 font-medium text-slate-950">{row.sector}</td>
                    <td className="px-5 py-4 text-slate-700">{row.config}</td>
                    <td className={`${ibmPlexMono.className} px-5 py-4 font-semibold text-[#0F4C3A] tabular-nums`}>
                      {row.price}
                    </td>
                    <td className={`${ibmPlexMono.className} px-5 py-4 text-slate-700 tabular-nums`}>
                      {row.rental}
                    </td>
                    <td className="px-5 py-4 text-slate-600">{row.commute}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* EMI + Lead Capture */}
      <section id="apartment-inquiry" className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <EmiCalculator defaultPriceCrores={2.35} />
          </div>
          <div className="lg:col-span-5">
            <LeadCaptureForm
              sourcePage="apartments-in-noida"
              defaultInterest="3 BHK Luxury Apartment"
              defaultSector="Sector 79, Noida"
              heading="Get Shortlisted 3 & 4 BHK Flats"
              subheading="Tell us your office commute and budget for a tailored Noida apartment shortlist."
              ctaLabel="Request Verified Flat Options"
              compact
            />
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="border-t border-slate-200 bg-white">
        <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8">
          <h2 className={`${fraunces.className} text-2xl font-semibold text-slate-950 sm:text-3xl`}>
            Apartments in Noida — Frequently Asked Questions
          </h2>
          <div className="mt-6">
            <FaqAccordion items={APARTMENT_FAQS} />
          </div>
        </div>
      </section>
    </>
  );
}
