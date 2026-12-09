'use client';

import { useState } from 'react';
import { Calculator, Percent, TrendingUp } from 'lucide-react';
import { fraunces, ibmPlexMono } from '@/lib/fonts';
import { formatIndianNumber } from '@/lib/utils';

interface SeoUtilityCalculatorProps {
  marketName: string;
  unitLabel: string;
  defaultPriceLakhs: number;
  minPriceLakhs: number;
  maxPriceLakhs: number;
  defaultYieldPct: number;
  defaultTab: 'emi' | 'gst' | 'rental';
}

function formatInrCompact(lakhs: number): string {
  if (lakhs >= 100) {
    return `₹${(lakhs / 100).toFixed(2)} Cr`;
  }
  return `₹${formatIndianNumber(lakhs)} Lakh`;
}

function formatInrFull(rupees: number): string {
  return `₹${formatIndianNumber(rupees)}`;
}

export default function SeoUtilityCalculator({
  marketName,
  unitLabel,
  defaultPriceLakhs,
  minPriceLakhs,
  maxPriceLakhs,
  defaultYieldPct,
  defaultTab,
}: SeoUtilityCalculatorProps) {
  const [activeTab, setActiveTab] = useState<'emi' | 'gst' | 'rental'>(defaultTab);
  const [priceLakhs, setPriceLakhs] = useState(defaultPriceLakhs);
  const [downPaymentPct, setDownPaymentPct] = useState(20);
  const [tenureYears, setTenureYears] = useState(20);
  const [interestRate, setInterestRate] = useState(8.5);
  const [femaleCoOwner, setFemaleCoOwner] = useState(true);
  const [yieldPct, setYieldPct] = useState(defaultYieldPct);

  const priceRupees = priceLakhs * 100000;
  const downPaymentRupees = priceRupees * (downPaymentPct / 100);
  const loanRupees = Math.max(0, priceRupees - downPaymentRupees);

  const monthlyRate = interestRate / 12 / 100;
  const months = tenureYears * 12;
  const emiFactor = Math.pow(1 + monthlyRate, months);
  const monthlyEmi =
    loanRupees > 0 ? (loanRupees * monthlyRate * emiFactor) / (emiFactor - 1) : 0;

  // Gautam Buddh Nagar (Noida) statutory closing charges: 7% stamp duty (₹10k rebate for female co-owner) + 1% registration
  const stampDutyRupees = Math.max(0, priceRupees * 0.07 - (femaleCoOwner ? 10000 : 0));
  const registrationRupees = priceRupees * 0.01;
  const totalCashNeeded = downPaymentRupees + stampDutyRupees + registrationRupees;

  // Zero-GST savings vs under-construction (5% GST + 24 months rent saved)
  const gstSavedRupees = priceRupees * 0.05;
  const estMonthlyRent = (priceRupees * (yieldPct / 100)) / 12;
  const twoYearRentSaved = estMonthlyRent * 24;

  // Rental ROI & 5-year appreciation estimate
  const annualGrossRent = priceRupees * (yieldPct / 100);
  const estAnnualCam = priceRupees * 0.0045;
  const annualNetRent = Math.max(0, annualGrossRent - estAnnualCam);
  const projected5YrLakhs = priceLakhs * Math.pow(1.08, 5);

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
      <div className="flex flex-col justify-between gap-4 border-b border-slate-100 pb-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-medium text-[#0F4C3A]">
            Interactive {marketName} Ownership Planner
          </p>
          <h2 className={`${fraunces.className} mt-1 text-xl font-semibold text-slate-950 sm:text-2xl`}>
            Estimate Your {unitLabel} Budget in {marketName}
          </h2>
        </div>

        <div
          role="tablist"
          aria-label="Choose Noida property calculator mode"
          className="inline-flex w-full overflow-x-auto rounded-lg bg-slate-100 p-1 sm:w-auto"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'emi'}
            onClick={() => setActiveTab('emi')}
            className={`inline-flex min-h-10 shrink-0 items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
              activeTab === 'emi'
                ? 'bg-white text-slate-950 shadow-sm'
                : 'text-slate-600 hover:text-slate-950'
            }`}
          >
            <Calculator className="h-3.5 w-3.5" />
            <span>EMI &amp; Registry</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'gst'}
            onClick={() => setActiveTab('gst')}
            className={`inline-flex min-h-10 shrink-0 items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
              activeTab === 'gst'
                ? 'bg-white text-slate-950 shadow-sm'
                : 'text-slate-600 hover:text-slate-950'
            }`}
          >
            <Percent className="h-3.5 w-3.5" />
            <span>Zero-GST Savings</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'rental'}
            onClick={() => setActiveTab('rental')}
            className={`inline-flex min-h-10 shrink-0 items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
              activeTab === 'rental'
                ? 'bg-white text-slate-950 shadow-sm'
                : 'text-slate-600 hover:text-slate-950'
            }`}
          >
            <TrendingUp className="h-3.5 w-3.5" />
            <span>Rent &amp; 5-Yr ROI</span>
          </button>
        </div>
      </div>

      {/* Shared Price Slider */}
      <div className="mt-5">
        <div className="flex items-center justify-between text-xs">
          <label htmlFor="calc-price-range" className="font-medium text-slate-700">
            Target Property Value ({marketName})
          </label>
          <span className={`${ibmPlexMono.className} text-sm font-semibold text-[#0F4C3A] tabular-nums`}>
            {formatInrCompact(priceLakhs)}
          </span>
        </div>
        <input
          id="calc-price-range"
          type="range"
          min={minPriceLakhs}
          max={maxPriceLakhs}
          step={5}
          value={priceLakhs}
          onChange={(e) => setPriceLakhs(Number(e.target.value))}
          className="mt-2 h-2 w-full cursor-pointer accent-[#0F4C3A]"
        />
        <div className={`${ibmPlexMono.className} mt-1 flex justify-between text-[11px] text-slate-400 tabular-nums`}>
          <span>{formatInrCompact(minPriceLakhs)}</span>
          <span>{formatInrCompact(maxPriceLakhs)}</span>
        </div>
      </div>

      {activeTab === 'emi' && (
        <div className="mt-5 space-y-5">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div>
              <label htmlFor="calc-down" className="block text-xs font-medium text-slate-600">
                Down Payment ({downPaymentPct}%)
              </label>
              <input
                id="calc-down"
                type="range"
                min={20}
                max={60}
                step={5}
                value={downPaymentPct}
                onChange={(e) => setDownPaymentPct(Number(e.target.value))}
                className="mt-2 h-2 w-full cursor-pointer accent-[#0F4C3A]"
              />
            </div>

            <div>
              <label htmlFor="calc-tenure" className="block text-xs font-medium text-slate-600">
                Loan Tenure ({tenureYears} Years)
              </label>
              <input
                id="calc-tenure"
                type="range"
                min={10}
                max={30}
                step={5}
                value={tenureYears}
                onChange={(e) => setTenureYears(Number(e.target.value))}
                className="mt-2 h-2 w-full cursor-pointer accent-[#0F4C3A]"
              />
            </div>

            <div>
              <label htmlFor="calc-rate" className="block text-xs font-medium text-slate-600">
                Interest Rate ({interestRate.toFixed(1)}%)
              </label>
              <input
                id="calc-rate"
                type="range"
                min={8.0}
                max={10.5}
                step={0.1}
                value={interestRate}
                onChange={(e) => setInterestRate(Number(e.target.value))}
                className="mt-2 h-2 w-full cursor-pointer accent-[#0F4C3A]"
              />
            </div>
          </div>

          <label className="inline-flex cursor-pointer items-center gap-2 text-xs text-slate-700">
            <input
              type="checkbox"
              checked={femaleCoOwner}
              onChange={(e) => setFemaleCoOwner(e.target.checked)}
              className="h-4 w-4 rounded border-slate-300 accent-[#0F4C3A]"
            />
            <span>Apply UP female co-owner stamp duty rebate (₹10,000 on initial slab)</span>
          </label>

          <dl className="grid grid-cols-2 gap-3 rounded-lg bg-[#F8F9FA] p-4 sm:grid-cols-4">
            <div>
              <dt className="text-[11px] text-slate-500">Est. Monthly EMI</dt>
              <dd className={`${ibmPlexMono.className} mt-1 text-base font-semibold text-[#0F4C3A] tabular-nums`}>
                {formatInrFull(monthlyEmi)}
              </dd>
            </div>
            <div>
              <dt className="text-[11px] text-slate-500">Loan Amount</dt>
              <dd className={`${ibmPlexMono.className} mt-1 text-base font-semibold text-slate-950 tabular-nums`}>
                {formatInrCompact(loanRupees / 100000)}
              </dd>
            </div>
            <div>
              <dt className="text-[11px] text-slate-500">7% Stamp + 1% Reg.</dt>
              <dd className={`${ibmPlexMono.className} mt-1 text-base font-semibold text-slate-950 tabular-nums`}>
                {formatInrCompact((stampDutyRupees + registrationRupees) / 100000)}
              </dd>
            </div>
            <div>
              <dt className="text-[11px] text-slate-500">Total Cash to Close</dt>
              <dd className={`${ibmPlexMono.className} mt-1 text-base font-semibold text-slate-950 tabular-nums`}>
                {formatInrCompact(totalCashNeeded / 100000)}
              </dd>
            </div>
          </dl>
        </div>
      )}

      {activeTab === 'gst' && (
        <div className="mt-5 space-y-4">
          <p className="text-xs leading-relaxed text-slate-600">
            Occupancy Certificate (OC) ready-to-move properties in {marketName} are exempt from 5%
            residential GST and let buyers stop paying external rent immediately.
          </p>
          <dl className="grid grid-cols-1 gap-3 rounded-lg bg-[#F8F9FA] p-4 sm:grid-cols-3">
            <div>
              <dt className="text-[11px] text-slate-500">5% Direct GST Saved</dt>
              <dd className={`${ibmPlexMono.className} mt-1 text-lg font-semibold text-[#0F4C3A] tabular-nums`}>
                {formatInrCompact(gstSavedRupees / 100000)}
              </dd>
            </div>
            <div>
              <dt className="text-[11px] text-slate-500">24-Mo Rent Saved / Earned</dt>
              <dd className={`${ibmPlexMono.className} mt-1 text-lg font-semibold text-slate-950 tabular-nums`}>
                {formatInrCompact(twoYearRentSaved / 100000)}
              </dd>
            </div>
            <div>
              <dt className="text-[11px] text-slate-500">Combined Ready Advantage</dt>
              <dd className={`${ibmPlexMono.className} mt-1 text-lg font-semibold text-slate-950 tabular-nums`}>
                {formatInrCompact((gstSavedRupees + twoYearRentSaved) / 100000)}
              </dd>
            </div>
          </dl>
        </div>
      )}

      {activeTab === 'rental' && (
        <div className="mt-5 space-y-4">
          <div>
            <div className="flex items-center justify-between text-xs">
              <label htmlFor="calc-yield" className="font-medium text-slate-700">
                Assumed Gross Rental Yield ({marketName})
              </label>
              <span className={`${ibmPlexMono.className} font-semibold text-slate-900 tabular-nums`}>
                {yieldPct.toFixed(1)}% / yr
              </span>
            </div>
            <input
              id="calc-yield"
              type="range"
              min={2.8}
              max={5.5}
              step={0.1}
              value={yieldPct}
              onChange={(e) => setYieldPct(Number(e.target.value))}
              className="mt-2 h-2 w-full cursor-pointer accent-[#0F4C3A]"
            />
          </div>

          <dl className="grid grid-cols-1 gap-3 rounded-lg bg-[#F8F9FA] p-4 sm:grid-cols-3">
            <div>
              <dt className="text-[11px] text-slate-500">Est. Monthly Rent</dt>
              <dd className={`${ibmPlexMono.className} mt-1 text-lg font-semibold text-[#0F4C3A] tabular-nums`}>
                {formatInrFull(estMonthlyRent)}/mo
              </dd>
            </div>
            <div>
              <dt className="text-[11px] text-slate-500">Est. Annual Net Rent</dt>
              <dd className={`${ibmPlexMono.className} mt-1 text-lg font-semibold text-slate-950 tabular-nums`}>
                {formatInrCompact(annualNetRent / 100000)}/yr
              </dd>
            </div>
            <div>
              <dt className="text-[11px] text-slate-500">5-Yr Value (@ 8% CAGR)</dt>
              <dd className={`${ibmPlexMono.className} mt-1 text-lg font-semibold text-slate-950 tabular-nums`}>
                {formatInrCompact(projected5YrLakhs)}
              </dd>
            </div>
          </dl>
        </div>
      )}

      <p className="mt-4 text-[11px] text-slate-400">
        Figures are indicative 2026 planning estimates for {marketName} by Noida Estate. Final EMI,
        circle-rate stamp duty, and rental terms depend on bank sanction and tower specifications.
      </p>
    </div>
  );
}
