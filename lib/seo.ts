import type { Metadata } from 'next';

export const PRODUCTION_SITE_URL = 'https://noida-estate-property.vercel.app';
export const SITE_NAME = 'Noida Estate';

export function getSiteUrl(): string {
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (configured && (configured.startsWith('https://') || configured.startsWith('http://'))) {
    return configured.replace(/\/+$/, '');
  }
  return PRODUCTION_SITE_URL;
}

export function buildAbsoluteUrl(path: string): string {
  const base = getSiteUrl();
  if (!path || path === '/') return `${base}/`;
  const normalized = path.startsWith('/') ? path : `/${path}`;
  return `${base}${normalized}`;
}

export function serializeJsonLd(data: Record<string, unknown>): string {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}

export interface PageMetadataOptions {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  image?: string;
  imageAlt?: string;
  type?: 'website' | 'article';
  publishedTime?: string;
  authors?: string[];
  noIndex?: boolean;
}

/**
 * Shared metadata builder for all current and future Noida Estate pages.
 * Ensures consistent canonical URLs, OpenGraph cards, Twitter cards, and crawler directives.
 */
export function buildPageMetadata({
  title,
  description,
  path,
  keywords,
  image = '/images/hero-noida-duplex.jpg',
  imageAlt = 'Noida Estate luxury duplexes and apartments in Noida',
  type = 'website',
  publishedTime,
  authors,
  noIndex = false,
}: PageMetadataOptions): Metadata {
  const canonicalUrl = buildAbsoluteUrl(path);
  const absoluteImageUrl = image.startsWith('http') ? image : `${getSiteUrl()}${image.startsWith('/') ? image : `/${image}`}`;

  const openGraphBase = {
    title,
    description,
    url: canonicalUrl,
    siteName: SITE_NAME,
    locale: 'en_IN',
    images: [
      {
        url: absoluteImageUrl,
        width: 1200,
        height: 675,
        alt: imageAlt,
      },
    ],
  };

  const resolvedTitle = title.toLowerCase().includes(SITE_NAME.toLowerCase())
    ? { absolute: title }
    : title;

  return {
    title: resolvedTitle,
    description,
    keywords,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph:
      type === 'article'
        ? {
            ...openGraphBase,
            type: 'article',
            publishedTime,
            authors,
          }
        : {
            ...openGraphBase,
            type: 'website',
          },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [absoluteImageUrl],
    },
    robots: noIndex
      ? {
          index: false,
          follow: false,
        }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            'max-image-preview': 'large',
            'max-snippet': -1,
            'max-video-preview': -1,
          },
        },
  };
}

export function getWebsiteJsonLd() {
  const siteUrl = getSiteUrl();
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: SITE_NAME,
    url: `${siteUrl}/`,
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: `${siteUrl}/properties?q={search_term_string}`,
      },
      'query-input': 'required name=search_term_string',
    },
  };
}

export function getRealEstateAgentJsonLd() {
  const siteUrl = getSiteUrl();
  return {
    '@context': 'https://schema.org',
    '@type': 'RealEstateAgent',
    name: SITE_NAME,
    url: `${siteUrl}/`,
    image: `${siteUrl}/images/hero-noida-duplex.jpg`,
    description:
      'Verified Noida real estate advisory and lead platform specializing in luxury duplexes, 3 & 4 BHK apartments, and RERA-registered residences across Sector 150, Sector 128, Sector 44, and Noida Expressway.',
    areaServed: [
      'Noida',
      'Noida Expressway',
      'Sector 150 Noida',
      'Sector 128 Noida',
      'Sector 44 Noida',
      'Sector 79 Noida',
      'Sector 94 Noida',
      'Sector 137 Noida',
      'Greater Noida West',
    ],
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Tower B, Advant Navis Business Park, Sector 142',
      addressLocality: 'Noida',
      addressRegion: 'Uttar Pradesh',
      postalCode: '201305',
      addressCountry: 'IN',
    },
    telephone: '+91-98104-27150',
    email: 'advisory@noidaestate.in',
    priceRange: '₹1.68 Cr – ₹9.40 Cr',
  };
}

export function getBreadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: buildAbsoluteUrl(item.path),
    })),
  };
}

export function getFaqJsonLd(faqs: { question: string; answer: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}
