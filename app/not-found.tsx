import Link from 'next/link';
import { fraunces } from '@/lib/fonts';

export default function NotFound() {
  return (
    <section className="mx-auto flex max-w-2xl flex-col items-center px-4 py-24 text-center sm:px-6">
      <p className="text-xs font-medium text-[#0F4C3A]">404 · Page Not Found</p>
      <h1 className={`${fraunces.className} mt-3 text-3xl font-semibold text-slate-950 sm:text-4xl`}>
        We could not find that Noida Estate page.
      </h1>
      <p className="mt-3 text-sm leading-relaxed text-slate-600">
        Explore our verified Noida duplexes, ready-to-move apartments, or browse our latest sector
        guides and market blog.
      </p>
      <div className="mt-7 flex flex-wrap justify-center gap-3">
        <Link
          href="/"
          className="inline-flex min-h-11 items-center rounded-lg bg-[#0F4C3A] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#0B3B2D]"
        >
          Back to Home
        </Link>
        <Link
          href="/duplex-in-noida"
          className="inline-flex min-h-11 items-center rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-medium text-slate-900 hover:bg-slate-50"
        >
          Browse Duplexes
        </Link>
        <Link
          href="/blog"
          className="inline-flex min-h-11 items-center rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-medium text-slate-900 hover:bg-slate-50"
        >
          Read SEO Blog
        </Link>
      </div>
    </section>
  );
}
