import type { Metadata } from 'next';
import Link from 'next/link';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import { fraunces, ibmPlexMono } from '@/lib/fonts';
import { buildPageMetadata, getBreadcrumbJsonLd, serializeJsonLd } from '@/lib/seo';
import LeadCaptureForm from '@/components/LeadCaptureForm';

export const metadata: Metadata = buildPageMetadata({
  title: 'Contact Noida Estate – Book a Noida Duplex or Apartment Site Visit',
  description:
    'Contact Noida Estate’s Sector 142 advisory desk to book guided site visits, request UP-RERA verified floor plans, or inquire about Noida realtor partnerships.',
  path: '/contact',
  keywords: [
    'contact Noida Estate',
    'book Noida property site visit',
    'Noida real estate advisor Sector 142',
  ],
  image: '/images/apartment-living.jpg',
});

export default function ContactPage() {
  const breadcrumbJsonLd = getBreadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Contact', path: '/contact' },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbJsonLd) }}
      />

      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
          <nav aria-label="Breadcrumb" className="text-xs text-slate-500">
            <Link href="/" className="hover:text-[#0F4C3A]">
              Home
            </Link>
            <span className="mx-2">/</span>
            <span className="text-slate-900">Contact</span>
          </nav>

          <h1
            className={`${fraunces.className} mt-4 text-balance text-3xl font-semibold tracking-tight text-slate-950 sm:text-5xl`}
          >
            Schedule a Private Noida Site Visit or Advisory Call.
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-600">
            Speak directly with a UP-RERA verified sector specialist covering Sector 150, Sector
            128, Sector 44, Sector 79, Sector 94, and Sector 137.
          </p>
        </div>
      </section>

      <section id="visit-form" className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-xl border border-slate-200 bg-white p-6">
              <h2 className={`${fraunces.className} text-xl font-semibold text-slate-950`}>
                Noida Advisory Office
              </h2>

              <ul className="mt-5 space-y-4 text-sm text-slate-700">
                <li className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#0F4C3A]" />
                  <span>
                    Tower B, 6th Floor, Advant Navis Business Park, Sector 142, Noida Expressway,
                    Uttar Pradesh 201305
                  </span>
                </li>
                <li className="flex items-center gap-3">
                  <Phone className="h-4 w-4 shrink-0 text-[#0F4C3A]" />
                  <span className={`${ibmPlexMono.className} tabular-nums`}>+91 98104 27150</span>
                </li>
                <li className="flex items-center gap-3">
                  <Mail className="h-4 w-4 shrink-0 text-[#0F4C3A]" />
                  <span>advisory@noidaestate.in</span>
                </li>
                <li className="flex items-center gap-3">
                  <Clock className="h-4 w-4 shrink-0 text-[#0F4C3A]" />
                  <span>Mon – Sun · 9:00 AM to 8:00 PM IST</span>
                </li>
              </ul>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-6">
              <h2 className="text-sm font-semibold text-slate-950">Are You a Noida Realtor?</h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Looking to acquire organic buyer leads for your Sector 150, Sector 128, or
                Expressway inventory?
              </p>
              <Link
                href="/for-realtors"
                className="mt-4 inline-flex text-sm font-medium text-[#0F4C3A] hover:underline"
              >
                Visit the Realtor Partner Program →
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7">
            <LeadCaptureForm
              sourcePage="contact-page"
              heading="Book Your Guided Noida Property Tour"
              subheading="We confirm your itinerary, verified floor plan pack, and RERA checklist within 15 minutes."
            />
          </div>
        </div>
      </section>
    </>
  );
}
