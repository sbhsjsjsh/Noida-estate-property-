import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import {
  ULTRA_LOW_VOLUME_GUIDES,
  getUltraLowVolumeGuideBySlug,
} from '@/lib/data/ultra-low-volume-guides';
import {
  NOIDA_KEYWORD_GUIDES,
  getNoidaKeywordGuideBySlug,
} from '@/lib/data/noida-keyword-guides';
import { buildPageMetadata } from '@/lib/seo';
import BuyerRequirementLandingView from '@/components/BuyerRequirementLandingView';

export const dynamicParams = false;

export function generateStaticParams() {
  return [...ULTRA_LOW_VOLUME_GUIDES, ...NOIDA_KEYWORD_GUIDES].map((guide) => ({
    guideSlug: guide.slug,
  }));
}

interface UltraLowVolumeGuidePageProps {
  params: Promise<{ guideSlug: string }>;
}

function getRootGuideBySlug(slug: string) {
  return getUltraLowVolumeGuideBySlug(slug) ?? getNoidaKeywordGuideBySlug(slug);
}

export async function generateMetadata({
  params,
}: UltraLowVolumeGuidePageProps): Promise<Metadata> {
  const { guideSlug } = await params;
  const guide = getRootGuideBySlug(guideSlug);

  if (!guide) {
    return buildPageMetadata({
      title: 'Noida Property Buyer Guide | Noida Estate Property',
      description: 'Independent Noida real estate buyer consultation and matching by Noida Estate Property.',
      path: '/noida',
    });
  }

  return buildPageMetadata({
    title: guide.metaTitle,
    description: guide.metaDescription,
    path: guide.path,
    keywords: guide.keywords,
    image: guide.publicImagePath,
    imageAlt: guide.imageAlt,
  });
}

export default async function UltraLowVolumeGuidePage({
  params,
}: UltraLowVolumeGuidePageProps) {
  const { guideSlug } = await params;
  const guide = getRootGuideBySlug(guideSlug);

  if (!guide) {
    notFound();
  }

  return <BuyerRequirementLandingView guide={guide} />;
}
