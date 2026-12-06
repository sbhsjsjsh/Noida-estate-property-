export function getSiteUrl(): string {
  const raw = process.env.APP_URL?.trim();
  if (raw && (raw.startsWith('https://') || raw.startsWith('http://'))) {
    return raw.replace(/\/+$/, '');
  }
  return 'https://noidaestate.in';
}

export function serializeJsonLd(data: Record<string, unknown>): string {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}

export function getRealEstateAgentJsonLd() {
  const siteUrl = getSiteUrl();
  return {
    '@context': 'https://schema.org',
    '@type': 'RealEstateAgent',
    name: 'Noida Estate',
    url: siteUrl,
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
    priceRange: '₹1.45 Cr – ₹9.80 Cr',
  };
}

export function getBreadcrumbJsonLd(items: { name: string; path: string }[]) {
  const siteUrl = getSiteUrl();
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: `${siteUrl}${item.path}`,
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
