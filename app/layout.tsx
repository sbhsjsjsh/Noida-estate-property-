import type { Metadata } from 'next';
import Script from 'next/script';
import './globals.css';
import { plusJakartaSans } from '@/lib/fonts';
import {
  buildAbsoluteUrl,
  getRealEstateAgentJsonLd,
  getSiteUrl,
  getWebsiteJsonLd,
  serializeJsonLd,
  SITE_NAME,
} from '@/lib/seo';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import TallyPopupProvider from '@/components/TallyPopupProvider';

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  applicationName: SITE_NAME,
  category: 'Real Estate',
  authors: [{ name: SITE_NAME, url: `${siteUrl}/` }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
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
    canonical: buildAbsoluteUrl('/'),
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: buildAbsoluteUrl('/'),
    siteName: SITE_NAME,
    title: 'Noida Estate – Luxury Duplexes, Apartments & Noida Real Estate Advisory',
    description:
      'Verified Noida duplexes, 3 & 4 BHK apartments, sector guides, and direct RERA site visits across Sector 150, Sector 128, Sector 44 & Noida Expressway.',
    images: [
      {
        url: `${siteUrl}/images/hero-noida-duplex.jpg`,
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
    images: [`${siteUrl}/images/hero-noida-duplex.jpg`],
  },
  robots: {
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
  verification: {
    google: 'ZS7Ji6uzAvCK4ZWV-kfNVwciVcpp0w9o9JPaGPKRc4Q',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const orgJsonLd = getRealEstateAgentJsonLd();
  const websiteJsonLd = getWebsiteJsonLd();

  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <body
        suppressHydrationWarning
        className={`${plusJakartaSans.className} min-h-screen bg-[#F8F9FA] text-slate-900 antialiased selection:bg-[#0F4C3A] selection:text-white`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(websiteJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(orgJsonLd) }}
        />
        <TallyPopupProvider>
          <div className="flex min-h-screen flex-col">
            <SiteHeader />
            <main className="flex-1">{children}</main>
            <SiteFooter />
          </div>
        </TallyPopupProvider>
        <Script
          id="tally-embed-script"
          src="https://tally.so/widgets/embed.js"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
