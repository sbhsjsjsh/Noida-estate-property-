import type { Metadata } from 'next';
import { getLongtailBuyerGuideBySlug } from '@/lib/data/longtail-buyer-guides';
import { buildPageMetadata } from '@/lib/seo';
import BuyerRequirementLandingView from '@/components/BuyerRequirementLandingView';

const guide = getLongtailBuyerGuideBySlug('3-bhk-flats-sector-1-greater-noida-west');

export const metadata: Metadata = buildPageMetadata({
  title: guide.metaTitle,
  description: guide.metaDescription,
  path: guide.path,
  keywords: guide.keywords,
  image: guide.publicImagePath,
  imageAlt: guide.imageAlt,
});

export default function ThreeBhkFlatsSector1GreaterNoidaWestPage() {
  return <BuyerRequirementLandingView guide={guide} />;
}
