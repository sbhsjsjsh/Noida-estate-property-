import type { LowCompetitionIntent, NoidaMicroMarket } from './seo-pages';

export interface IndependentTableData {
  title: string;
  subtitle: string;
  headers: string[];
  rows: string[][];
}

export interface IndependentProsCons {
  pros: string[];
  watchOuts: string[];
}

export interface NearbySectorBenchmark {
  slugPart: string;
  name: string;
  corridor: string;
  avgRateSqFt: string;
  appreciation3Yr: string;
  rentalYield: string;
  nearestMetro: string;
  comparePath: string;
}

export interface IndependentPageKit {
  calculatorDefaults: {
    defaultPriceLakhs: number;
    minPriceLakhs: number;
    maxPriceLakhs: number;
    defaultYieldPct: number;
    defaultTab: 'emi' | 'gst' | 'rental';
    unitLabel: string;
  };
  decisionTable: IndependentTableData;
  prosAndCons: IndependentProsCons;
  actionSteps: { title: string; detail: string }[];
  nearbyBenchmarks: NearbySectorBenchmark[];
}

function parseCroreMidpoint(rangeStr: string): number {
  const matches = rangeStr.match(/\d+(\.\d+)?/g);
  if (!matches || matches.length === 0) return 2.5;
  const nums = matches.map(Number).filter((n) => !Number.isNaN(n));
  if (nums.length === 1) return nums[0];
  return (nums[0] + nums[1]) / 2;
}

function parsePercentMidpoint(rangeStr: string): number {
  const matches = rangeStr.match(/\d+(\.\d+)?/g);
  if (!matches || matches.length === 0) return 4.0;
  const nums = matches.map(Number).filter((n) => !Number.isNaN(n));
  if (nums.length === 1) return nums[0];
  return Number(((nums[0] + nums[1]) / 2).toFixed(2));
}

function parseRateMidpoint(rateStr: string): number {
  const cleaned = rateStr.replace(/,/g, '');
  const matches = cleaned.match(/\d+/g);
  if (!matches || matches.length === 0) return 11000;
  const nums = matches.map(Number);
  if (nums.length === 1) return nums[0];
  return Math.round((nums[0] + nums[1]) / 2);
}

function formatLakhsOrCr(lakhs: number): string {
  if (lakhs >= 100) {
    return `₹${(lakhs / 100).toFixed(2)} Cr`;
  }
  return `₹${Math.round(lakhs)} Lakh`;
}

function formatMonthlyRupees(amount: number): string {
  return `₹${Math.round(amount).toLocaleString('en-IN')}`;
}

function computeMonthlyEmi(loanAmountRupees: number, annualRatePct = 8.5, years = 20): number {
  const r = annualRatePct / 12 / 100;
  const n = years * 12;
  const factor = Math.pow(1 + r, n);
  return (loanAmountRupees * r * factor) / (factor - 1);
}

function estimateCamPerSqFt(rateMid: number): number {
  if (rateMid >= 14500) return 6.2;
  if (rateMid >= 12000) return 5.0;
  if (rateMid >= 10000) return 4.2;
  return 3.5;
}

function pickDefaultTab(intent: LowCompetitionIntent): 'emi' | 'gst' | 'rental' {
  if (
    [
      'high-rental-yield',
      'nri-investment',
      'corporate-lease-tenant-demand',
      'capital-appreciation-5-year-forecast',
    ].includes(intent.id)
  ) {
    return 'rental';
  }
  if (['oc-received-zero-gst-flats', 'ready-3bhk-flats', 'resale-luxury-flats'].includes(intent.id)) {
    return 'gst';
  }
  return 'emi';
}

