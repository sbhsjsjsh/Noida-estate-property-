import type { Metadata } from 'next';
import { getLongtailBuyerGuideBySlug } from '@/lib/data/longtail-buyer-guides';
import { buildPageMetadata } from '@/lib/seo';
import BuyerRequirementLandingView from '@/components/BuyerRequirementLandingView';

const guide = getLongtailBuyerGuideBySlug('ready-to-move-flats-sector-76-noida');

export const metadata: Metadata = buildPageMetadata({
  title: guide.metaTitle,
  description: guide.metaDescription,
  path: guide.path,
  keywords: guide.keywords,
  image: guide.publicImagePath,
  imageAlt: guide.imageAlt,
});

export default function ReadyToMoveFlatsSector76NoidaPage() {
  return <BuyerRequirementLandingView guide={guide} />;
}
