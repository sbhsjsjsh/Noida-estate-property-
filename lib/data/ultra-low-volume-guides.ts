import type { BuyerGuidePageData } from './buyer-guides';
import { ULTRA_LOW_VOLUME_GUIDES_PART1 } from './ultra-low-volume-guides-part1';
import { ULTRA_LOW_VOLUME_GUIDES_PART2 } from './ultra-low-volume-guides-part2';

export const ULTRA_LOW_VOLUME_GUIDES: BuyerGuidePageData[] = [
  ...ULTRA_LOW_VOLUME_GUIDES_PART1,
  ...ULTRA_LOW_VOLUME_GUIDES_PART2,
];

const ULTRA_LOW_VOLUME_BY_SLUG = new Map<string, BuyerGuidePageData>(
  ULTRA_LOW_VOLUME_GUIDES.map((guide) => [guide.slug, guide])
);

export function getUltraLowVolumeGuideBySlug(slug: string): BuyerGuidePageData | undefined {
  return ULTRA_LOW_VOLUME_BY_SLUG.get(slug);
}
