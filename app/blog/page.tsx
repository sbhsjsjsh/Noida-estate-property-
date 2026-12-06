import type { Metadata } from 'next';
import Link from 'next/link';
import { fraunces } from '@/lib/fonts';
import { BLOG_POSTS } from '@/lib/data/blogs';
import { buildPageMetadata, getBreadcrumbJsonLd, serializeJsonLd } from '@/lib/seo';
import BlogBrowser from '@/components/BlogBrowser';
import LeadCaptureForm from '@/components/LeadCaptureForm';

export const metadata: Metadata = buildPageMetadata({
  title: 'Noida Real Estate Blog – Duplex Guides, Sector Comparisons & UP-RERA Tips',
  description:
    'Read data-backed Noida property guides covering 4 & 5 BHK duplexes, Sector 150 vs Sector 128 comparisons, Jewar Airport price trends, and UP-RERA checklists.',
  path: '/blog',
  keywords: [
    'Noida real estate blog',
    'buying duplex in Noida guide',
    'UP-RERA checklist Noida',
    'Noida Expressway property trends',
  ],
  image: '/images/noida-corridor.jpg',
  imageAlt: 'Noida Expressway green residential district and modern apartment skyline',
});

export default function BlogIndexPage() {
  const breadcrumbJsonLd = getBreadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Blog', path: '/blog' },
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
            <span className="text-slate-900">Blog</span>
          </nav>

          <h1
            className={`${fraunces.className} mt-4 max-w-3xl text-balance text-3xl font-semibold tracking-tight text-slate-950 sm:text-5xl`}
          >
            Noida Real Estate Insights, Price Trends &amp; Buyer Checklists.
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-600">
            Practical, search-focused research written for Noida homebuyers, NRIs, and channel
            partners evaluating duplexes, ready-to-move apartments, and high-growth sectors.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <BlogBrowser posts={BLOG_POSTS} />
      </section>

      <section className="border-t border-slate-200 bg-white">
        <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8">
          <LeadCaptureForm
            sourcePage="blog-index"
            heading="Want a Custom Noida Sector & Price Comparison Sheet?"
            subheading="Share your target budget and possession timeline to receive our latest 2026 verified duplex & apartment shortlist."
          />
        </div>
      </section>
    </>
  );
}
