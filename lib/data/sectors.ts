import type { StaticImageData } from 'next/image';
import { SITE_IMAGES } from './properties';

export interface SectorGuide {
  slug: string;
  name: string;
  headline: string;
  avgPriceSqFt: string;
  threeYearGrowth: string;
  rentalYield: string;
  bestFor: string;
  connectivitySummary: string;
  image: StaticImageData;
  publicImagePath: string;
  imageAlt: string;
  seoTitle: string;
  seoDescription: string;
  overview: string;
  whyBuyersChoose: string[];
  duplexAndApartmentMix: {
    category: string;
    typicalSize: string;
    priceBand: string;
  }[];
  infrastructureCatalysts: string[];
  faqs: { question: string; answer: string }[];
}

export const SECTORS: SectorGuide[] = [
  {
    slug: 'sector-150-noida',
    name: 'Sector 150, Noida',
    headline: 'Noida’s Greenest Low-Density Corridor for Sky Duplexes & Golf Residences',
    avgPriceSqFt: '₹11,200 – ₹14,500',
    threeYearGrowth: '+46% (2023–2026)',
    rentalYield: '3.4% – 3.9%',
    bestFor: 'Luxury Duplex Buyers, Sports Families & Long-Term Investors',
    connectivitySummary: '4 mins to Noida Expressway · 7 mins to Sector 148 Metro · 38 mins to Jewar Airport',
    image: SITE_IMAGES.noidaCorridor,
    publicImagePath: '/images/noida-corridor.jpg',
    imageAlt: 'Tree-lined avenues and green residential skyline of Sector 150 Noida',
    seoTitle: 'Sector 150 Noida Real Estate Guide | Duplexes, Apartments & Price Trends 2026',
    seoDescription:
      'Complete Sector 150 Noida property guide covering 4 BHK duplexes, luxury apartments, current per sq.ft rates, RERA status, and Jewar Airport growth outlook.',
    overview:
      'Sector 150 stands apart in NCR planning because 80% of its master plan is reserved for green cover, including the 40-acre Shaheed Bhagat Singh Park and an integrated 9-hole golf course. All overhead power cables are underground, giving buyers resort-grade air quality and unobstructed views.',
    whyBuyersChoose: [
      'Lowest residential density on the Noida-Greater Noida Expressway',
      'Direct confluence of Noida Expressway, Yamuna Expressway, and Eastern Peripheral Expressway',
      'Strong presence of Grade-A developers building double-height duplexes and 3–4 BHK towers',
      'Major beneficiary of Noida International Airport (Jewar) and Sector 142–144 IT SEZs',
    ],
    duplexAndApartmentMix: [
      { category: '3 BHK Luxury Apartment', typicalSize: '1,950 – 2,400 sq.ft', priceBand: '₹2.20 Cr – ₹3.10 Cr' },
      { category: '4 BHK Corner Apartment', typicalSize: '2,800 – 3,450 sq.ft', priceBand: '₹3.30 Cr – ₹4.40 Cr' },
      { category: '4 & 5 BHK Sky Duplex', typicalSize: '4,100 – 5,600 sq.ft', priceBand: '₹4.75 Cr – ₹7.20 Cr' },
    ],
    infrastructureCatalysts: [
      'Operational Aqua Line Metro at Sector 148 with feeder shuttle connectivity',
      '40-acre Shaheed Bhagat Singh Park with Amphitheatre & Jogging Trails',
      'Proposed Faridabad-Noida-Ghaziabad (FNG) corridor improving Faridabad access',
    ],
    faqs: [
      {
        question: 'Are duplexes in Sector 150 Noida a safe investment in 2026?',
        answer:
          'Buyers should verify UP-RERA registration, clear Noida Authority land dues, and Occupancy Certificate status. Completed and near-completion Grade-A societies in Sector 150 have recorded 40%+ appreciation over three years.',
      },
      {
        question: 'How far is Sector 150 from South Delhi?',
        answer:
          'Sector 150 is approximately 25–30 minutes from the DND Flyway via the signal-free Noida-Greater Noida Expressway.',
      },
    ],
  },
  {
    slug: 'sector-128-noida',
    name: 'Sector 128, Noida',
    headline: 'Golf Course Frontage & Ultra-Luxury Duplex Living Minutes from South Delhi',
    avgPriceSqFt: '₹13,500 – ₹17,800',
    threeYearGrowth: '+52% (2023–2026)',
    rentalYield: '3.6% – 4.2%',
    bestFor: 'CXOs, Business Owners & South Delhi Upgraders',
    connectivitySummary: '12 mins to DND Flyway · 4 mins to Jaypee Hospital · Direct Expressway Entry',
    image: SITE_IMAGES.heroDuplex,
    publicImagePath: '/images/hero-noida-duplex.jpg',
    imageAlt: 'Luxury golf-facing duplex residential towers in Sector 128 Noida',
    seoTitle: 'Sector 128 Noida Property Guide | Golf-View Duplexes & Luxury Flats',
    seoDescription:
      'Explore Sector 128 Noida real estate: 5 BHK golf-view duplexes, luxury 4 BHK apartments, 2026 price per sq.ft, and South Delhi connectivity.',
    overview:
      'Anchored by an 18-hole Graham Cooke-designed championship golf course and Jaypee Multi-Specialty Hospital, Sector 128 is Noida’s premier trophy address. Families relocating from South Delhi colonies choose Sector 128 for gated security, large-format 4 & 5 BHK duplexes, and immediate Expressway access.',
    whyBuyersChoose: [
      'Unrivalled 18-hole championship golf course views from high-rise duplex towers',
      'Fastest South Delhi commute among Noida’s luxury gated enclaves (12 mins to DND)',
      'Adjacent to Step by Step, Prometheus, and Lotus Valley International schools',
      'Limited supply of new land parcels protects long-term capital values',
    ],
    duplexAndApartmentMix: [
      { category: '3 BHK Golf-View Flat', typicalSize: '2,250 – 2,650 sq.ft', priceBand: '₹3.10 Cr – ₹4.10 Cr' },
      { category: '4 BHK Luxury Apartment', typicalSize: '3,200 – 3,900 sq.ft', priceBand: '₹4.50 Cr – ₹6.10 Cr' },
      { category: '5 BHK Duplex & Penthouse', typicalSize: '5,000 – 6,800 sq.ft', priceBand: '₹7.25 Cr – ₹10.50 Cr' },
    ],
    infrastructureCatalysts: [
      'Chilla Elevated Corridor project set to cut Delhi-Noida Expressway peak congestion',
      'Adjacent commercial Grade-A office hubs in Sectors 125, 126, and 127',
      'Direct access to Max and Jaypee tertiary healthcare within 5 minutes',
    ],
    faqs: [
      {
        question: 'What makes Sector 128 popular for 5 BHK duplexes?',
        answer:
          'Large plot sizes and golf-course zoning allow builders in Sector 128 to design 5,000+ sq.ft double-height duplexes with private lift lobbies and unobstructed green panoramas.',
      },
    ],
  },
  {
    slug: 'sector-44-noida',
    name: 'Sector 44, Noida',
    headline: 'Established Central Noida Address with Dual-Metro Access & Zero Wait Risk',
    avgPriceSqFt: '₹12,800 – ₹16,000',
    threeYearGrowth: '+38% (2023–2026)',
    rentalYield: '3.8% – 4.4%',
    bestFor: 'End-Use Families, Doctors & Senior Corporate Executives',
    connectivitySummary: '5 mins to Botanical Garden Metro · 9 mins to DND · Next to Amity School',
    image: SITE_IMAGES.apartmentSuite,
    publicImagePath: '/images/apartment-living.jpg',
    imageAlt: 'Central Noida Sector 44 luxury apartment living room with sunlit greenery',
    seoTitle: 'Sector 44 Noida Apartments & Luxury Flats | 2026 Buyer Guide',
    seoDescription:
      'Discover ready-to-move 3 BHK and 4 BHK luxury apartments in Sector 44 Noida near Botanical Garden Metro. Price trends, rentals, and verified listings.',
    overview:
      'Sector 44 is one of Central Noida’s most resilient residential pockets, combining mature tree canopies, independent kothi neighbourhoods, and boutique gated towers. Buyers eliminate construction risk because almost all inventory is ready-to-move with clear OC and high resale liquidity.',
    whyBuyersChoose: [
      '5 minutes to Botanical Garden Interchange Metro connecting Blue and Magenta Lines',
      'Surrounded by Sector 18 retail, DLF Mall of India, and Noida Golf Course',
      'Walking access to Amity International School and established neighbourhood markets',
      'Steady rental income from corporate executives working across Delhi and Noida',
    ],
    duplexAndApartmentMix: [
      { category: '3 BHK Ready Apartment', typicalSize: '1,950 – 2,350 sq.ft', priceBand: '₹2.65 Cr – ₹3.30 Cr' },
      { category: '4 BHK + Study Apartment', typicalSize: '2,800 – 3,500 sq.ft', priceBand: '₹3.80 Cr – ₹5.10 Cr' },
      { category: 'Duplex Penthouse / Builder Floor', typicalSize: '3,800 – 5,000 sq.ft', priceBand: '₹5.40 Cr – ₹7.80 Cr' },
    ],
    infrastructureCatalysts: [
      'Direct access to Dadri Main Road and Expressway link roads',
      'Established 24x7 civic utilities, piped gas, and low power outage track record',
      'Proximity to Noida Film City (Sector 16A) and Sector 18 CBD',
    ],
    faqs: [
      {
        question: 'Are there new under-construction projects in Sector 44 Noida?',
        answer:
          'New group-housing land in Sector 44 is virtually exhausted, which makes ready-to-move resale luxury apartments and independent duplex floors highly sought after.',
      },
    ],
  },
  {
    slug: 'noida-expressway',
    name: 'Noida Expressway Corridor',
    headline: 'The 24-km Growth Spine Connecting South Delhi, IT SEZs & Jewar Airport',
    avgPriceSqFt: '₹9,500 – ₹16,500',
    threeYearGrowth: '+49% (2023–2026)',
    rentalYield: '3.9% – 4.6%',
    bestFor: 'IT Professionals, NRIs & Capital-Appreciation Investors',
    connectivitySummary: 'Sectors 94, 108, 128, 137, 142 & 150 · Signal-Free 6-Lane Corridor',
    image: SITE_IMAGES.apartmentTower,
    publicImagePath: '/images/apartment-tower.jpg',
    imageAlt: 'Modern luxury residential apartment towers along Noida-Greater Noida Expressway',
    seoTitle: 'Noida Expressway Real Estate 2026 | Duplexes, Apartments & ROI Guide',
    seoDescription:
      'Compare Sectors 94, 128, 137, and 150 along Noida Expressway for 3 BHK flats, 4 BHK apartments, and duplex penthouses with 2026 price data.',
    overview:
      'Stretching 24.5 kilometres from Mahamaya Flyway to Pari Chowk, the Noida-Greater Noida Expressway hosts over 45 million sq.ft of Grade-A IT/ITeS offices (Advant, Infosys, TCS, Microsoft, Candor, Oxygen SEZ). Residential sectors flanking the corridor enjoy unmatched tenant demand and clean urban planning.',
    whyBuyersChoose: [
      'Direct walk-to-work proximity to Fortune 500 corporate campuses in Sectors 125–145',
      'Complete spectrum of inventory from ₹1.6 Cr 3 BHK flats to ₹9.5 Cr sky duplexes',
      'Aqua Line Metro stations running parallel across Sectors 137, 142, 143, 144, and 148',
      'Strong NRI and investor tailwinds from Noida International Airport (Jewar)',
    ],
    duplexAndApartmentMix: [
      { category: '3 BHK IT-Corridor Apartment (Sec 137/143)', typicalSize: '1,650 – 2,100 sq.ft', priceBand: '₹1.60 Cr – ₹2.35 Cr' },
      { category: '4 BHK Luxury Apartment (Sec 108/150)', typicalSize: '2,700 – 3,500 sq.ft', priceBand: '₹3.20 Cr – ₹4.75 Cr' },
      { category: '5 BHK Duplex Penthouse (Sec 94/128)', typicalSize: '5,200 – 6,400 sq.ft', priceBand: '₹7.50 Cr – ₹10.20 Cr' },
    ],
    infrastructureCatalysts: [
      'Microsoft India Development Center & Infosys Noida campus expansion',
      'Upcoming Sector 142 to Botanical Garden Aqua Line extension corridor',
      'Seamless link onto Yamuna Expressway toward Film City & Jewar Airport',
    ],
    faqs: [
      {
        question: 'Which sector on Noida Expressway gives the best rental yield?',
        answer:
          'Sectors 137 and 143 consistently lead rental yields at 4.0%–4.6% because tenants can walk to Advant Navis, Oxygen SEZ, and Sector 137/142 metro stations.',
      },
    ],
  },
];

export function getSectorBySlug(slug: string): SectorGuide | undefined {
  return SECTORS.find((s) => s.slug === slug);
}
