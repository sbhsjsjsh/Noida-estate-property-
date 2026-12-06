import type { Metadata } from 'next';
import { getBuyerGuideBySlug } from '@/lib/data/buyer-guides';
import { buildPageMetadata } from '@/lib/seo';
import BuyerRequirementLandingView from '@/components/BuyerRequirementLandingView';

const guide = getBuyerGuideBySlug('property-in-greater-noida-west');

export const metadata: Metadata = buildPageMetadata({
  title: guide.metaTitle,
  description: guide.metaDescription,
  path: guide.path,
  keywords: guide.keywords,
  image: guide.publicImagePath,
  imageAlt: guide.imageAlt,
});

export default function PropertyInGreaterNoidaWestPage() {
  return <BuyerRequirementLandingView guide={guide} />;
}
