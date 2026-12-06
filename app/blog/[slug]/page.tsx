import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { ArrowLeft, Check } from 'lucide-react';
import { fraunces, ibmPlexMono } from '@/lib/fonts';
import { BLOG_POSTS, getBlogBySlug } from '@/lib/data/blogs';
import { PROPERTIES } from '@/lib/data/properties';
import { getBreadcrumbJsonLd, getFaqJsonLd, getSiteUrl, serializeJsonLd } from '@/lib/seo';
import LeadCaptureForm from '@/components/LeadCaptureForm';
import PropertyCard from '@/components/PropertyCard';
import FaqAccordion from '@/components/FaqAccordion';

interface BlogArticleProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: BlogArticleProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogBySlug(slug);
  if (!post) {
    return { title: 'Article Not Found' };
  }

  return {
    title: post.seoTitle,
    description: post.seoDescription,
    keywords: post.targetKeywords,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      type: 'article',
      publishedTime: post.publishedIso,
      authors: [post.author],
      title: post.seoTitle,
      description: post.seoDescription,
      images: [{ url: post.publicImagePath, width: 1200, height: 900, alt: post.imageAlt }],
    },
    twitter: {
      card: 'summary_large_image',
      title: post.seoTitle,
      description: post.seoDescription,
      images: [post.publicImagePath],
    },
  };
}

