import type { MetadataRoute } from 'next';
import { buildAbsoluteUrl, getSiteUrl } from '@/lib/seo';
import { PROPERTIES } from '@/lib/data/properties';
import { SECTORS } from '@/lib/data/sectors';
import { BLOG_POSTS } from '@/lib/data/blogs';
import { SEO_LANDING_PAGES } from '@/lib/data/seo-pages';
import { BUYER_REQUIREMENT_GUIDES } from '@/lib/data/buyer-guides';
import { LONGTAIL_BUYER_GUIDES } from '@/lib/data/longtail-buyer-guides';
import { ULTRA_LOW_VOLUME_GUIDES } from '@/lib/data/ultra-low-volume-guides';
import { NOIDA_KEYWORD_GUIDES } from '@/lib/data/noida-keyword-guides';
import { SEO_BLOG_ENTRIES } from '@/lib/data/seo-blog-catalog';

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = getSiteUrl();
  const lastUpdated = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: buildAbsoluteUrl('/'),
      lastModified: lastUpdated,
      changeFrequency: 'daily',
      priority: 1.0,
      images: [`${siteUrl}/images/hero-noida-duplex.jpg`],
    },
    {
      url: buildAbsoluteUrl('/duplex-in-noida'),
      lastModified: lastUpdated,
      changeFrequency: 'weekly',
      priority: 0.95,
      images: [`${siteUrl}/images/duplex-interior.jpg`],
    },
    {
      url: buildAbsoluteUrl('/apartments-in-noida'),
      lastModified: lastUpdated,
      changeFrequency: 'weekly',
      priority: 0.95,
      images: [`${siteUrl}/images/apartment-tower.jpg`],
    },
    {
      url: buildAbsoluteUrl('/properties'),
      lastModified: lastUpdated,
      changeFrequency: 'daily',
      priority: 0.9,
    },
    {
      url: buildAbsoluteUrl('/noida'),
      lastModified: lastUpdated,
      changeFrequency: 'weekly',
      priority: 0.9,
      images: [`${siteUrl}/images/noida-corridor.jpg`],
    },
    {
      url: buildAbsoluteUrl('/blog'),
      lastModified: lastUpdated,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: buildAbsoluteUrl('/for-realtors'),
      lastModified: lastUpdated,
      changeFrequency: 'monthly',
      priority: 0.85,
    },
    {
      url: buildAbsoluteUrl('/where-to-buy-property-in-noida'),
      lastModified: lastUpdated,
      changeFrequency: 'weekly',
      priority: 0.94,
      images: [`${siteUrl}/images/noida-corridor.jpg`],
    },
    {
      url: buildAbsoluteUrl('/contact'),
      lastModified: lastUpdated,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
  ];

  const propertyRoutes: MetadataRoute.Sitemap = PROPERTIES.map((property) => ({
    url: buildAbsoluteUrl(`/properties/${property.slug}`),
    lastModified: lastUpdated,
    changeFrequency: 'weekly',
    priority: 0.85,
    images: [`${siteUrl}${property.publicImagePath}`],
  }));

  const sectorRoutes: MetadataRoute.Sitemap = SECTORS.map((sector) => ({
    url: buildAbsoluteUrl(`/sectors/${sector.slug}`),
    lastModified: lastUpdated,
    changeFrequency: 'monthly',
    priority: 0.85,
    images: [`${siteUrl}${sector.publicImagePath}`],
  }));

  const blogRoutes: MetadataRoute.Sitemap = BLOG_POSTS.map((post) => ({
    url: buildAbsoluteUrl(`/blog/${post.slug}`),
    lastModified: new Date(post.publishedIso),
    changeFrequency: 'monthly',
    priority: 0.8,
    images: [`${siteUrl}${post.publicImagePath}`],
  }));

  const buyerGuideRoutes: MetadataRoute.Sitemap = BUYER_REQUIREMENT_GUIDES.map((guide) => ({
    url: buildAbsoluteUrl(guide.path),
    lastModified: lastUpdated,
    changeFrequency: 'weekly',
    priority: 0.92,
    images: [`${siteUrl}${guide.publicImagePath}`],
  }));

  const longtailGuideRoutes: MetadataRoute.Sitemap = LONGTAIL_BUYER_GUIDES.map((guide) => ({
    url: buildAbsoluteUrl(guide.path),
    lastModified: lastUpdated,
    changeFrequency: 'weekly',
    priority: 0.9,
    images: [`${siteUrl}${guide.publicImagePath}`],
  }));

  const ultraLowVolumeRoutes: MetadataRoute.Sitemap = ULTRA_LOW_VOLUME_GUIDES.map((guide) => ({
    url: buildAbsoluteUrl(guide.path),
    lastModified: lastUpdated,
    changeFrequency: 'weekly',
    priority: 0.88,
    images: [`${siteUrl}${guide.publicImagePath}`],
  }));

  const noidaKeywordGuideRoutes: MetadataRoute.Sitemap = NOIDA_KEYWORD_GUIDES.map((guide) => ({
    url: buildAbsoluteUrl(guide.path),
    lastModified: lastUpdated,
    changeFrequency: 'weekly',
    priority: 0.9,
    images: [`${siteUrl}${guide.publicImagePath}`],
  }));

  const programmaticSeoRoutes: MetadataRoute.Sitemap = SEO_LANDING_PAGES.map((page) => ({
    url: buildAbsoluteUrl(page.path),
    lastModified: lastUpdated,
    changeFrequency: 'monthly',
    priority: 0.78,
    images: [`${siteUrl}${page.publicImagePath}`],
  }));

  const seoBlogRoutes: MetadataRoute.Sitemap = SEO_BLOG_ENTRIES.map((entry) => ({
    url: buildAbsoluteUrl(entry.path),
    lastModified: lastUpdated,
    changeFrequency: 'monthly',
    priority: 0.76,
    images: [`${siteUrl}${entry.publicImagePath}`],
  }));

  return [
    ...staticRoutes,
    ...buyerGuideRoutes,
    ...longtailGuideRoutes,
    ...ultraLowVolumeRoutes,
    ...noidaKeywordGuideRoutes,
    ...propertyRoutes,
    ...sectorRoutes,
    ...blogRoutes,
    ...seoBlogRoutes,
    ...programmaticSeoRoutes,
  ];
}