function buildDecisionTable(
  market: NoidaMicroMarket,
  intent: LowCompetitionIntent
): IndependentTableData {
  const p3 = parseCroreMidpoint(market.apt3BhkRange) * 100; // in Lakhs
  const p4 = parseCroreMidpoint(market.apt4BhkRange) * 100;
  const pDup = parseCroreMidpoint(market.duplexRange) * 100;
  const pPent = parseCroreMidpoint(market.penthouseRange) * 100;
  const yieldPct = parsePercentMidpoint(market.rentalYield);
  const rateMid = parseRateMidpoint(market.avgRateSqFt);
  const camRate = estimateCamPerSqFt(rateMid);
  const p2Est = Math.max(48, Math.round(p3 * 0.68)); // Estimated 2 BHK midpoint in Lakhs

  // 0A. 2 BHK vs 3 BHK Buying Guide Table
  if (['2bhk-vs-3bhk-buying-guide', 'find-2bhk-flats', 'find-3bhk-flats'].includes(intent.id)) {
    const emi2 = computeMonthlyEmi(p2Est * 0.8 * 100000);
    const emi3 = computeMonthlyEmi(p3 * 0.8 * 100000);
    const rent2 = (p2Est * 100000 * ((yieldPct + 0.25) / 100)) / 12;
    const rent3 = (p3 * 100000 * (yieldPct / 100)) / 12;
    return {
      title: `2 BHK vs 3 BHK Buying Comparison in ${market.name} (2026)`,
      subtitle: `Compare realistic entry prices, 20-year EMIs @ 8.5%, monthly rent potential, and family fit across ${market.corridor}.`,
      headers: ['Comparison Factor', `2 BHK in ${market.shortName}`, `3 BHK in ${market.shortName}`],
      rows: [
        ['Indicative 2026 Price', `~${formatLakhsOrCr(p2Est)} (resale / compact)`, `${market.apt3BhkRange}`],
        ['Typical Super Area', '950 – 1,280 sq.ft', '1,450 – 2,050 sq.ft'],
        ['20% Down + 8% Registry', `~${formatLakhsOrCr(p2Est * 0.28)} total cash`, `~${formatLakhsOrCr(p3 * 0.28)} total cash`],
        ['Est. Monthly EMI (80% Loan)', `${formatMonthlyRupees(emi2)}/mo`, `${formatMonthlyRupees(emi3)}/mo`],
        ['Est. Monthly Rent Realization', `${formatMonthlyRupees(rent2)}/mo`, `${formatMonthlyRupees(rent3)}/mo`],
        ['Best Suited For', 'First-time buyers, couples & yield investors', 'Growing families (7+ yr stay) & WFH households'],
      ],
    };
  }

  // 0B. Ready-to-Move vs Under-Construction Table
  if (intent.id === 'ready-vs-under-construction') {
    const gst5 = p3 * 0.05;
    const rent3Yr = ((p3 * 100000 * (yieldPct / 100)) / 12) * 36 / 100000;
    return {
      title: `Ready-to-Move vs Under-Construction in ${market.name}`,
      subtitle: `True total-cost and risk comparison modeled on ${market.shortName}’s ${market.apt3BhkRange} 3 BHK band.`,
      headers: ['Evaluation Criteria', 'Ready-to-Move (OC Received)', 'Under-Construction (UP-RERA Launch)'],
      rows: [
        ['GST Burden', '0% GST (Zero Tax)', `5% GST (~${formatLakhsOrCr(gst5)} extra)`],
        ['3-Year Rent Opportunity Cost', '₹0 (Move in or lease immediately)', `~${formatLakhsOrCr(rent3Yr)} external rent paid`],
        ['Payment Structure', 'Full closure within 30–60 days', 'Staggered CLP (10%–20% upfront)'],
        ['Inspection & RWA Clarity', 'Inspect actual sunlight, lifts & RWA bills', 'Rely on RERA layout & builder track record'],
        ['Best Fit in ' + market.shortName, 'End-use families & immediate rental income', 'Long-term investors with 4–5 yr horizon'],
      ],
    };
  }

  // 0D. Registry-Open Resale Flats Verification Table
  if (intent.id === 'registry-open-resale-flats-checklist') {
    const stamp8 = p3 * 0.08;
    return {
      title: `Registry-Open Resale Verification Checklist for ${market.name}`,
      subtitle: `Key title, Noida Authority, and loan checks before paying token money in ${market.shortName}.`,
      headers: ['Verification Stage', 'What to Confirm', 'Impact on Your Purchase'],
      rows: [
        ['Tripartite Sub-Lease Deed', 'Seller’s registered conveyance deed or active sub-registrar slot', 'Enables full 80% SBI/HDFC resale home loan'],
        ['Noida Authority Zero-Dues', 'Confirm builder land-dues clearance for the exact tower', 'Prevents indefinite delay in ownership mutation'],
        ['Occupancy Certificate (OC)', 'Tower-specific OC issued by Noida Authority / GNIDA', 'Confirms 0% GST and legal habitability'],
        ['RWA No-Dues & Transfer Fee', 'Check pending CAM/electricity arrears & per sq.ft transfer fee', 'Avoids surprise ₹1.5L–₹4L hidden closing bills'],
        ['Statutory Stamp + Reg. (8%)', `~${formatLakhsOrCr(stamp8)} on median ${market.shortName} 3 BHK`, 'Paid via e-Stamp at Gautam Buddh Nagar sub-registrar'],
      ],
    };
  }

  // 0E. All-Inclusive Flat Cost Breakdown Table
  if (intent.id === 'first-time-homebuyer-flat-cost-breakdown') {
    const base3 = p3;
    const stamp7 = base3 * 0.07;
    const reg1 = base3 * 0.01;
    const extras = Math.max(4.5, Number((base3 * 0.03).toFixed(1)));
    const totalReady = base3 + stamp7 + reg1 + extras;
    const gst5 = base3 * 0.05;
    return {
      title: `All-Inclusive Flat Cost Breakdown in ${market.name} (2026 Estimate)`,
      subtitle: `Illustrative closing sheet modeled on ${market.shortName}’s median 3 BHK (${formatLakhsOrCr(base3)}) across ${market.corridor}.`,
      headers: ['Cost Component', 'Ready Resale (OC Received)', 'Under-Construction (UP-RERA)'],
      rows: [
        ['Agreement / Base Flat Value', formatLakhsOrCr(base3), formatLakhsOrCr(base3)],
        ['GST (5% Non-OC / 0% OC)', '₹0 (Zero GST)', `~${formatLakhsOrCr(gst5)} (5% GST)`],
        ['UP Stamp Duty (7%)', `~${formatLakhsOrCr(stamp7)}`, `~${formatLakhsOrCr(stamp7)}`],
        ['Registration Fee (1%)', `~${formatLakhsOrCr(reg1)}`, `~${formatLakhsOrCr(reg1)}`],
        ['Parking, Club, IFMS / Transfer', `~${formatLakhsOrCr(extras)}`, `~${formatLakhsOrCr(extras + 2.5)}`],
        ['Est. True All-Inclusive Total', `~${formatLakhsOrCr(totalReady)}`, `~${formatLakhsOrCr(totalReady + gst5 + 2.5)}`],
      ],
    };
  }

  // 0C. Budget-Tiered Property Options & Consultation Table
  if (
    [
      'looking-for-flats',
      'affordable-flats',
      'flats-under-1-crore',
      'property-consultation',
      'best-property-options',
      'buy-property-requirement-guide',
    ].includes(intent.id)
  ) {
    return {
      title: `${market.name} Property Options by Buyer Budget (2026 Consultation Matrix)`,
      subtitle: `Share your budget ceiling on Noida Estate to get matched via vetted builders, dealers, and channel partners.`,
      headers: ['Buyer Budget Band', `What It Unlocks Around ${market.shortName}`, 'Advisory Recommendation'],
      rows: [
        [
          '₹50 Lakh – ₹1.0 Cr',
          p2Est <= 105
            ? `Compact 2 BHK resale flats inside ${market.shortName} or adjoining value pockets`
            : `2 BHK options in nearby value pockets (Noida Extension / Sec 73 / Sec 121)`,
          'Keep 8% cash aside for UP stamp duty & registration',
        ],
        [
          '₹1.0 Cr – ₹2.2 Cr',
          `Spacious 2 BHK + Study or ready 3 BHK apartments (${market.apt3BhkRange})`,
          'Prioritize OC-received towers near ' + market.nearestMetro,
        ],
        [
          '₹2.2 Cr – ₹4.2 Cr',
          `Large 3 BHK + Servant or 4 BHK family apartments (${market.apt4BhkRange})`,
          'Audit carpet-to-super ratio & covered parking bays',
        ],
        [
          '₹4.2 Cr+',
          `Double-height 4/5 BHK duplexes & penthouses (${market.duplexRange})`,
          'Check RERA carpet area excluding double-height void',
        ],
      ],
    };
  }

  // 1. Financing, EMI, Stamp Duty, Circle Rate, Leasehold, Under 2 Cr
  if (
    [
      'home-loan-emi-down-payment',
      'circle-rate-stamp-duty',
      'noida-authority-leasehold-transfer',
      '2bhk-3bhk-under-2cr',
    ].includes(intent.id)
  ) {
    const configs = [
      { label: '3 BHK Apartment', lakhs: p3 },
      { label: '4 BHK Apartment', lakhs: p4 },
      { label: '4 BHK Duplex', lakhs: pDup },
      { label: 'Duplex Penthouse', lakhs: pPent },
    ];
    return {
      title: `${market.shortName} Cash-Flow & Financing Matrix (2026 Estimates)`,
      subtitle: `Calculated using ${market.name} median prices, 20% down payment, 8.5% 20-year home loan, and 8% UP registry costs.`,
      headers: ['Configuration', 'Median Price', '20% Down Payment', 'Est. EMI (20 Yr)', '8% Stamp + Reg.'],
      rows: configs.map((c) => {
        const down = c.lakhs * 0.2;
        const loanRupees = c.lakhs * 0.8 * 100000;
        const emi = computeMonthlyEmi(loanRupees);
        const registry = c.lakhs * 0.08;
        return [
          c.label,
          formatLakhsOrCr(c.lakhs),
          formatLakhsOrCr(down),
          `${formatMonthlyRupees(emi)}/mo`,
          formatLakhsOrCr(registry),
        ];
      }),
    };
  }

  // 2. Zero-GST, Ready-to-Move, Resale Savings
  if (['oc-received-zero-gst-flats', 'ready-3bhk-flats', 'resale-luxury-flats'].includes(intent.id)) {
    const configs = [
      { label: '3 BHK Ready Flat', lakhs: p3 },
      { label: '4 BHK Ready Flat', lakhs: p4 },
      { label: '4 BHK Ready Duplex', lakhs: pDup },
    ];
    return {
      title: `Zero-GST Tax Savings & Immediate Rent Advantage in ${market.shortName}`,
      subtitle: `Compares OC-received ready possession in ${market.name} against under-construction 5% GST bookings.`,
      headers: ['Ready Format', 'Indicative Value', '5% GST Saved', 'Est. Instant Rent/Mo', '12-Mo Rent Saved'],
      rows: configs.map((c) => {
        const gstSaved = c.lakhs * 0.05;
        const monthlyRent = (c.lakhs * 100000 * (yieldPct / 100)) / 12;
        return [
          c.label,
          formatLakhsOrCr(c.lakhs),
          formatLakhsOrCr(gstSaved),
          `${formatMonthlyRupees(monthlyRent)}/mo`,
          formatLakhsOrCr((monthlyRent * 12) / 100000),
        ];
      }),
    };
  }

  // 3. Rental Yield, Corporate Lease, NRI, Appreciation
  if (
    [
      'high-rental-yield',
      'corporate-lease-tenant-demand',
      'nri-investment',
      'capital-appreciation-5-year-forecast',
      'property-rates-price-trend',
    ].includes(intent.id)
  ) {
    const configs = [
      { label: '3 BHK (Semi-Furnished)', lakhs: p3, yAdj: yieldPct + 0.15 },
      { label: '4 BHK (Family Tower)', lakhs: p4, yAdj: yieldPct },
      { label: '4 BHK Duplex', lakhs: pDup, yAdj: Math.max(3.1, yieldPct - 0.25) },
    ];
    return {
      title: `${market.name} 2026 Rental Realization & 5-Year Value Projection`,
      subtitle: `Grounded in ${market.shortName}’s ${market.rentalYield} gross yield band and conservative 8% annualized compounding.`,
      headers: ['Unit Type', '2026 Entry Value', 'Est. Monthly Rent', 'Annual Gross Rent', 'Est. 5-Yr Value'],
      rows: configs.map((c) => {
        const annualRent = c.lakhs * 100000 * (c.yAdj / 100);
        const monthlyRent = annualRent / 12;
        const projected5Yr = c.lakhs * Math.pow(1.08, 5);
        return [
          c.label,
          formatLakhsOrCr(c.lakhs),
          `${formatMonthlyRupees(monthlyRent)}/mo`,
          formatLakhsOrCr(annualRent / 100000),
          formatLakhsOrCr(projected5Yr),
        ];
      }),
    };
  }

  // 4. Maintenance Charges & RWA
  if (intent.id === 'maintenance-charges-rwa') {
    const sizes = [
      { label: '3 BHK (~1,750 sq.ft)', sqft: 1750 },
      { label: '4 BHK (~2,600 sq.ft)', sqft: 2600 },
      { label: '4 BHK Duplex (~3,900 sq.ft)', sqft: 3900 },
    ];
    return {
      title: `Estimated Monthly Society Upkeep in ${market.name} (2026)`,
      subtitle: `Indicative CAM modeled at ~₹${camRate.toFixed(1)}/sq.ft (excluding 18% GST above threshold) plus typical DG backup usage.`,
      headers: ['Home Size', 'Est. Monthly CAM', 'Indicative DG Backup', 'Annual Upkeep Outflow'],
      rows: sizes.map((s) => {
        const monthlyCam = s.sqft * camRate;
        const dgEst = s.sqft > 3000 ? 4500 : s.sqft > 2200 ? 3200 : 2200;
        const annualTotal = (monthlyCam + dgEst) * 12;
        return [
          s.label,
          `${formatMonthlyRupees(monthlyCam)}/mo`,
          `~${formatMonthlyRupees(dgEst)}/mo`,
          `${formatMonthlyRupees(annualTotal)}/yr`,
        ];
      }),
    };
  }

  // 5. Society vs Builder Floor / Independent Duplex
  if (['society-vs-builder-floor', 'builder-floor-duplex'].includes(intent.id)) {
    return {
      title: `High-Rise Society vs Builder Floor in ${market.name}`,
      subtitle: `Objective side-by-side comparison for ${market.shortName} buyers deciding between gated towers and low-rise floors.`,
      headers: ['Decision Factor', `Gated Society (${market.shortName})`, `Builder Floor / Plot (${market.shortName})`],
      rows: [
        ['Typical 2026 Price Band', `${market.apt3BhkRange} – ${market.apt4BhkRange}`, `${market.duplexRange}`],
        ['Security & Power Backup', '3-tier boom barrier, CCTV, 100% DG backup', 'Gate guard + personal inverter/DG setup'],
        ['Monthly Maintenance (CAM)', `~₹${camRate.toFixed(1)}/sq.ft (${formatMonthlyRupees(2400 * camRate)}/mo avg)`, 'Lower shared lift/cleaning split (~₹3k–₹6k/mo)'],
        ['Bank Financing & Registry', 'Straightforward APF sub-lease registry (OC towers)', 'Verify Noida Authority plot FAR & co-ownership rules'],
        ['Resale & Rental Liquidity', `High (${market.rentalYield} corporate tenant pool)`, 'Niche end-user demand; longer selling cycle'],
      ],
    };
  }

  // 6. Duplex & Penthouse Technical / Interior / Terrace Specs
  if (
    [
      '4bhk-duplex',
      '5bhk-sky-duplex',
      'duplex-penthouse',
      'duplex-with-private-garden',
      'penthouse-terrace-sky-deck',
      'duplex-interior-carpet-area',
      'sky-villa-and-duplex-villa',
    ].includes(intent.id)
  ) {
    const interiorLow = Math.round((3800 * 2400) / 100000);
    const interiorHigh = Math.round((4600 * 3400) / 100000);
    return {
      title: `${market.shortName} Luxury Duplex & Sky-Villa Specification Benchmark`,
      subtitle: `Key architectural, carpet-loading, and fit-out numbers to check before booking in ${market.name}.`,
      headers: ['Specification Parameter', `${market.shortName} Benchmark`, 'Buyer Verification Tip'],
      rows: [
        ['Duplex / Penthouse Price Band', `${market.duplexRange} / ${market.penthouseRange}`, 'Request all-inclusive sheet (PLC + Club + 8% Registry)'],
        ['Target Carpet Efficiency', '62% – 68% of super area', 'Confirm double-height air void is excluded from carpet billing'],
        ['Ceiling & Glazing Spec', '10.5–11.5 ft (20–22 ft living void)', 'Insist on Low-E double-glazed glass for summer cooling'],
        ['Covered Parking Allocation', '2 to 3 independent basement bays', 'Ensure EV charger point & bay IDs appear in allotment letter'],
        ['Turnkey Interior Budget', `₹${interiorLow} Lakh – ₹${interiorHigh} Lakh`, 'Factor VRV ducting, acoustic drapes & staircase fabrication'],
      ],
    };
  }

  // 7. Legal, RERA, Registry & Red Flags Audit Matrix
  if (
    [
      'rera-approved-flats',
      'registry-status-authority-dues',
      'property-buying-checklist-red-flags',
      'new-launch-luxury-projects',
    ].includes(intent.id)
  ) {
    return {
      title: `${market.name} Pre-Booking Legal & Physical Verification Matrix`,
      subtitle: `Run every checkpoint below before transferring token money in ${market.corridor}.`,
      headers: ['Audit Checkpoint', `What to Inspect in ${market.shortName}`, 'Risk Prevented'],
      rows: [
        ['UP-RERA & Sanctioned Plan', 'Match 13-char RERA ID & floor count on up-rera.in', 'Prevents unauthorized floor or delayed handover'],
        ['Occupancy Certificate (OC)', 'Verify Noida Authority OC letter (not fit-out letter)', 'Unlocks 0% GST and legal possession'],
        ['Authority Dues & Registry', 'Confirm zero-dues clearance & active sub-lease deeds', 'Prevents stalled registry and loan rejection'],
        ['Market Rate Benchmarking', `Cross-check quote against ${market.avgRateSqFt}/sq.ft`, 'Avoids paying 10–15% inflated broker spreads'],
        ['Physical Tower Audit', 'Inspect basement seepage, lift ratio & RWA accounts', 'Avoids sudden post-move-in repair levies'],
      ],
    };
  }

  // 8. Livability, Schools, Hospitals, Senior, Pet, Vastu, Corner, Servant Room, IT, Metro, Family
  return {
    title: `${market.name} Livability & Configuration Snapshot (2026)`,
    subtitle: `Practical daily-living metrics for ${intent.label.toLowerCase()} buyers comparing ${market.shortName} across ${market.corridor}.`,
    headers: ['Livability Parameter', `${market.shortName} On-Ground Metric`, 'Why It Matters Daily'],
    rows: [
      ['3 BHK / 4 BHK Price Band', `${market.apt3BhkRange} · ${market.apt4BhkRange}`, `Tracks ${market.avgRateSqFt}/sq.ft market benchmark`],
      ['Metro & Road Transit', `${market.nearestMetro} · ${market.dndDriveTime}`, 'Predictable weekday office and school runs'],
      ['Primary Local Anchors', `${market.landmarks[0]} & ${market.landmarks[1]}`, 'Immediate retail, parks, and social infrastructure'],
      ['Est. Monthly CAM Band', `~₹${camRate.toFixed(1)}/sq.ft (${formatMonthlyRupees(2100 * camRate)}/mo for 3 BHK)`, 'Transparent post-move-in household budgeting'],
      ['Rental Safety Net', `${market.rentalYield} gross yield (${market.appreciation3Yr} 3-yr growth)`, 'Strong liquidity if you upgrade or relocate later'],
    ],
  };
}