export default async function BlogArticlePage({ params }: BlogArticleProps) {
  const { slug } = await params;
  const post = getBlogBySlug(slug);
  if (!post) {
    notFound();
  }

  const siteUrl = getSiteUrl();
  const relatedProperties = PROPERTIES.filter((p) =>
    post.relatedPropertySlugs.includes(p.slug)
  );
  const otherPosts = BLOG_POSTS.filter((p) => p.slug !== post.slug).slice(0, 3);

  const blogPostingJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.seoDescription,
    image: `${siteUrl}${post.publicImagePath}`,
    datePublished: post.publishedIso,
    dateModified: post.publishedIso,
    author: {
      '@type': 'Person',
      name: post.author,
    },
    publisher: {
      '@type': 'Organization',
      name: 'Noida Estate',
      url: siteUrl,
    },
    mainEntityOfPage: `${siteUrl}/blog/${post.slug}`,
  };

  const breadcrumbJsonLd = getBreadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Blog', path: '/blog' },
    { name: post.title, path: `/blog/${post.slug}` },
  ]);

  const faqJsonLd = getFaqJsonLd(post.faqs);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(blogPostingJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbJsonLd) }}
      />
      {post.faqs.length > 0 && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(faqJsonLd) }}
        />
      )}

      {/* Article Header */}
      <article>
        <header className="border-b border-slate-200 bg-white">
          <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
            <Link
              href="/blog"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#0F4C3A] hover:text-[#0B3B2D]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>All Noida Estate Guides</span>
            </Link>

            <div className="mt-5 flex flex-wrap items-center gap-x-2 text-xs text-slate-500">
              <span className="font-medium text-[#0F4C3A]">{post.category}</span>
              <span aria-hidden="true">·</span>
              <span>{post.readTime}</span>
              <span aria-hidden="true">·</span>
              <time dateTime={post.publishedIso}>{post.publishedAt}</time>
            </div>

            <h1
              className={`${fraunces.className} mt-3 text-balance text-3xl font-semibold leading-tight tracking-tight text-slate-950 sm:text-5xl`}
            >
              {post.title}
            </h1>

            <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
              {post.excerpt}
            </p>

            <div className="mt-6 border-t border-slate-100 pt-4 text-xs text-slate-600">
              Written by <strong className="font-semibold text-slate-900">{post.author}</strong> —{' '}
              {post.authorRole}
            </div>

            <div className="relative mt-8 aspect-[16/9] w-full overflow-hidden rounded-xl bg-slate-100">
              <Image
                src={post.image}
                alt={post.imageAlt}
                fill
                priority
                sizes="(max-width: 900px) 100vw, 850px"
                referrerPolicy="no-referrer"
                className="object-cover"
              />
            </div>
          </div>
        </header>

        {/* Body + Sticky Sidebar */}
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
            <div className="space-y-10 lg:col-span-7">
              {/* Key Takeaways Box (Clean all-around hairline border, zero left stripe) */}
              <div className="rounded-xl border border-slate-200 bg-white p-6">
                <h2 className="text-sm font-semibold text-slate-950">Key Takeaways</h2>
                <ul className="mt-3.5 space-y-2.5">
                  {post.keyTakeaways.map((point) => (
                    <li key={point} className="flex items-start gap-2.5 text-sm text-slate-700">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#0F4C3A]" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Structured Sections */}
              {post.sections.map((section) => (
                <section key={section.heading} className="space-y-4">
                  <h2
                    className={`${fraunces.className} text-2xl font-semibold leading-snug text-slate-950`}
                  >
                    {section.heading}
                  </h2>

                  {section.paragraphs.map((para) => (
                    <p key={para} className="text-base leading-[1.7] text-slate-700">
                      {para}
                    </p>
                  ))}

                  {section.bullets && (
                    <ul className="space-y-2.5 pt-1">
                      {section.bullets.map((bullet) => (
                        <li
                          key={bullet}
                          className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-700"
                        >
                          <Check className="mt-1 h-4 w-4 shrink-0 text-[#0F4C3A]" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {section.table && (
                    <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
                      <table className="w-full min-w-[520px] border-collapse text-left text-sm">
                        <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-700">
                          <tr>
                            {section.table.headers.map((head) => (
                              <th key={head} className="px-4 py-3">
                                {head}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-200">
                          {section.table.rows.map((row, rowIdx) => (
                            <tr key={rowIdx}>
                              {row.map((cell, cellIdx) => (
                                <td
                                  key={cellIdx}
                                  className={`px-4 py-3 ${
                                    cellIdx === 0
                                      ? 'font-medium text-slate-950'
                                      : cell.includes('₹') || cell.includes('sq.ft')
                                        ? `${ibmPlexMono.className} text-slate-800 tabular-nums`
                                        : 'text-slate-700'
                                  }`}
                                >
                                  {cell}
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </section>
              ))}

              {/* Article FAQs */}
              {post.faqs.length > 0 && (
                <section className="pt-4">
                  <h2 className={`${fraunces.className} text-2xl font-semibold text-slate-950`}>
                    Frequently Asked Questions
                  </h2>
                  <div className="mt-4">
                    <FaqAccordion items={post.faqs} />
                  </div>
                </section>
              )}
            </div>

            {/* Sidebar Lead Conversion Widget */}
            <aside className="space-y-6 lg:sticky lg:top-24 lg:col-span-5">
              <LeadCaptureForm
                sourcePage={`blog-${post.slug}`}
                heading="Get Verified Floor Plans & 2026 Price Sheets"
                subheading="Receive UP-RERA verified Noida duplex and apartment options matching this guide."
                ctaLabel="Request Noida Shortlist"
                compact
              />

              <div className="rounded-xl border border-slate-200 bg-white p-6">
                <h3 className="text-sm font-semibold text-slate-950">More Noida Guides</h3>
                <ul className="mt-4 divide-y divide-slate-100">
                  {otherPosts.map((other) => (
                    <li key={other.slug} className="py-3 first:pt-0 last:pb-0">
                      <Link
                        href={`/blog/${other.slug}`}
                        className="text-sm font-medium text-slate-800 transition-colors hover:text-[#0F4C3A]"
                      >
                        {other.title}
                      </Link>
                      <p className="mt-1 text-xs text-slate-500">
                        {other.category} · {other.readTime}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          </div>
        </div>
      </article>

      {/* Related Properties */}
      {relatedProperties.length > 0 && (
        <section className="border-t border-slate-200 bg-white">
          <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
            <h2 className={`${fraunces.className} text-2xl font-semibold text-slate-950 sm:text-3xl`}>
              Verified Residences Featured in This Guide
            </h2>
            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {relatedProperties.map((property) => (
                <PropertyCard key={property.slug} property={property} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
