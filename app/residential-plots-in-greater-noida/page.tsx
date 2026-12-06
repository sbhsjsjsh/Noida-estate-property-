import type { Metadata } from 'next';
import { getBuyerGuideBySlug } from '@/lib/data/buyer-guides';
import { buildPageMetadata } from '@/lib/seo';
import BuyerRequirementLandingView from '@/components/BuyerRequirementLandingView';

const guide = getBuyerGuideBySlug('residential-plots-in-greater-noida');

export const metadata: Metadata = buildPageMetadata({
  title: guide.metaTitle,
  description: guide.metaDescription,
  path: guide.path,
  keywords: guide.keywords,
  image: guide.publicImagePath,
  imageAlt: guide.imageAlt,
});

export default function ResidentialPlotsInGreaterNoidaPage() {
  return <BuyerRequirementLandingView guide={guide} />;
}