function buildProsAndCons(
  market: NoidaMicroMarket,
  intent: LowCompetitionIntent
): IndependentProsCons {
  const rateMid = parseRateMidpoint(market.avgRateSqFt);
  const isPremium = rateMid >= 12500;
  const isExpressway = market.corridor.toLowerCase().includes('expressway');

  const pros: string[] = [
    `Proven local demand: ${market.appreciation3Yr} 3-year capital appreciation supported by ${market.rentalYield} rental yields.`,
    `Practical connectivity: ${market.nearestMetro} paired with ${market.dndDriveTime} toward South Delhi.`,
    `Established social anchors right around ${market.landmarks[0]} and ${market.landmarks[1]}.`,
  ];

  const watchOuts: string[] = [
    isPremium
      ? `Higher entry ticket (${market.apt4BhkRange} for 4 BHK) means stamp duty (7%) and monthly CAM require tighter upfront budgeting.`
      : `Resale quality varies sharply between well-managed RWA societies and older blocks—inspect lift upkeep and basement seepage in person.`,
    isExpressway
      ? `Expressway service-lane bottlenecks peak between 8:45–10:15 AM and 6:00–7:45 PM; test your exact office route during rush hour.`
      : `Verify individual tower Occupancy Certificate (OC) and Noida Authority sub-lease registry status before releasing earnest deposits.`,
    intent.category === 'Duplex' || intent.category === 'Penthouse'
      ? `Double-check RERA carpet area vs. super-area loading on double-height voids and ensure private terrace/garden exclusivity is documented in writing.`
      : `Confirm one-time lease rent payment history, RWA No-Dues Certificate, and covered car-park bay numbers before final sale deed registration.`,
  ];

  return { pros, watchOuts };
}

