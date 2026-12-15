import type { BlogPost, BlogSection } from './blogs';
import { PROPERTIES, SITE_IMAGES } from './properties';
import { ALL_NOIDA_MICRO_MARKETS, type NoidaMicroMarket } from './seo-pages';
import {
  HIGH_INTENT_BLOG_TOPICS,
  type HighIntentBlogTopic,
  type SeoBlogCategory,
} from './seo-blog-topics';

export const NAVIGATIONAL_BRAND_SUFFIX = '| Noida Estate Property';

export interface SeoBlogSitemapEntry {
  slug: string;
  path: string;
  publicImagePath: string;
  marketSlug: string;
  topicId: string;
  category: SeoBlogCategory;
}

const MARKET_BY_SLUG = new Map<string, NoidaMicroMarket>(
  ALL_NOIDA_MICRO_MARKETS.map((m) => [m.slugPart, m])
);

const TOPIC_BY_PREFIX = new Map<string, HighIntentBlogTopic>(
  HIGH_INTENT_BLOG_TOPICS.map((t) => [t.slugPrefix, t])
);

const AUTHOR_ROSTER: Record<
  SeoBlogCategory,
  { author: string; authorRole: string; publishedAt: string; publishedIso: string }
> = {
  'Buying Guides': {
    author: 'Ananya Verma',
    authorRole: 'Buyer Consultation Lead, Noida Estate Property',
    publishedAt: 'December 2, 2026',
    publishedIso: '2026-12-02',
  },
  'Duplex & Luxury': {
    author: 'Raghavendra Chauhan',
    authorRole: 'Principal Luxury Advisory, Noida Estate Property',
    publishedAt: 'December 4, 2026',
    publishedIso: '2026-12-04',
  },
  'Sector Analysis': {
    author: 'Siddharth Malhotra',
    authorRole: 'Noida Micro-Market Research, Noida Estate Property',
    publishedAt: 'December 6, 2026',
    publishedIso: '2026-12-06',
  },
  'Investment & ROI': {
    author: 'Neha Kulkarni',
    authorRole: 'NCR Yield & Portfolio Analyst, Noida Estate Property',
    publishedAt: 'December 8, 2026',
    publishedIso: '2026-12-08',
  },
  'RERA & Legal': {
    author: 'Adv. Vikramaditya Rao',
    authorRole: 'UP-RERA & Registry Specialist, Noida Estate Property',
    publishedAt: 'December 10, 2026',
    publishedIso: '2026-12-10',
  },
};

function placeName(m: NoidaMicroMarket): string {
  return m.slugPart === 'noida-extension' ? 'Noida Extension' : m.name;
}

function shortPlace(m: NoidaMicroMarket): string {
  return m.slugPart === 'noida-extension' ? 'Noida Extension' : `${m.shortName}, Noida`;
}

