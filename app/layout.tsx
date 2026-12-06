import type { Metadata } from 'next';
import './globals.css';
import { plusJakartaSans } from '@/lib/fonts';
import { getRealEstateAgentJsonLd, getSiteUrl, serializeJsonLd } from '@/lib/seo';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Noida Estate – Luxury Duplexes, Apartments & Noida Real Estate Advisory',
    template: '%s | Noida Estate',
  },
  description:
    'Discover UP-RERA verified duplexes, 3 & 4 BHK luxury apartments, sector price trends, and Noida real estate guides across Sector 150, Sector 128, Sector 44 & Noida Expressway.',
  keywords: [
    'Noida Estate',
    'Noida real estate',
    'duplex in Noida',
    'luxury duplex apartments in Noida',
    'apartments in Noida',
    '3 BHK flats in Noida',
    '4 BHK luxury apartments Noida',
    'Sector 150 Noida duplex',
    'Sector 128 Noida golf apartments',
    'Noida Expressway property',
  ],
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: siteUrl,
    siteName: 'Noida Estate',
    title: 'Noida Estate – Luxury Duplexes, Apartments & Noida Real Estate Advisory',
    description:
      'Verified Noida duplexes, 3 & 4 BHK apartments, sector guides, and direct RERA site visits across Sector 150, Sector 128, Sector 44 & Noida Expressway.',
    images: [
      {
        url: '/images/hero-noida-duplex.jpg',
        width: 1200,
        height: 675,
        alt: 'Noida Estate luxury duplex residences overlooking green golf fairways',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Noida Estate – Luxury Duplexes & Apartments in Noida',
    description:
      'Explore UP-RERA verified duplexes, 3 & 4 BHK apartments, and sector market guides in Noida. Book a direct site visit today.',
    images: ['/images/hero-noida-duplex.jpg'],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const orgJsonLd = getRealEstateAgentJsonLd();

  return (
    <html lang="en" className="scroll-smooth">
      <body
        suppressHydrationWarning
        className={`${plusJakartaSans.className} min-h-screen bg-[#F8F9FA] text-slate-900 antialiased selection:bg-[#0F4C3A] selection:text-white`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(orgJsonLd) }}
        />
        <div className="flex min-h-screen flex-col">
          <SiteHeader />
          <main className="flex-1">{children}</main>
          <SiteFooter />
        </div>
      </body>
    </html>
  );
}
