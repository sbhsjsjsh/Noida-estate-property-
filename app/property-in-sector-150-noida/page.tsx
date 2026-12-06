import type { Metadata } from 'next';
import { getBuyerGuideBySlug } from '@/lib/data/buyer-guides';
import { buildPageMetadata } from '@/lib/seo';
import BuyerRequirementLandingView from '@/components/BuyerRequirementLandingView';

const guide = getBuyerGuideBySlug('property-in-sector-150-noida');

export const metadata: Metadata = buildPageMetadata({
  title: guide.metaTitle,
  description: guide.metaDescription,
  path: guide.path,
  keywords: guide.keywords,
  image: guide.publicImagePath,
  imageAlt: guide.imageAlt,
});

export default function PropertyInSector150NoidaPage() {
  return <BuyerRequirementLandingView guide={guide} />;
}