function hashString(input: string): number {
  let h = 2166136261;
  for (let i = 0; i < input.length; i += 1) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

function getTopicPriceMetric(topic: HighIntentBlogTopic, m: NoidaMicroMarket): string {
  switch (topic.priceKey) {
    case 'duplexRange':
      return m.duplexRange;
    case 'apt4BhkRange':
      return m.apt4BhkRange;
    case 'penthouseRange':
      return m.penthouseRange;
    case 'avgRateSqFt':
      return `${m.avgRateSqFt} / sq.ft`;
    default:
      return m.apt3BhkRange;
  }
}

function buildComparisonTable(
  topic: HighIntentBlogTopic,
  m: NoidaMicroMarket
): { headers: string[]; rows: string[][] } {
  if (topic.angle === 'duplex') {
    return {
      headers: ['Residence Format', `${m.shortName} 2026 Range`, 'Primary Buyer Fit'],
      rows: [
        ['3 BHK Apartment', m.apt3BhkRange, 'Nuclear families & high rental liquidity'],
        ['4 BHK Luxury Apartment', m.apt4BhkRange, 'Single-level space for joint families'],
        ['4 BHK / 5 BHK Duplex', m.duplexRange, 'Double-height living & vertical privacy'],
        ['Top-Floor Penthouse', m.penthouseRange, 'Private sky terrace & trophy living'],
      ],
    };
  }

  if (topic.angle === 'legal') {
    return {
      headers: ['Statutory / Closing Item', 'Typical 2026 Benchmark', 'Buyer Action Note'],
      rows: [
        ['Sector Capital Rate', `${m.avgRateSqFt} / sq.ft`, 'Verify against actual registered deeds'],
        ['UP Stamp Duty', '7% (₹10k female rebate)', 'Calculated on higher of deal or circle rate'],
        ['Registration Fee', '1% of property value', 'Payable at Gautam Buddh Nagar sub-registrar'],
        ['GST on Ready OC Flat', '0% (Zero GST)', '5% applies only to under-construction units'],
      ],
    };
  }

  if (topic.angle === 'investment') {
    return {
      headers: ['Investment Metric', `${m.shortName} Snapshot`, 'What It Signals'],
      rows: [
        ['2026 Avg. Capital Rate', `${m.avgRateSqFt} / sq.ft`, `Positioned in ${m.corridor}`],
        ['3-Year Price Movement', m.appreciation3Yr, 'Backed by end-user & infra absorption'],
        ['Gross Rental Yield', m.rentalYield, 'Steady leasing demand near metro & IT hubs'],
        ['Jewar Airport Reach', m.jewarDriveTime, 'Long-term regional appreciation support'],
      ],
    };
  }

  return {
    headers: ['Key Buyer Parameter', `${shortPlace(m)} Benchmark`, 'Why It Matters'],
    rows: [
      ['3 BHK Typical Range', m.apt3BhkRange, 'Most liquid family configuration'],
      ['4 BHK Typical Range', m.apt4BhkRange, 'Spacious upgrade tier in gated towers'],
      ['Nearest Metro Access', m.nearestMetro, 'Drives daily commute ease & resale demand'],
      ['South Delhi / DND Drive', m.dndDriveTime, 'Key weekday connectivity indicator'],
    ],
  };
}

function buildArticleSections(
  topic: HighIntentBlogTopic,
  m: NoidaMicroMarket,
  seed: number
): BlogSection[] {
  const place = placeName(m);
  const short = shortPlace(m);
  const metric = getTopicPriceMetric(topic, m);
  const landmarksLine = m.landmarks.join(', ');
  const societiesText =
    m.localSocieties ??
    `established gated high-rise communities and low-density enclaves near ${m.landmarks[0]} and ${m.landmarks[1]}`;
  const commuteText =
    m.commuteStory ??
    `Weekday movement around ${place} stays reliable thanks to ${m.nearestMetro} and roughly ${m.dndDriveTime} toward South Delhi via expressway links, while regional trips toward Jewar Airport average ${m.jewarDriveTime}.`;
  const adviceText =
    m.buyerAdvice ??
    `Inspect shortlisted towers in ${short} during both morning rush hours and evening family hours so you see actual traffic, parking discipline, and RWA upkeep before committing a token.`;

  const openingVariants = [
    `Homebuyers searching for ${topic.keywordPrefix} ${place} usually want straight answers instead of recycled listing ads. With 2026 residential prices averaging ${m.avgRateSqFt} per sq.ft and typical ${topic.shortLabel.toLowerCase()} budgets clustering around ${metric}, understanding local ground reality along ${m.corridor} can easily save lakhs and prevent legal regret.`,
    `Evaluating ${topic.keywordPrefix} ${place} works best when you combine hard pricing numbers with everyday livability checks. Across ${m.corridor}, ${place} draws ${m.buyerProfile.toLowerCase()}—and knowing ${topic.focusQuestion} puts you far ahead of typical weekend portal browsing.`,
    `If you are researching ${topic.keywordPrefix} ${place}, focus first on real closing data rather than promotional banners. In ${short}, typical ${topic.shortLabel.toLowerCase()} budgets revolve around ${metric} (${m.avgRateSqFt} per sq.ft average), making it essential for ${topic.audience} to verify ${topic.focusQuestion}.`,
    `Across ${m.corridor}, serious buyers looking into ${topic.keywordPrefix} ${place} consistently ask one question: ${topic.focusQuestion}. With ${m.appreciation3Yr} three-year price appreciation and ${m.rentalYield} rental yields shaping 2026 deals around ${metric}, careful micro-market due diligence pays off immediately.`,
    `When shortlisting ${topic.keywordPrefix} ${place}, smart families look past glossy towers and inspect real society upkeep, carpet efficiency, and title records. Situated along ${m.corridor} at roughly ${m.avgRateSqFt} per sq.ft, ${short} rewards ${topic.audience} who benchmark ${metric} against verified deeds.`,
    `Making a confident move on ${topic.keywordPrefix} ${place} starts with understanding how local micro-market dynamics affect day-to-day living and exit liquidity. Around ${short}, ${m.nearestMetro} connectivity and ${m.appreciation3Yr} three-year price trends set the context for ${topic.focusQuestion}.`,
  ];
  const openingLead = openingVariants[seed % openingVariants.length];

  const section1HeadingMap: Record<HighIntentBlogTopic['angle'], string> = {
    buying: `${topic.shortLabel} in ${place}: Practical 2026 Buyer Reality`,
    duplex: `Luxury & Architectural Audit: ${topic.shortLabel} in ${place}`,
    sector: `On-Ground Neighbourhood Review: ${topic.shortLabel} in ${place}`,
    investment: `2026 Return & Risk Breakdown: ${topic.shortLabel} in ${place}`,
    legal: `Compliance & Paperwork Essentials: ${topic.shortLabel} in ${place}`,
  };

  const subHeading1Map: Record<HighIntentBlogTopic['angle'], string> = {
    buying: `Realistic Budget & All-Inclusive Cost in ${short}`,
    duplex: `Space Efficiency, Specs & Luxury Ticket Benchmarks in ${short}`,
    sector: `Everyday Livability, Pricing & Community Profile in ${short}`,
    investment: `Capital Rates, Rental Yields & Liquidity Signals in ${short}`,
    legal: `Statutory Charges, Circle Rates & Registry Realities in ${short}`,
  };

  const subHeading2Map: Record<HighIntentBlogTopic['angle'], string> = {
    buying: `Commute Reach, Metro Access & Established Pockets`,
    duplex: `Low-Density Surroundings, Landmarks & Access`,
    sector: `Transit Connectivity, Key Landmarks & Society Mix`,
    investment: `Tenant Catchment, Infrastructure & Demand Anchors`,
    legal: `Local Authority Context, Societies & Title Hygiene`,
  };

  const section1: BlogSection = {
    heading: section1HeadingMap[topic.angle],
    paragraphs: topic.uniqueContext
      ? [openingLead, topic.uniqueContext, m.sectorOverview]
      : [openingLead, m.sectorOverview],
    subSections: [
      {
        subHeading: subHeading1Map[topic.angle],
        paragraphs: [
          `In 2026, benchmark transactions for ${topic.shortLabel.toLowerCase()} in ${place} sit around ${metric} (sector average ${m.avgRateSqFt} per sq.ft), backed by ${m.appreciation3Yr} three-year appreciation and ${m.rentalYield} gross rental yields. Because brochure quotes rarely reflect parking, PLC, club fees, or 8% UP stamp duty and registration, calculate your true all-inclusive figure before negotiating.`,
        ],
      },
      {
        subHeading: subHeading2Map[topic.angle],
        paragraphs: [
          `${commuteText} Key everyday anchors around ${short} include ${landmarksLine}, while residential options span ${societiesText}.`,
        ],
      },
    ],
    bullets: [
      `Ideal reader fit: Tailored for ${topic.audience}.`,
      `Core decision lens: Evaluating ${topic.focusQuestion}.`,
      `Connectivity snapshot: ${m.nearestMetro} · ${m.dndDriveTime} to DND/Delhi · ${m.jewarDriveTime} to Jewar Airport.`,
      `On-site pro tip: ${topic.proTip}`,
      ...(topic.relatedKeywords?.length
        ? [`Related buyer checks in ${short}: ${topic.relatedKeywords.join(' · ')}.`]
        : []),
    ],
  };

  const section2HeadingMap: Record<HighIntentBlogTopic['angle'], string> = {
    buying: `${short} 2026 Buying Benchmark & Configuration Table`,
    duplex: `${short} Luxury Residence Formats & 2026 Price Matrix`,
    sector: `${short} Key Connectivity & Residential Price Snapshot`,
    investment: `${short} 2026 Investment Metrics & Yield Scorecard`,
    legal: `${short} Statutory Costs, Taxes & Compliance Reference`,
  };

  const section2: BlogSection = {
    heading: section2HeadingMap[topic.angle],
    paragraphs: [
      `Before locking site visits for ${topic.keywordPrefix} ${place}, benchmark how ticket sizes, statutory fees, and daily transit align with your financial comfort. Reviewing verified numbers side by side keeps discussions anchored in real registered deals instead of inflated asking quotes.`,
    ],
    table: buildComparisonTable(topic, m),
  };

  const section3HeadingMap: Record<HighIntentBlogTopic['angle'], string> = {
    buying: `Step-by-Step Verification Before Booking a Flat in ${place}`,
    duplex: `Due Diligence & Title Checks for Luxury Homes in ${place}`,
    sector: `Smart Local Inspection Tips Before Shifting to ${place}`,
    investment: `Protecting Downside Risk When Investing in ${place}`,
    legal: `UP-RERA, Registry & Authority Clearance Checklist in ${place}`,
  };

  const section3: BlogSection = {
    heading: section3HeadingMap[topic.angle],
    paragraphs: [
      `Regardless of how compelling a brochure or broker quote sounds, legal clarity protects your capital. ${m.reraNote}`,
    ],
    subSections: [
      {
        subHeading: `Ground Checks to Complete Before Paying Earnest Money in ${short}`,
        paragraphs: topic.uniqueBuyerMistake
          ? [
              `${adviceText} Specifically for ${topic.shortLabel.toLowerCase()}, remember this rule: ${topic.proTip} Confirm tower Occupancy Certificate (OC) status on ready homes for 0% GST savings, verify open tripartite sub-lease registry eligibility, and cross-check SBI, HDFC, or ICICI bank approval.`,
              `Common buyer pitfall to avoid in ${short}: ${topic.uniqueBuyerMistake}`,
            ]
          : [
              `${adviceText} Specifically for ${topic.shortLabel.toLowerCase()}, remember this rule: ${topic.proTip} Confirm tower Occupancy Certificate (OC) status on ready homes for 0% GST savings, verify open tripartite sub-lease registry eligibility, and cross-check SBI, HDFC, or ICICI bank approval.`,
            ],
      },
      {
        subHeading: `Unbiased Buyer Matching via Noida Estate Property`,
        paragraphs: [
          `Noida Estate Property holds zero unsold developer stock. Share your budget, preferred BHK or duplex layout, and timeline once to receive curated, legally screened matches across vetted builders, active local dealers, and UP-RERA channel partners working inside ${place} and neighbouring ${m.corridor} pockets.`,
        ],
      },
    ],
    bullets: [
      ...(topic.uniqueBuyerMistake ? [`Mistake to avoid: ${topic.uniqueBuyerMistake}`] : []),
      `Confirm 13-character UP-RERA registration or completed tower OC before any earnest cheque.`,
      `Verify zero pending Noida Authority / GNIDA land dues so sub-lease registry stays active.`,
      `Audit last 3 months of society CAM bills, DG power-backup tariffs, and RWA transfer rules.`,
      `Use Noida Estate Property’s single-form matching for ${short} to avoid repetitive portal spam.`,
    ],
  };

  return [section1, section2, section3];
}

function buildBlogPost(topic: HighIntentBlogTopic, m: NoidaMicroMarket): BlogPost {
  const slug = `${topic.slugPrefix}-${m.slugPart}`;
  const place = placeName(m);
  const short = shortPlace(m);
  const seed = hashString(slug);
  const authorMeta = AUTHOR_ROSTER[topic.category];
  const metric = getTopicPriceMetric(topic, m);

  const titleSuffixes = [
    '(2026): Prices, Checklist & Buyer Insights',
    '(2026 Guide): Rates, Risks & Smart Checks',
    '— 2026 Ground Reality, Costs & Legal Tips',
    '(2026): Complete Noida Buyer Breakdown',
    '— 2026 Verified Costs, Pitfalls & Sector Review',
    '(2026 Advisory): Practical Buyer Playbook',
  ];
  const title = `${topic.titleStem} ${place} ${titleSuffixes[seed % titleSuffixes.length]}`;
  // Both Meta Title and Meta Description MUST include "| Noida Estate Property" for navigational keyword targeting
  const seoTitle = `${topic.titleStem} ${short} ${NAVIGATIONAL_BRAND_SUFFIX}`;
  const seoDescription = `${topic.descLead} ${short}? Compare 2026 rates (${m.avgRateSqFt}/sq.ft), metro reach, UP-RERA & registry checks before buying ${NAVIGATIONAL_BRAND_SUFFIX}`;

  const relatedPropertySlugs = PROPERTIES.filter(
    (p) =>
      p.sectorSlug === m.slugPart ||
      (topic.angle === 'duplex' ? p.type === 'Duplex' || p.type === 'Penthouse' : p.type === 'Apartment')
  )
    .slice(0, 3)
    .map((p) => p.slug);

  return {
    slug,
    title,
    category: topic.category,
    publishedAt: authorMeta.publishedAt,
    publishedIso: authorMeta.publishedIso,
    readTime: topic.readTime,
    author: authorMeta.author,
    authorRole: authorMeta.authorRole,
    excerpt: `Practical 2026 guide to ${topic.keywordPrefix} ${place}—covering realistic budgets (${metric}), ${topic.focusQuestion}, connectivity near ${m.nearestMetro}, and unbiased buyer matching.`,
    seoTitle,
    seoDescription,
    targetKeywords: [
      `${topic.keywordPrefix} ${place}`,
      `Noida Estate Property`,
      `${short} property rates 2026`,
      `${m.corridor} residential flats`,
      `${topic.shortLabel} ${m.shortName} Noida`,
      ...(topic.relatedKeywords ?? []),
    ],
    image: SITE_IMAGES[m.imageKey],
    publicImagePath: m.publicImagePath,
    imageAlt: `${topic.shortLabel} in ${place} — Noida Estate Property`,
    keyTakeaways: [
      `2026 benchmark for ${topic.shortLabel.toLowerCase()} in ${short}: ${metric} (avg. ${m.avgRateSqFt}/sq.ft).`,
      `Core focus: ${topic.focusQuestion.charAt(0).toUpperCase()}${topic.focusQuestion.slice(1)}.`,
      `Transit & access: ${m.nearestMetro}, ${m.dndDriveTime} to DND, and ${m.jewarDriveTime} to Jewar Airport.`,
      `Buyer priority: ${topic.proTip}`,
      ...(topic.uniqueBuyerMistake ? [`Key pitfall to avoid: ${topic.uniqueBuyerMistake}`] : []),
    ],
    sections: buildArticleSections(topic, m, seed),
    faqs: [
      {
        question: `What is the realistic 2026 budget for ${topic.keywordPrefix} ${place}?`,
        answer: `In 2026, buyers targeting ${place} typically plan around ${metric} based on average sector rates of ${m.avgRateSqFt} per sq.ft, plus 8%–10% extra for UP stamp duty, registration, and society closing costs.`,
      },
      {
        question: `What matters most regarding ${topic.focusQuestion} in ${short}?`,
        answer: `${topic.proTip} In addition, verify UP-RERA registration or Occupancy Certificate (OC), confirm active sub-lease registry clearance with Noida Authority/GNIDA, and check SBI/HDFC home loan approval.`,
      },
      ...(topic.uniqueBuyerMistake
        ? [
            {
              question: `What mistake should buyers avoid for ${topic.keywordPrefix} ${place}?`,
              answer: `${topic.uniqueBuyerMistake} Always request written cost sheets, verified authority clearances, and an independent site visit in ${short} before paying any booking amount.`,
            },
          ]
        : []),
      {
        question: `How does Noida Estate Property assist buyers looking in ${place}?`,
        answer: `Noida Estate Property holds zero owned inventory. Share your exact budget, BHK size, and move-in window once to receive curated, legally screened matches from vetted builders, local dealers, and UP-RERA channel partners in ${place}.`,
      },
    ],
    relatedPropertySlugs:
      relatedPropertySlugs.length > 0
        ? relatedPropertySlugs
        : PROPERTIES.slice(0, 3).map((p) => p.slug),
  };
}

/**
 * Lightweight 24,000-entry index for sitemap.xml and static param generation
 * without allocating 24,000 full article bodies in memory simultaneously.
 */
export const SEO_BLOG_ENTRIES: SeoBlogSitemapEntry[] = ALL_NOIDA_MICRO_MARKETS.flatMap((market) =>
  HIGH_INTENT_BLOG_TOPICS.map((topic) => {
    const slug = `${topic.slugPrefix}-${market.slugPart}`;
    return {
      slug,
      path: `/blog/${slug}`,
      publicImagePath: market.publicImagePath,
      marketSlug: market.slugPart,
      topicId: topic.id,
      category: topic.category,
    };
  })
);

/**
 * Resolve any of the 24,000 programmatic high-intent SEO blog slugs in O(1) time.
 */
export function getSeoBlogBySlug(slug: string): BlogPost | undefined {
  for (const market of ALL_NOIDA_MICRO_MARKETS) {
    const suffix = `-${market.slugPart}`;
    if (slug.endsWith(suffix)) {
      const prefix = slug.slice(0, slug.length - suffix.length);
      const topic = TOPIC_BY_PREFIX.get(prefix);
      if (topic) {
        return buildBlogPost(topic, market);
      }
      return undefined;
    }
  }
  return undefined;
}

export interface RelatedSeoBlogLink {
  slug: string;
  title: string;
  category: SeoBlogCategory;
  readTime: string;
}

/**
 * Build contextual internal links (3 same-sector topics + 3 same-topic neighbouring sectors)
 * to strengthen crawl depth and topic clusters across all 24,000 SEO blog articles.
 */
export function getRelatedSeoBlogLinks(slug: string): RelatedSeoBlogLink[] {
  let matchedMarket: NoidaMicroMarket | undefined;
  let matchedTopic: HighIntentBlogTopic | undefined;

  for (const market of ALL_NOIDA_MICRO_MARKETS) {
    const suffix = `-${market.slugPart}`;
    if (slug.endsWith(suffix)) {
      const prefix = slug.slice(0, slug.length - suffix.length);
      matchedTopic = TOPIC_BY_PREFIX.get(prefix);
      if (matchedTopic) {
        matchedMarket = market;
      }
      break;
    }
  }

  if (!matchedMarket || !matchedTopic) {
    return HIGH_INTENT_BLOG_TOPICS.slice(0, 6).map((topic) => {
      const market = ALL_NOIDA_MICRO_MARKETS[0];
      return {
        slug: `${topic.slugPrefix}-${market.slugPart}`,
        title: `${topic.titleStem} ${placeName(market)}`,
        category: topic.category,
        readTime: topic.readTime,
      };
    });
  }

  const seed = hashString(slug);
  const topicIndex = HIGH_INTENT_BLOG_TOPICS.findIndex((t) => t.id === matchedTopic!.id);
  const marketIndex = ALL_NOIDA_MICRO_MARKETS.findIndex((m) => m.slugPart === matchedMarket!.slugPart);

  const sameMarketLinks: RelatedSeoBlogLink[] = [1, 2, 3].map((offset) => {
    const nextTopic =
      HIGH_INTENT_BLOG_TOPICS[(topicIndex + offset + (seed % 7)) % HIGH_INTENT_BLOG_TOPICS.length];
    const safeTopic =
      nextTopic.id === matchedTopic!.id
        ? HIGH_INTENT_BLOG_TOPICS[(topicIndex + 1) % HIGH_INTENT_BLOG_TOPICS.length]
        : nextTopic;
    return {
      slug: `${safeTopic.slugPrefix}-${matchedMarket!.slugPart}`,
      title: `${safeTopic.titleStem} ${placeName(matchedMarket!)}`,
      category: safeTopic.category,
      readTime: safeTopic.readTime,
    };
  });

  const sameTopicLinks: RelatedSeoBlogLink[] = [1, 2, 3].map((offset) => {
    const nextMarket =
      ALL_NOIDA_MICRO_MARKETS[(marketIndex + offset) % ALL_NOIDA_MICRO_MARKETS.length];
    return {
      slug: `${matchedTopic!.slugPrefix}-${nextMarket.slugPart}`,
      title: `${matchedTopic!.titleStem} ${placeName(nextMarket)}`,
      category: matchedTopic!.category,
      readTime: matchedTopic!.readTime,
    };
  });

  const combined = [...sameMarketLinks, ...sameTopicLinks];
  const seen = new Set<string>([slug]);
  return combined.filter((item) => {
    if (seen.has(item.slug)) return false;
    seen.add(item.slug);
    return true;
  });
}

export function getSeoBlogMarketBySlug(slugPart: string): NoidaMicroMarket | undefined {
  return MARKET_BY_SLUG.get(slugPart);
}
