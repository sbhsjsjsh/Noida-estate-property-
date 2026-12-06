import type { MetadataRoute } from 'next';
import { getSiteUrl } from '@/lib/seo';
import { PROPERTIES } from '@/lib/data/properties';
import { SECTORS } from '@/lib/data/sectors';
import { BLOG_POSTS } from '@/lib/data/blogs';

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = getSiteUrl();
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${siteUrl}/`, lastModified: now, changeFrequency: 'daily', priority: 1.0 },
    { url: `${siteUrl}/duplex-in-noida`, lastModified: now, changeFrequency: 'weekly', priority: 0.95 },
    { url: `${siteUrl}/apartments-in-noida`, lastModified: now, changeFrequency: 'weekly', priority: 0.95 },
    { url: `${siteUrl}/properties`, lastModified: now, changeFrequency: 'daily', priority: 0.9 },
    { url: `${siteUrl}/blog`, lastModified: now, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${siteUrl}/for-realtors`, lastModified: now, changeFrequency: 'monthly', priority: 0.85 },
    { url: `${siteUrl}/contact`, lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
  ];

  const propertyRoutes: MetadataRoute.Sitemap = PROPERTIES.map((property) => ({
    url: `${siteUrl}/properties/${property.slug}`,
    lastModified: now,
    changeFrequency: 'weekly',
    priority: 0.85,
  }));

  const sectorRoutes: MetadataRoute.Sitemap = SECTORS.map((sector) => ({
    url: `${siteUrl}/sectors/${sector.slug}`,
    lastModified: now,
    changeFrequency: 'monthly',
    priority: 0.85,
  }));

  const blogRoutes: MetadataRoute.Sitemap = BLOG_POSTS.map((post) => ({
    url: `${siteUrl}/blog/${post.slug}`,
    lastModified: new Date(post.publishedIso),
    changeFrequency: 'monthly',
    priority: 0.8,
  }));

  return [...staticRoutes, ...propertyRoutes, ...sectorRoutes, ...blogRoutes];
}
