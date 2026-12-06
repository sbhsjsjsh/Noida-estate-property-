import type { StaticImageData } from 'next/image';
import heroDuplexImg from '@/src/assets/images/hero_noida_duplex_skyline_1796551092069.jpg';
import duplexInteriorImg from '@/src/assets/images/duplex_interior_living_1796551092950.jpg';
import apartmentTowerImg from '@/src/assets/images/luxury_apartment_tower_1796551093744.jpg';
import penthouseTerraceImg from '@/src/assets/images/penthouse_terrace_view_1796551094739.jpg';
import apartmentSuiteImg from '@/src/assets/images/apartment_master_suite_1796551095770.jpg';
import noidaCorridorImg from '@/src/assets/images/noida_green_corridor_1796551096041.jpg';

export type PropertyCategory = 'Duplex' | 'Apartment' | 'Penthouse';

export interface PropertyListing {
  slug: string;
  title: string;
  developer: string;
  type: PropertyCategory;
  configuration: string;
  bedrooms: number;
  bathrooms: number;
  sector: string;
  sectorSlug: string;
  microMarket: string;
  priceDisplay: string;
  priceCrores: number;
  pricePerSqFt: string;
  areaSqFt: number;
  carpetSqFt: number;
  possession: 'Ready to Move' | 'Dec 2026' | 'Mar 2027' | 'Dec 2027';
  reraId: string;
  facing: string;
  floorInfo: string;
  parking: string;
  image: StaticImageData;
  publicImagePath: string;
  imageAlt: string;
  summary: string;
  seoTitle: string;
  seoDescription: string;
  highlights: string[];
  connectivity: { label: string; distance: string }[];
  amenities: string[];
  specifications: { label: string; value: string }[];
  faqs: { question: string; answer: string }[];
}

export const SITE_IMAGES = {
  heroDuplex: heroDuplexImg,
  duplexInterior: duplexInteriorImg,
  apartmentTower: apartmentTowerImg,
  penthouseTerrace: penthouseTerraceImg,
  apartmentSuite: apartmentSuiteImg,
  noidaCorridor: noidaCorridorImg,
};

