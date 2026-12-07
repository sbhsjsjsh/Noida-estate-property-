import Link from 'next/link';
import { fraunces, ibmPlexMono } from '@/lib/fonts';

export default function SiteFooter() {
  return (
    <footer className="border-t border-slate-200 bg-slate-950 text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand & Advisory Coordinates */}
          <div className="lg:col-span-4">
            <Link
              href="/"
              className={`${fraunces.className} text-2xl font-semibold tracking-tight text-white`}
            >
              Noida Estate
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-400">
              Search-driven Noida real estate portal connecting homebuyers and NRI investors with
              UP-RERA verified duplexes, luxury apartments, and vetted Noida partner realtors.
            </p>
            <div className="mt-6 space-y-1.5 text-sm text-slate-400">
              <p>Tower B, Advant Navis Business Park, Sector 142, Noida 201305</p>
              <p className={`${ibmPlexMono.className} text-slate-300 tabular-nums`}>
                +91 98104 27150 · advisory@noidaestate.in
              </p>
            </div>
          </div>

          {/* Buyer Advisory & Property Categories */}
          <div className="lg:col-span-3">
            <h2 className="text-sm font-semibold text-white">Buyer Consultation</h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link
                  href="/where-to-buy-property-in-noida"
                  className="transition-colors hover:text-white"
                >
                  Where to Buy Property in Noida
                </Link>
              </li>
              <li>
                <Link href="/buy-property-in-noida" className="transition-colors hover:text-white">
                  Buy Property in Noida
                </Link>
              </li>
              <li>
                <Link href="/flats-under-1-crore-in-noida" className="transition-colors hover:text-white">
                  Flats Under 1 Crore in Noida
                </Link>
              </li>
              <li>
                <Link href="/duplex-in-noida" className="transition-colors hover:text-white">
                  Luxury Duplexes in Noida
                </Link>
              </li>
              <li>
                <Link href="/apartments-in-noida" className="transition-colors hover:text-white">
                  3 &amp; 4 BHK Apartments in Noida
                </Link>
              </li>
              <li>
                <Link
                  href="/residential-plots-in-greater-noida"
                  className="transition-colors hover:text-white"
                >
                  Residential Plots in Greater Noida
                </Link>
              </li>
            </ul>
          </div>

          {/* Noida Micro-Markets */}
          <div className="lg:col-span-3">
            <h2 className="text-sm font-semibold text-white">Noida Sector Guides</h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link
                  href="/sectors/sector-150-noida"
                  className="transition-colors hover:text-white"
                >
                  Sector 150 Noida (Green Corridor)
                </Link>
              </li>
              <li>
                <Link
                  href="/sectors/sector-128-noida"
                  className="transition-colors hover:text-white"
                >
                  Sector 128 Noida (Golf Course)
                </Link>
              </li>
              <li>
                <Link
                  href="/sectors/sector-44-noida"
                  className="transition-colors hover:text-white"
                >
                  Sector 44 Noida (Central Metro)
                </Link>
              </li>
              <li>
                <Link
                  href="/sectors/noida-expressway"
                  className="transition-colors hover:text-white"
                >
                  Noida Expressway Corridor
                </Link>
              </li>
              <li>
                <Link
                  href="/property-in-noida-extension"
                  className="transition-colors hover:text-white"
                >
                  Property in Noida Extension
                </Link>
              </li>
              <li>
                <Link
                  href="/noida"
                  className="transition-colors hover:text-white"
                >
                  All 2,500 Noida Local Guides
                </Link>
              </li>
            </ul>
          </div>

          {/* SEO Blog & Realtor Partners */}
          <div className="lg:col-span-2">
            <h2 className="text-sm font-semibold text-white">Editorial &amp; Partners</h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/blog" className="transition-colors hover:text-white">
                  Noida Property Blog
                </Link>
              </li>
              <li>
                <Link href="/for-realtors" className="transition-colors hover:text-white">
                  Partner With Us (Realtors)
                </Link>
              </li>
              <li>
                <Link href="/contact" className="transition-colors hover:text-white">
                  Schedule Site Visit
                </Link>
              </li>
              <li>
                <Link href="/sitemap.xml" className="transition-colors hover:text-white">
                  XML Sitemap
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col justify-between gap-4 border-t border-slate-800 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} Noida Estate. All rights reserved.</p>
          <p>UP-RERA compliant property advisory · Prices indicative and subject to unit availability.</p>
        </div>
      </div>
    </footer>
  );
}
