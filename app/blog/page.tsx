import type { Metadata } from 'next';
import Link from 'next/link';
import { fraunces } from '@/lib/fonts';
import { BLOG_POSTS } from '@/lib/data/blogs';
import { ALL_NOIDA_MICRO_MARKETS } from '@/lib/data/seo-pages';
import { HIGH_INTENT_BLOG_TOPICS } from '@/lib/data/seo-blog-topics';
import { buildPageMetadata, getBreadcrumbJsonLd, serializeJsonLd } from '@/lib/seo';
import BlogBrowser from '@/components/BlogBrowser';
import SeoBlogArchiveBrowser from '@/components/SeoBlogArchiveBrowser';
import LeadCaptureForm from '@/components/LeadCaptureForm';

export const metadata: Metadata = buildPageMetadata({
  title: 'Noida Real Estate Blog & 14,000+ Property Buyer Guides | Noida Estate Property',
  description:
    'Read 14,000+ natural, high-intent Noida property blogs covering 2/3/4 BHK flats, duplexes, 2026 sector prices, UP-RERA & registry checklists | Noida Estate Property',
  path: '/blog',
  keywords: [
    'Noida Estate Property blog',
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

  const archiveTopics = HIGH_INTENT_BLOG_TOPICS.map((t) => ({
    id: t.id,
    slugPrefix: t.slugPrefix,
    category: t.category,
    shortLabel: t.shortLabel,
    titleStem: t.titleStem,
    readTime: t.readTime,
  }));

  const archiveMarkets = ALL_NOIDA_MICRO_MARKETS.map((m) => ({
    slugPart: m.slugPart,
    name: m.name,
    shortName: m.shortName,
    corridor: m.corridor,
    avgRateSqFt: m.avgRateSqFt,
  }));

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
            Noida Estate Property Insights, Price Trends &amp; 14,000+ Buyer Blogs.
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-600">
            Practical, high-intent research written for Noida homebuyers, NRIs, and families
            evaluating 2/3/4 BHK apartments, duplexes, UP-RERA approvals, and 50 residential sectors.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="mb-6">
          <p className="text-xs font-medium text-[#0F4C3A]">Featured Deep-Dive Reports</p>
          <h2 className={`${fraunces.className} mt-1 text-2xl font-semibold text-slate-950`}>
            Editorial Flagship Guides
          </h2>
        </div>
        <BlogBrowser posts={BLOG_POSTS} />
      </section>

      <section className="border-t border-slate-200 bg-[#F8F9FA]">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="mb-6 max-w-2xl">
            <p className="text-xs font-medium text-[#0F4C3A]">
              14,000 Sector-Specific Articles · 280 High-Intent Topics × 50 Noida Sectors
            </p>
            <h2 className={`${fraunces.className} mt-1 text-2xl font-semibold text-slate-950 sm:text-3xl`}>
              Search Noida Estate Property’s Complete 14,000-Article Library
            </h2>
          </div>
          <SeoBlogArchiveBrowser topics={archiveTopics} markets={archiveMarkets} />
        </div>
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
