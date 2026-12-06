'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight, Search } from 'lucide-react';
import type { BlogPost } from '@/lib/data/blogs';
import { fraunces } from '@/lib/fonts';

interface BlogBrowserProps {
  posts: BlogPost[];
}

const CATEGORIES = [
  'All Guides',
  'Duplex & Luxury',
  'Sector Analysis',
  'Investment & ROI',
  'RERA & Legal',
] as const;

export default function BlogBrowser({ posts }: BlogBrowserProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('All Guides');
  const [query, setQuery] = useState<string>('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return posts.filter((post) => {
      if (selectedCategory !== 'All Guides' && post.category !== selectedCategory) return false;
      if (q) {
        const hay = `${post.title} ${post.excerpt} ${post.category} ${post.targetKeywords.join(' ')}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [posts, selectedCategory, query]);

  const leadPost = filtered[0];
  const restPosts = filtered.slice(1);

  return (
    <div>
      {/* Filter & Search Bar */}
      <div className="flex flex-col gap-4 border-b border-slate-200 pb-6 lg:flex-row lg:items-center lg:justify-between">
        <div
          role="group"
          aria-label="Filter articles by topic"
          className="inline-flex w-full overflow-x-auto rounded-lg bg-slate-100 p-1 sm:w-auto"
        >
          {CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`min-h-10 shrink-0 whitespace-nowrap rounded-md px-3.5 py-2 text-xs font-medium transition-colors sm:text-sm ${
                  active
                    ? 'bg-white text-slate-950 shadow-sm'
                    : 'text-slate-600 hover:text-slate-950'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        <div className="relative w-full lg:w-64">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search duplex, RERA, Sector 150..."
            aria-label="Search Noida real estate guides"
            className="min-h-10 w-full rounded-lg border border-slate-200 bg-white py-2 pl-9 pr-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0F4C3A] focus:outline-none"
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="mt-8 rounded-xl border border-slate-200 bg-white p-10 text-center">
          <p className="text-base font-semibold text-slate-900">No matching guides found</p>
          <p className="mt-1.5 text-sm text-slate-600">
            Clear your search term or browse all Noida buyer &amp; investment articles.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory('All Guides');
              setQuery('');
            }}
            className="mt-5 inline-flex min-h-11 items-center rounded-lg bg-[#0F4C3A] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#0B3B2D]"
          >
            Show All Articles
          </button>
        </div>
      ) : (
        <div className="mt-8 space-y-12">
          {/* Featured Editorial Article */}
          {leadPost && (
            <article className="group grid grid-cols-1 items-stretch gap-6 overflow-hidden rounded-xl border border-slate-200 bg-white lg:grid-cols-12">
              <Link
                href={`/blog/${leadPost.slug}`}
                className="relative min-h-[240px] w-full overflow-hidden bg-slate-100 lg:col-span-6 lg:min-h-[340px]"
              >
                <Image
                  src={leadPost.image}
                  alt={leadPost.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  referrerPolicy="no-referrer"
                  className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </Link>

              <div className="flex flex-col justify-center p-6 sm:p-8 lg:col-span-6">
                <div className="flex flex-wrap items-center gap-x-2 text-xs text-slate-500">
                  <span className="font-medium text-[#0F4C3A]">{leadPost.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{leadPost.readTime}</span>
                  <span aria-hidden="true">·</span>
                  <span>{leadPost.publishedAt}</span>
                </div>

                <h2
                  className={`${fraunces.className} mt-3 text-balance text-2xl font-semibold leading-snug text-slate-950 transition-colors group-hover:text-[#0F4C3A] sm:text-3xl`}
                >
                  <Link href={`/blog/${leadPost.slug}`}>{leadPost.title}</Link>
                </h2>

                <p className="mt-3 text-sm leading-relaxed text-slate-600">{leadPost.excerpt}</p>

                <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4 text-xs">
                  <span className="text-slate-600">By {leadPost.author}</span>
                  <Link
                    href={`/blog/${leadPost.slug}`}
                    className="inline-flex items-center gap-1 font-medium text-[#0F4C3A]"
                  >
                    <span>Read Full Guide</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </article>
          )}

          {/* Remaining Articles */}
          {restPosts.length > 0 && (
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
              {restPosts.map((post) => (
                <article
                  key={post.slug}
                  className="group flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white"
                >
                  <Link
                    href={`/blog/${post.slug}`}
                    className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100"
                  >
                    <Image
                      src={post.image}
                      alt={post.imageAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      referrerPolicy="no-referrer"
                      className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </Link>

                  <div className="flex flex-1 flex-col p-5 sm:p-6">
                    <div className="flex flex-wrap items-center gap-x-2 text-xs text-slate-500">
                      <span className="font-medium text-[#0F4C3A]">{post.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{post.readTime}</span>
                      <span aria-hidden="true">·</span>
                      <span>{post.publishedAt}</span>
                    </div>

                    <h3
                      className={`${fraunces.className} mt-2.5 text-xl font-semibold leading-snug text-slate-950 transition-colors group-hover:text-[#0F4C3A]`}
                    >
                      <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                    </h3>

                    <p className="mt-2 line-clamp-3 flex-1 text-sm leading-relaxed text-slate-600">
                      {post.excerpt}
                    </p>

                    <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4 text-xs">
                      <span className="text-slate-500">{post.author}</span>
                      <Link
                        href={`/blog/${post.slug}`}
                        className="inline-flex items-center gap-1 font-medium text-[#0F4C3A]"
                      >
                        <span>Read Guide</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
