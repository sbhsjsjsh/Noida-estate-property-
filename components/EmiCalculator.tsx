'use client';

import { useMemo, useState } from 'react';
import { ibmPlexMono, fraunces } from '@/lib/fonts';
import { formatIndianNumber } from '@/lib/utils';

interface EmiCalculatorProps {
  defaultPriceCrores?: number;
}

export default function EmiCalculator({ defaultPriceCrores = 3.95 }: EmiCalculatorProps) {
  const [priceCr, setPriceCr] = useState(defaultPriceCrores);
  const [downPaymentPct, setDownPaymentPct] = useState(25);
  const [interestRate, setInterestRate] = useState(8.55);
  const [tenureYears, setTenureYears] = useState(20);

  const metrics = useMemo(() => {
    const totalRupees = priceCr * 10000000;
    const downPayment = totalRupees * (downPaymentPct / 100);
    const principal = Math.max(0, totalRupees - downPayment);
    const monthlyRate = interestRate / 12 / 100;
    const months = tenureYears * 12;

    const emi =
      monthlyRate > 0
        ? (principal * monthlyRate * Math.pow(1 + monthlyRate, months)) /
          (Math.pow(1 + monthlyRate, months) - 1)
        : principal / months;

    const stampDutyAndReg = totalRupees * 0.08; // 7% UP stamp duty + 1% registration

    return {
      loanAmountLakhs: principal / 100000,
      downPaymentLakhs: downPayment / 100000,
      monthlyEmi: Math.round(emi),
      stampDutyLakhs: stampDutyAndReg / 100000,
    };
  }, [priceCr, downPaymentPct, interestRate, tenureYears]);

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8">
      <h3 className={`${fraunces.className} text-2xl font-semibold text-slate-950`}>
        Noida Home Loan &amp; Stamp Duty Estimator
      </h3>
      <p className="mt-1.5 text-sm text-slate-600">
        Calculate indicative monthly EMI and Gautam Buddh Nagar (UP) registration costs before site
        visits.
      </p>

      <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="space-y-5 lg:col-span-7">
          <div>
            <div className="flex items-center justify-between text-sm">
              <label htmlFor="emi-price" className="font-medium text-slate-700">
                Property Value
              </label>
              <span className={`${ibmPlexMono.className} font-semibold text-slate-950 tabular-nums`}>
                ₹{priceCr.toFixed(2)} Cr
              </span>
            </div>
            <input
              id="emi-price"
              type="range"
              min={1.2}
              max={10.5}
              step={0.05}
              value={priceCr}
              onChange={(e) => setPriceCr(Number(e.target.value))}
              className="mt-2 w-full accent-[#0F4C3A]"
            />
          </div>

          <div>
            <div className="flex items-center justify-between text-sm">
              <label htmlFor="emi-down" className="font-medium text-slate-700">
                Down Payment Share
              </label>
              <span className={`${ibmPlexMono.className} font-semibold text-slate-950 tabular-nums`}>
                {downPaymentPct}%
              </span>
            </div>
            <input
              id="emi-down"
              type="range"
              min={20}
              max={60}
              step={5}
              value={downPaymentPct}
              onChange={(e) => setDownPaymentPct(Number(e.target.value))}
              className="mt-2 w-full accent-[#0F4C3A]"
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <div className="flex items-center justify-between text-sm">
                <label htmlFor="emi-rate" className="font-medium text-slate-700">
                  Interest Rate (p.a.)
                </label>
                <span className={`${ibmPlexMono.className} font-semibold text-slate-950 tabular-nums`}>
                  {interestRate.toFixed(2)}%
                </span>
              </div>
              <input
                id="emi-rate"
                type="range"
                min={7.5}
                max={10.5}
                step={0.05}
                value={interestRate}
                onChange={(e) => setInterestRate(Number(e.target.value))}
                className="mt-2 w-full accent-[#0F4C3A]"
              />
            </div>

            <div>
              <div className="flex items-center justify-between text-sm">
                <label htmlFor="emi-tenure" className="font-medium text-slate-700">
                  Loan Tenure
                </label>
                <span className={`${ibmPlexMono.className} font-semibold text-slate-950 tabular-nums`}>
                  {tenureYears} yrs
                </span>
              </div>
              <input
                id="emi-tenure"
                type="range"
                min={5}
                max={30}
                step={1}
                value={tenureYears}
                onChange={(e) => setTenureYears(Number(e.target.value))}
                className="mt-2 w-full accent-[#0F4C3A]"
              />
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-between rounded-lg bg-slate-50 p-5 lg:col-span-5">
          <div>
            <p className="text-xs font-medium text-slate-500">Estimated Monthly EMI</p>
            <p
              className={`${ibmPlexMono.className} mt-1 text-3xl font-semibold text-[#0F4C3A] tabular-nums`}
            >
              ₹{formatIndianNumber(metrics.monthlyEmi)}
            </p>
          </div>

          <dl className="mt-6 space-y-3 border-t border-slate-200 pt-4 text-sm">
            <div className="flex items-center justify-between">
              <dt className="text-slate-600">Loan Principal</dt>
              <dd className={`${ibmPlexMono.className} font-medium text-slate-900 tabular-nums`}>
                ₹{(metrics.loanAmountLakhs / 100).toFixed(2)} Cr
              </dd>
            </div>
            <div className="flex items-center justify-between">
              <dt className="text-slate-600">Down Payment</dt>
              <dd className={`${ibmPlexMono.className} font-medium text-slate-900 tabular-nums`}>
                ₹{(metrics.downPaymentLakhs / 100).toFixed(2)} Cr
              </dd>
            </div>
            <div className="flex items-center justify-between">
              <dt className="text-slate-600">Noida Stamp Duty + Reg (8%)</dt>
              <dd className={`${ibmPlexMono.className} font-medium text-slate-900 tabular-nums`}>
                ₹{metrics.stampDutyLakhs.toFixed(1)} Lakh
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </div>
  );
}