function buildActionSteps(
  market: NoidaMicroMarket,
  intent: LowCompetitionIntent
): { title: string; detail: string }[] {
  return [
    {
      title: `Shortlist 3 Societies Around ${market.landmarks[0]}`,
      detail: `Focus on towers matching your ${intent.label.toLowerCase()} criteria in the ${intent.priceMetric(market)} band rather than touring 10 unrelated projects.`,
    },
    {
      title: `Audit All-Inclusive Cost & UP-RERA Papers`,
      detail: `Compare net carpet area, PLC, club charges, GST (0% if OC-received), and 8% Gautam Buddh Nagar registry costs side-by-side.`,
    },
    {
      title: `Run a Peak-Hour Commute & Society Check`,
      detail: `Test travel toward ${market.nearestMetro} and speak briefly with the local RWA estate desk regarding CAM rates, power backup tariffs, and registry speed.`,
    },
    {
      title: `Lock Bank APF Pre-Sanction Before Token`,
      detail: `Confirm SBI/HDFC/ICICI valuation approval on the exact tower and verify zero Noida Authority dues prior to paying earnest money.`,
    },
  ];
}

function buildNearbyBenchmarks(
  market: NoidaMicroMarket,
  intent: LowCompetitionIntent,
  allMarkets: NoidaMicroMarket[]
): NearbySectorBenchmark[] {
  const currentRate = parseRateMidpoint(market.avgRateSqFt);
  const candidates = allMarkets
    .filter((m) => m.slugPart !== market.slugPart)
    .map((m) => {
      const rateDiff = Math.abs(parseRateMidpoint(m.avgRateSqFt) - currentRate);
      const sameCorridorBonus =
        m.corridor.split(' ')[0] === market.corridor.split(' ')[0] ? -1800 : 0;
      return { m, score: rateDiff + sameCorridorBonus };
    })
    .sort((a, b) => a.score - b.score)
    .slice(0, 3);

  return candidates.map(({ m }) => ({
    slugPart: m.slugPart,
    name: m.name,
    corridor: m.corridor,
    avgRateSqFt: m.avgRateSqFt,
    appreciation3Yr: m.appreciation3Yr,
    rentalYield: m.rentalYield,
    nearestMetro: m.nearestMetro,
    comparePath: `/noida/${intent.slugPrefix}-${m.slugPart}`,
  }));
}

