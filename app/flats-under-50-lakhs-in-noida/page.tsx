import type { Metadata } from 'next';
import { getBuyerGuideBySlug } from '@/lib/data/buyer-guides';
import { buildPageMetadata } from '@/lib/seo';
import BuyerRequirementLandingView from '@/components/BuyerRequirementLandingView';

const guide = getBuyerGuideBySlug('flats-under-50-lakhs-in-noida');

export const metadata: Metadata = buildPageMetadata({
  title: guide.metaTitle,
  description: guide.metaDescription,
  path: guide.path,
  keywords: guide.keywords,
  image: guide.publicImagePath,
  imageAlt: guide.imageAlt,
});

export default function FlatsUnder50LakhsInNoidaPage() {
  return <BuyerRequirementLandingView guide={guide} />;
}