export const PROPERTIES: PropertyListing[] = [
  {
    slug: 'sector-150-golf-greens-4bhk-duplex',
    title: 'The Greens Sky Duplex',
    developer: 'ATS & Pristine Estates Partner Inventory',
    type: 'Duplex',
    configuration: '4 BHK Double-Height Duplex',
    bedrooms: 4,
    bathrooms: 5,
    sector: 'Sector 150, Noida',
    sectorSlug: 'sector-150-noida',
    microMarket: 'Noida Expressway South',
    priceDisplay: '₹4.85 Cr',
    priceCrores: 4.85,
    pricePerSqFt: '₹11,410 / sq.ft',
    areaSqFt: 4250,
    carpetSqFt: 3080,
    possession: 'Ready to Move',
    reraId: 'UPRERAPRJ14289',
    facing: 'North-East Park & Golf Facing',
    floorInfo: '22nd & 23rd Floor · Private Elevator Lobby',
    parking: '3 Covered Basement Bays (EV Ready)',
    image: duplexInteriorImg,
    publicImagePath: '/images/duplex-interior.jpg',
    imageAlt: 'Double-height 4 BHK luxury duplex living room in Sector 150 Noida',
    summary:
      'Low-density 4 BHK double-height duplex overlooking the 9-hole golf course and Shaheed Bhagat Singh Park in Noida’s greenest residential sector.',
    seoTitle: '4 BHK Luxury Duplex in Sector 150 Noida | The Greens Sky Duplex',
    seoDescription:
      'Explore a ready-to-move 4,250 sq.ft 4 BHK double-height duplex in Sector 150 Noida with golf course views, UP-RERA verification, and direct site visit booking.',
    highlights: [
      '22-foot double-height formal living room with acoustic triple-glazed facade',
      'Internal floating timber and blackened steel staircase linking family lounge',
      'Only 2 residences per core with biometric private lift foyer',
      '80% dedicated open green cover across the Sector 150 master plan',
    ],
    connectivity: [
      { label: 'Noida-Greater Noida Expressway', distance: '4 mins drive' },
      { label: 'Sector 148 Aqua Line Metro', distance: '7 mins drive' },
      { label: 'Yamuna Expressway Zero Point', distance: '8 mins drive' },
      { label: 'Noida International Airport (Jewar)', distance: '38 mins via Yamuna Exp.' },
      { label: 'Genesis Global & Pathways Schools', distance: '12 mins drive' },
    ],
    amenities: [
      '9-Hole Executive Golf Course',
      'Temperature-Controlled Indoor Pool',
      'Private Residents Clubhouse (45,000 sq.ft)',
      '3-Tier Access Control & CCTV',
      'EV Fast-Charging Basement Bays',
      'Tennis, Squash & Indoor Badminton Courts',
    ],
    specifications: [
      { label: 'Super Built-Up Area', value: '4,250 sq.ft' },
      { label: 'RERA Carpet Area', value: '3,080 sq.ft' },
      { label: 'Ceiling Height (Living)', value: '22 ft Double-Height' },
      { label: 'Flooring', value: 'Imported Botticino Marble & Engineered Oak' },
      { label: 'Air Conditioning', value: 'VRV / VRF Ducted Climate Control' },
      { label: 'Maintenance Estimate', value: '₹6.50 / sq.ft monthly' },
    ],
    faqs: [
      {
        question: 'Is this Sector 150 duplex UP-RERA registered and ready for registry?',
        answer:
          'Yes. The tower holds Occupancy Certificate (OC) and active UP-RERA registration UPRERAPRJ14289, enabling immediate possession and bank financing from HDFC, SBI, and ICICI.',
      },
      {
        question: 'Can I schedule a guided private tour with floor plan and price sheet?',
        answer:
          'Yes. Submit the inquiry form on this page to receive the verified RERA floor plan PDF, all-inclusive cost sheet, and a confirmed weekend or weekday site visit slot.',
      },
    ],
  },
  {
    slug: 'sector-128-fairway-5bhk-duplex',
    title: 'Fairway Crest 5 BHK Duplex',
    developer: 'Kalpataru & Wish Town Enclave',
    type: 'Duplex',
    configuration: '5 BHK Golf-View Duplex',
    bedrooms: 5,
    bathrooms: 6,
    sector: 'Sector 128, Noida',
    sectorSlug: 'sector-128-noida',
    microMarket: 'Noida Expressway Prime',
    priceDisplay: '₹7.60 Cr',
    priceCrores: 7.6,
    pricePerSqFt: '₹14,200 / sq.ft',
    areaSqFt: 5350,
    carpetSqFt: 3890,
    possession: 'Dec 2026',
    reraId: 'UPRERAPRJ29104',
    facing: 'East · 18-Hole Graham Cooke Golf Course',
    floorInfo: '18th & 19th Floor · Wraparound Deck',
    parking: '4 Covered Basement Bays',
    image: heroDuplexImg,
    publicImagePath: '/images/hero-noida-duplex.jpg',
    imageAlt: 'Sector 128 Noida 5 BHK golf-view duplex tower overlooking green fairways',
    summary:
      'Signature 5,350 sq.ft 5 BHK duplex along the 18-hole championship golf course in Sector 128, 12 minutes from DND Flyway and South Delhi.',
    seoTitle: '5 BHK Golf-View Duplex in Sector 128 Noida | Fairway Crest',
    seoDescription:
      'Buy a 5,350 sq.ft 5 BHK duplex in Sector 128 Noida overlooking the 18-hole golf course. 12 mins to DND Flyway. Request verified pricing and brochure.',
    highlights: [
      'Unobstructed panoramic frontage over the 18-hole golf greens',
      'Separate staff quarters with dedicated service elevator entry',
      '1,100 sq.ft wraparound landscaped sky balcony across both levels',
      'Direct signal-free commute to DND Flyway, Nehru Place & South Delhi',
    ],
    connectivity: [
      { label: 'DND Flyway (South Delhi Entry)', distance: '12 mins drive' },
      { label: 'Jaypee Hospital Sector 128', distance: '4 mins drive' },
      { label: 'Step by Step & Lotus Valley Schools', distance: '9 mins drive' },
      { label: 'Okhla Bird Sanctuary Metro (Magenta)', distance: '11 mins drive' },
      { label: 'DLF Mall of India, Sector 18', distance: '14 mins drive' },
    ],
    amenities: [
      '18-Hole Golf Course Privileges',
      'Concierge & Valet Drop-Off Lobby',
      'Spa, Sauna & Lap Pool',
      'Private Screening Room & Co-Working Lounge',
      '100% Power Backup & Dual Water Softening',
      'Dedicated Service Core for Domestic Staff',
    ],
    specifications: [
      { label: 'Super Built-Up Area', value: '5,350 sq.ft' },
      { label: 'RERA Carpet Area', value: '3,890 sq.ft' },
      { label: 'Kitchen Setup', value: 'Dry + Wet Modular Kitchen (Miele Provisions)' },
      { label: 'Flooring', value: 'Italian Statuario Marble & Solid Teak Bedrooms' },
      { label: 'Security', value: 'RFID Boom Barriers + Video Door Intercom' },
      { label: 'Payment Plan', value: '40:30:30 Construction-Linked' },
    ],
    faqs: [
      {
        question: 'Why is Sector 128 preferred over Gurgaon Golf Course Extension by South Delhi families?',
        answer:
          'Sector 128 offers immediate 12-minute access to South Delhi via the DND Flyway at roughly 35–40% lower per-sq.ft capital values than comparable golf-facing duplexes on Golf Course Road.',
      },
      {
        question: 'Are customization options available on the upper duplex floor?',
        answer:
          'Early-stage buyers before Q4 handover can opt to convert the 5th bedroom into a private home office or acoustic media room.',
      },
    ],
  },
  {
    slug: 'sector-44-heritage-4bhk-apartment',
    title: 'Avenue 44 Corner Residences',
    developer: 'Central Noida Boutique Consortium',
    type: 'Apartment',
    configuration: '4 BHK + Study Luxury Apartment',
    bedrooms: 4,
    bathrooms: 4,
    sector: 'Sector 44, Noida',
    sectorSlug: 'sector-44-noida',
    microMarket: 'Central Noida',
    priceDisplay: '₹3.95 Cr',
    priceCrores: 3.95,
    pricePerSqFt: '₹13,620 / sq.ft',
    areaSqFt: 2900,
    carpetSqFt: 2140,
    possession: 'Ready to Move',
    reraId: 'UPRERAPRJ10873',
    facing: 'Three-Side Open · Central Park View',
    floorInfo: '14th Floor · Corner Stack',
    parking: '2 Covered Basement Bays',
    image: apartmentSuiteImg,
    publicImagePath: '/images/apartment-living.jpg',
    imageAlt: 'Spacious 4 BHK luxury apartment living and dining room in Sector 44 Noida',
    summary:
      'Move-in-ready 4 BHK corner apartment in Sector 44 with quick walkability to Botanical Garden Interchange Metro and Amity International School.',
    seoTitle: '4 BHK Luxury Apartment in Sector 44 Noida | Ready to Move',
    seoDescription:
      'Ready-to-move 2,900 sq.ft 4 BHK + study apartment in Sector 44 Noida near Botanical Garden Metro. Verified title, low density, book site visit today.',
    highlights: [
      'Three-side open corner layout maximizing winter sun and cross ventilation',
      '5 minutes from Botanical Garden Metro Interchange (Blue + Magenta Lines)',
      'Established social ecosystem: Amity School, Golf Course & Sector 18 market',
      'Strong corporate rental yield of ₹95,000–₹1.15 Lakh per month',
    ],
    connectivity: [
      { label: 'Botanical Garden Metro Interchange', distance: '5 mins drive' },
      { label: 'Noida Golf Course, Sector 38', distance: '6 mins drive' },
      { label: 'Amity International School, Sector 44', distance: '3 mins drive' },
      { label: 'DND Flyway Toll Plaza', distance: '9 mins drive' },
      { label: 'Kailash & Max Healthcare', distance: '10 mins drive' },
    ],
    amenities: [
      'Landscaped Central Podium Lawn',
      'Residents Gym & Yoga Pavilion',
      'Indoor Kids Play Studio',
      'Banquet Hall for Family Events',
      '24x7 Power Backup & Piped PNG Gas',
      'Dedicated Visitor Parking Zone',
    ],
    specifications: [
      { label: 'Super Built-Up Area', value: '2,900 sq.ft' },
      { label: 'RERA Carpet Area', value: '2,140 sq.ft' },
      { label: 'Balcony Depth', value: '7.5 ft Wide Sit-Out Balconies' },
      { label: 'Flooring', value: 'Honed Travertine Living · Wooden Master Suite' },
      { label: 'Bath Fittings', value: 'Grohe & Duravit Concealed Fixtures' },
      { label: 'Registry Status', value: 'OC Received · Ready for Immediate Transfer' },
    ],
    faqs: [
      {
        question: 'What is the typical rental demand for 4 BHK apartments in Sector 44 Noida?',
        answer:
          'Due to dual-line metro connectivity and proximity to Sector 16A Film City, Sector 18, and South Delhi, 4 BHK apartments in Sector 44 achieve near-zero vacancy with senior corporate tenants.',
      },
    ],
  },
  {
    slug: 'sector-94-skyline-penthouse-duplex',
    title: 'Riverview Crown Duplex Penthouse',
    developer: 'M3M & Expressway Signature Collection',
    type: 'Penthouse',
    configuration: '5 BHK Duplex Penthouse + Sky Deck',
    bedrooms: 5,
    bathrooms: 6,
    sector: 'Sector 94, Noida',
    sectorSlug: 'noida-expressway',
    microMarket: 'Noida Expressway Gateway',
    priceDisplay: '₹9.40 Cr',
    priceCrores: 9.4,
    pricePerSqFt: '₹15,410 / sq.ft',
    areaSqFt: 6100,
    carpetSqFt: 4480,
    possession: 'Mar 2027',
    reraId: 'UPRERAPRJ33912',
    facing: 'West & North · Yamuna Bird Sanctuary Views',
    floorInfo: '31st & 32nd Floor · Private Plunge Terrace',
    parking: '4 Private EV Bays + Chauffeur Lounge',
    image: penthouseTerraceImg,
    publicImagePath: '/images/penthouse-terrace.jpg',
    imageAlt: 'Luxury 5 BHK duplex penthouse terrace overlooking Noida Expressway skyline at twilight',
    summary:
      'Ultra-luxury 6,100 sq.ft duplex penthouse at Noida’s zero-kilometre gateway from South Delhi, featuring a 1,450 sq.ft private sky deck and plunge pool deck.',
    seoTitle: '5 BHK Duplex Penthouse in Sector 94 Noida Expressway | Riverview Crown',
    seoDescription:
      'Own a 6,100 sq.ft 5 BHK duplex penthouse in Sector 94 Noida right off Mahamaya Flyway with private sky terrace and Delhi skyline views.',
    highlights: [
      '0 km from South Delhi border via Kalindi Kunj and DND Flyway',
      'Private 1,450 sq.ft teakwood terrace deck with outdoor entertainment lounge',
      'Dedicated private elevator opening directly into both penthouse levels',
      'Architectural acoustic glazing engineered for whisper-quiet interiors',
    ],
    connectivity: [
      { label: 'Okhla Bird Sanctuary Metro Station', distance: '3 mins drive' },
      { label: 'Mahamaya Flyway / DND Corridor', distance: '4 mins drive' },
      { label: 'South Delhi (Greater Kailash / Friends Colony)', distance: '15 mins drive' },
      { label: 'Amity University & Sector 125 IT Hub', distance: '6 mins drive' },
      { label: 'Indira Gandhi International Airport (T3)', distance: '42 mins drive' },
    ],
    amenities: [
      'Private Sky Deck & Barbeque Pavilion',
      'Infinity Edge Rooftop Club Pool',
      'Fine-Dining Residents Lounge',
      'Chauffeur Waiting Lounge & Car Wash Bay',
      'Smart Home Automation (Lighting & Blinds)',
      'Biometric 24x7 Concierge Desk',
    ],
    specifications: [
      { label: 'Super Built-Up Area', value: '6,100 sq.ft' },
      { label: 'Private Terrace Area', value: '1,450 sq.ft Exclusive Use' },
      { label: 'Ceiling Height', value: '12 ft Clear · 24 ft Atrium Void' },
      { label: 'Glazing', value: 'Low-E Double Glazed Aluminum Curtain Wall' },
      { label: 'Lift Access', value: '2 Private High-Speed Elevators' },
      { label: 'RERA Completion', value: 'March 2027' },
    ],
    faqs: [
      {
        question: 'Does the penthouse include exclusive legal rights to the sky terrace?',
        answer:
          'Yes, the 1,450 sq.ft upper terrace is earmarked as an exclusive-use balcony/deck area within the RERA allotment schedule.',
      },
    ],
  },
  {
    slug: 'sector-79-sports-city-3bhk-apartment',
    title: 'Civitech & Sports Avenue 3 BHK',
    developer: 'Sector 79 Low-Density Enclave',
    type: 'Apartment',
    configuration: '3 BHK + Utility Apartment',
    bedrooms: 3,
    bathrooms: 3,
    sector: 'Sector 79, Noida',
    sectorSlug: 'sector-150-noida',
    microMarket: 'Central-East Noida (Sector 7x)',
    priceDisplay: '₹2.35 Cr',
    priceCrores: 2.35,
    pricePerSqFt: '₹10,880 / sq.ft',
    areaSqFt: 2160,
    carpetSqFt: 1585,
    possession: 'Ready to Move',
    reraId: 'UPRERAPRJ18455',
    facing: 'East · Landscaped Sports Arena View',
    floorInfo: '11th Floor · 4 Apartments per Core',
    parking: '2 Covered Bays',
    image: apartmentTowerImg,
    publicImagePath: '/images/apartment-tower.jpg',
    imageAlt: 'Contemporary 3 BHK luxury apartment tower in Sector 79 Noida with landscaped court',
    summary:
      'High-demand 2,160 sq.ft 3 BHK apartment in Sector 79 Sports City offering Aqua Line metro proximity, wide balconies, and immediate family occupancy.',
    seoTitle: '3 BHK Ready-to-Move Apartment in Sector 79 Noida | ₹2.35 Cr',
    seoDescription:
      'Discover a ready-to-move 2,160 sq.ft 3 BHK apartment in Sector 79 Noida near Sector 101 Metro. Ideal for end-use families and rental investors.',
    highlights: [
      '6 minutes to Sector 101 & Sector 76 Aqua Line Metro Stations',
      'Zero wasted corridor space with 1,585 sq.ft usable RERA carpet area',
      'Surrounded by active schools, daily convenience plazas, and sports academies',
      'High liquidity resale market driven by Sector 62 and Expressway IT professionals',
    ],
    connectivity: [
      { label: 'Sector 101 Aqua Line Metro', distance: '6 mins drive' },
      { label: 'Noida City Centre (Blue Line)', distance: '12 mins drive' },
      { label: 'Sector 62 IT & Institutional Hub', distance: '18 mins drive' },
      { label: 'Manav Rachna & Raghav Global Schools', distance: '7 mins drive' },
      { label: 'Fortis Hospital Noida', distance: '16 mins drive' },
    ],
    amenities: [
      'Olympic-Length Swimming Pool',
      'Multi-Sport Outdoor Turf & Cricket Pitch',
      'Clubhouse with Co-Working Library',
      'Jogging Track Around Podium',
      'Rainwater Harvesting & Solar Common Lighting',
      '24/7 Intercom & Visitor Verification App',
    ],
    specifications: [
      { label: 'Super Built-Up Area', value: '2,160 sq.ft' },
      { label: 'RERA Carpet Area', value: '1,585 sq.ft' },
      { label: 'Living/Dining', value: 'Vitrified Large-Format Porcelain Slabs' },
      { label: 'Master Bedroom', value: 'Laminated Wooden Flooring + Walk-In Closet' },
      { label: 'Kitchen', value: 'Granite Counter + Chimney & Hob Provision' },
      { label: 'Possession', value: 'Immediate · OC & Registry Open' },
    ],
    faqs: [
      {
        question: 'Is Sector 79 good for end-use families buying their first luxury 3 BHK in Noida?',
        answer:
          'Yes. Sector 79 balances modern low-density towers with established daily retail, metro connectivity, and significantly lower ticket sizes than Sector 44 or Sector 128.',
      },
    ],
  },
  {
    slug: 'sector-137-expressway-3bhk-apartment',
    title: 'Advant View 3 BHK Residence',
    developer: 'Expressway IT Corridor Collection',
    type: 'Apartment',
    configuration: '3 BHK Apartment',
    bedrooms: 3,
    bathrooms: 3,
    sector: 'Sector 137, Noida',
    sectorSlug: 'noida-expressway',
    microMarket: 'Noida Expressway Mid-Corridor',
    priceDisplay: '₹1.68 Cr',
    priceCrores: 1.68,
    pricePerSqFt: '₹9,600 / sq.ft',
    areaSqFt: 1750,
    carpetSqFt: 1290,
    possession: 'Ready to Move',
    reraId: 'UPRERAPRJ12640',
    facing: 'South-East · Central Park View',
    floorInfo: '9th Floor · Tower C',
    parking: '1 Covered Bay + Open Guest Bay',
    image: noidaCorridorImg,
    publicImagePath: '/images/noida-corridor.jpg',
    imageAlt: 'Green residential boulevard and modern apartment towers in Sector 137 Noida Expressway',
    summary:
      'Walk-to-work 3 BHK apartment in Sector 137 right next to Advant Navis, KPMG, and Sector 137 Metro — engineered for high rental yield and capital growth.',
    seoTitle: '3 BHK Apartment in Sector 137 Noida Expressway | ₹1.68 Cr',
    seoDescription:
      'Ready-to-move 1,750 sq.ft 3 BHK flat in Sector 137 Noida walking distance from Sector 137 Metro and Advant IT Park. Book verified tour.',
    highlights: [
      'Walking distance to Sector 137 Aqua Line Metro and Advant Navis Business Park',
      'Strong tenant base from TCS, Infosys, KPMG, and Sector 142 corporate campuses',
      '4.1% gross annual rental yield with consistent 12%+ YoY resale demand',
      'Direct access to Felix Hospital, Shiv Nadar School & Expressway service road',
    ],
    connectivity: [
      { label: 'Sector 137 Aqua Line Metro', distance: '4 mins walk' },
      { label: 'Advant Navis & Oxygen SEZ', distance: '5 mins drive' },
      { label: 'Felix Hospital Sector 137', distance: '3 mins drive' },
      { label: 'Noida-Greater Noida Expressway', distance: '2 mins drive' },
      { label: 'Pari Chowk, Greater Noida', distance: '16 mins drive' },
    ],
    amenities: [
      'Central Landscaped Park (5 Acres)',
      'Residents Fitness Studio & Pool',
      'Daily Needs Retail Arcade at Gate',
      'Dedicated Kids Cycling Loop',
      'High-Speed Lifts with Power Backup',
      'Gated Perimeter with 24x7 Guards',
    ],
    specifications: [
      { label: 'Super Built-Up Area', value: '1,750 sq.ft' },
      { label: 'RERA Carpet Area', value: '1,290 sq.ft' },
      { label: 'Balconies', value: '3 Connected Utility & Sit-Out Balconies' },
      { label: 'Flooring', value: 'Matte Vitrified Tiles & Anti-Skid Ceramic' },
      { label: 'Loan Eligibility', value: 'Approved by SBI, HDFC, ICICI & Axis Bank' },
      { label: 'Monthly Rental Potential', value: '₹48,000 – ₹56,000 / month' },
    ],
    faqs: [
      {
        question: 'Is Sector 137 better for investment or self-use?',
        answer:
          'Sector 137 performs strongly for both: IT professionals enjoy walk-to-office convenience, while investors benefit from immediate corporate rental cash flow and high resale liquidity.',
      },
    ],
  },
];

export function getPropertyBySlug(slug: string): PropertyListing | undefined {
  return PROPERTIES.find((p) => p.slug === slug);
}

export function getPropertiesByType(type: PropertyCategory): PropertyListing[] {
  return PROPERTIES.filter((p) => p.type === type);
}

export function getDuplexInventory(): PropertyListing[] {
  return PROPERTIES.filter((p) => p.type === 'Duplex' || p.type === 'Penthouse');
}

export function getApartmentInventory(): PropertyListing[] {
  return PROPERTIES.filter((p) => p.type === 'Apartment');
}