export function buildIndependentPageKit(
  market: NoidaMicroMarket,
  intent: LowCompetitionIntent,
  allMarkets: NoidaMicroMarket[]
): IndependentPageKit {
  const isDuplex = intent.category === 'Duplex';
  const isPenthouse = intent.category === 'Penthouse';
  const baseRange = isPenthouse
    ? market.penthouseRange
    : isDuplex
      ? market.duplexRange
      : intent.id.includes('4bhk') || intent.id.includes('servant') || intent.id.includes('corner')
        ? market.apt4BhkRange
        : market.apt3BhkRange;

  const defaultPriceLakhs = Math.round(parseCroreMidpoint(baseRange) * 100);
  const minPriceLakhs = Math.max(85, Math.round(defaultPriceLakhs * 0.55));
  const maxPriceLakhs = Math.min(1800, Math.round(defaultPriceLakhs * 1.8));
  const defaultYieldPct = parsePercentMidpoint(market.rentalYield);

  return {
    calculatorDefaults: {
      defaultPriceLakhs,
      minPriceLakhs,
      maxPriceLakhs,
      defaultYieldPct,
      defaultTab: pickDefaultTab(intent),
      unitLabel: isPenthouse
        ? 'Duplex Penthouse'
        : isDuplex
          ? 'Luxury Duplex'
          : intent.label,
    },
    decisionTable: buildDecisionTable(market, intent),
    prosAndCons: buildProsAndCons(market, intent),
    actionSteps: buildActionSteps(market, intent),
    nearbyBenchmarks: buildNearbyBenchmarks(market, intent, allMarkets),
  };
}
