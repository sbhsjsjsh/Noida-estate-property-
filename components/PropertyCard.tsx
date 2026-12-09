import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import type { PropertyListing } from '@/lib/data/properties';
import { fraunces, ibmPlexMono } from '@/lib/fonts';
import { formatIndianNumber } from '@/lib/utils';

interface PropertyCardProps {
  property: PropertyListing;
}

export default function PropertyCard({ property }: PropertyCardProps) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-xl border border-slate-200/90 bg-white transition-colors duration-200 hover:border-slate-300">
      <Link
        href={`/properties/${property.slug}`}
        className="relative block aspect-[4/3] w-full overflow-hidden bg-slate-100"
      >
        <Image
          src={property.image}
          alt={property.imageAlt}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          referrerPolicy="no-referrer"
          className="object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
        />
      </Link>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        {/* Zero-pill unboxed metadata row */}
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500">
          <span className="font-medium text-[#0F4C3A]">{property.type}</span>
          <span aria-hidden="true">·</span>
          <span>{property.sector}</span>
          <span aria-hidden="true">·</span>
          <span>{property.possession}</span>
        </div>

        <h3
          className={`${fraunces.className} mt-2.5 text-xl font-semibold leading-snug text-slate-950 transition-colors group-hover:text-[#0F4C3A]`}
        >
          <Link href={`/properties/${property.slug}`}>{property.title}</Link>
        </h3>

        <p className="mt-1 text-sm font-medium text-slate-700">{property.configuration}</p>

        <p className="mt-2.5 line-clamp-2 text-sm leading-relaxed text-slate-600">
          {property.summary}
        </p>

        {/* Tabular metrics footer */}
        <div className="mt-5 flex items-end justify-between border-t border-slate-100 pt-4">
          <div>
            <p className="text-xs text-slate-500">Indicative Price</p>
            <p className={`${ibmPlexMono.className} mt-0.5 text-lg font-semibold text-slate-950 tabular-nums`}>
              {property.priceDisplay}
            </p>
          </div>
          <div className="text-right">
            <p className="text-xs text-slate-500">Super Area</p>
            <p className={`${ibmPlexMono.className} mt-0.5 text-sm font-medium text-slate-700 tabular-nums`}>
              {formatIndianNumber(property.areaSqFt)} sq.ft
            </p>
          </div>
        </div>

        <div className="mt-4 flex items-center justify-between pt-1 text-xs">
          <span className={`${ibmPlexMono.className} text-slate-500 tabular-nums`}>
            RERA: {property.reraId}
          </span>
          <Link
            href={`/properties/${property.slug}`}
            className="inline-flex items-center gap-1 whitespace-nowrap font-medium text-[#0F4C3A] transition-colors hover:text-[#0B3B2D]"
          >
            <span>Inspect Floor Plan</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}
