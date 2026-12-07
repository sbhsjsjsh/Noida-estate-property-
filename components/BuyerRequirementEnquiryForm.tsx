'use client';

import { useState, type FormEvent } from 'react';
import { CheckCircle2, Loader2, ShieldCheck } from 'lucide-react';
import { fraunces, ibmPlexMono } from '@/lib/fonts';

interface BuyerRequirementEnquiryFormProps {
  sourcePage?: string;
  heading?: string;
  description?: string;
  submitLabel?: string;
}

const PROPERTY_TYPES = [
  'Residential Apartment / Flat',
  'Ready-to-Move Flat',
  'Under-Construction Apartment',
  'Duplex / Penthouse',
  'Residential Plot',
  'Independent Floor / Villa',
];

const PREFERRED_LOCATIONS = [
  'Sector 150 Noida',
  'Sector 137 Noida',
  'Sector 75 Noida',
  'Sector 76 Noida',
  'Sector 128 Noida',
  'Sector 143 Noida',
  'Greater Noida West',
  'Open to Recommendations',
];

const BUDGET_OPTIONS = [
  'Under ₹50 Lakhs',
  '₹50 Lakhs – ₹1 Crore',
  '₹1 Crore – ₹1.5 Crore',
  '₹1.5 Crore – ₹2.5 Crore',
  '₹2.5 Crore – ₹4 Crore',
  '₹4 Crore+',
];

const BHK_OPTIONS = ['1 BHK', '2 BHK', '2 BHK + Study', '3 BHK', '3 BHK + Study / Servant', '4 BHK / Duplex', 'Plot / Flexible'];

const TIMELINE_OPTIONS = [
  'Immediate (Within 1–3 Months)',
  'Short Term (3–6 Months)',
  'Medium Term (6–12 Months)',
  'Just Researching / 12+ Months',
];

export default function BuyerRequirementEnquiryForm({
  sourcePage = 'where-to-buy-property-in-noida',
  heading = 'Find Your Ideal Property in Noida',
  description = 'Tell us your property requirements, and we will help you explore suitable options through property developers and verified property partners.',
  submitLabel = 'Submit Your Property Requirement',
}: BuyerRequirementEnquiryFormProps) {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [propertyType, setPropertyType] = useState(PROPERTY_TYPES[0]);
  const [preferredLocation, setPreferredLocation] = useState(PREFERRED_LOCATIONS[0]);
  const [budget, setBudget] = useState(BUDGET_OPTIONS[1]);
  const [bhkConfiguration, setBhkConfiguration] = useState(BHK_OPTIONS[1]);
  const [buyingTimeline, setBuyingTimeline] = useState(TIMELINE_OPTIONS[0]);

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [referenceId, setReferenceId] = useState<string | null>(null);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    try {
      const response = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          leadType: 'buyer',
          name: fullName,
          phone,
          interest: propertyType,
          sector: preferredLocation,
          budget,
          bhkConfiguration,
          buyingTimeline,
          sourcePage,
          notes: `BHK: ${bhkConfiguration} | Timeline: ${buyingTimeline}`,
        }),
      });

      const data = (await response.json()) as {
        ok?: boolean;
        referenceId?: string;
        error?: string;
      };

      if (!response.ok || !data.ok) {
        setError(data.error || 'Could not submit your requirement. Please check your details.');
        setSubmitting(false);
        return;
      }

      setReferenceId(data.referenceId || 'NE-BUY-VERIFIED');
      setSubmitting(false);
    } catch {
      setError('Network error while submitting your requirement. Please try again.');
      setSubmitting(false);
    }
  }

  if (referenceId) {
    return (
      <div className="rounded-xl border border-[#0F4C3A]/20 bg-white p-6 sm:p-8">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-[#0F4C3A]" />
          <div>
            <p className="text-xs font-medium text-[#0F4C3A]">Requirement Received</p>
            <h3 className={`${fraunces.className} mt-1 text-2xl font-semibold text-slate-950`}>
              We Have Logged Your Noida Property Requirement
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Thank you, <span className="font-medium text-slate-900">{fullName}</span>. Our
              advisory desk will match your <span className="font-medium text-slate-900">{bhkConfiguration}</span>{' '}
              requirement in <span className="font-medium text-slate-900">{preferredLocation}</span>{' '}
              ({budget}) through property developers and verified property partners.
            </p>
            <div className="mt-4 rounded-lg bg-[#F8F9FA] px-4 py-3 text-xs text-slate-600">
              Reference ID:{' '}
              <span className={`${ibmPlexMono.className} font-semibold text-slate-950`}>
                {referenceId}
              </span>
            </div>
            <button
              type="button"
              onClick={() => {
                setReferenceId(null);
                setFullName('');
                setPhone('');
              }}
              className="mt-5 text-sm font-medium text-[#0F4C3A] underline-offset-4 hover:underline"
            >
              Submit another property requirement
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8"
      noValidate
    >
      <div className="mb-6">
        <p className="text-xs font-medium text-[#0F4C3A]">Buyer Requirement Enquiry</p>
        <h2 className={`${fraunces.className} mt-1 text-2xl font-semibold tracking-tight text-slate-950`}>
          {heading}
        </h2>
        <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{description}</p>
      </div>

      {error && (
        <div
          role="alert"
          className="mb-5 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
        >
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label htmlFor="req-full-name" className="block text-xs font-medium text-slate-700">
            Full Name *
          </label>
          <input
            id="req-full-name"
            type="text"
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="e.g., Rahul Sharma"
            className="mt-1.5 min-h-11 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-950 placeholder:text-slate-400 focus:border-[#0F4C3A] focus:outline-none"
          />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="req-phone" className="block text-xs font-medium text-slate-700">
            Phone Number *
          </label>
          <input
            id="req-phone"
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 98104 27150"
            className="mt-1.5 min-h-11 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-950 placeholder:text-slate-400 focus:border-[#0F4C3A] focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="req-property-type" className="block text-xs font-medium text-slate-700">
            Property Type
          </label>
          <select
            id="req-property-type"
            value={propertyType}
            onChange={(e) => setPropertyType(e.target.value)}
            className="mt-1.5 min-h-11 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-950 focus:border-[#0F4C3A] focus:outline-none"
          >
            {PROPERTY_TYPES.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="req-location" className="block text-xs font-medium text-slate-700">
            Preferred Location
          </label>
          <select
            id="req-location"
            value={preferredLocation}
            onChange={(e) => setPreferredLocation(e.target.value)}
            className="mt-1.5 min-h-11 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-950 focus:border-[#0F4C3A] focus:outline-none"
          >
            {PREFERRED_LOCATIONS.map((loc) => (
              <option key={loc} value={loc}>
                {loc}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="req-budget" className="block text-xs font-medium text-slate-700">
            Budget
          </label>
          <select
            id="req-budget"
            value={budget}
            onChange={(e) => setBudget(e.target.value)}
            className="mt-1.5 min-h-11 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-950 focus:border-[#0F4C3A] focus:outline-none"
          >
            {BUDGET_OPTIONS.map((b) => (
              <option key={b} value={b}>
                {b}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="req-bhk" className="block text-xs font-medium text-slate-700">
            BHK Configuration
          </label>
          <select
            id="req-bhk"
            value={bhkConfiguration}
            onChange={(e) => setBhkConfiguration(e.target.value)}
            className="mt-1.5 min-h-11 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-950 focus:border-[#0F4C3A] focus:outline-none"
          >
            {BHK_OPTIONS.map((bhk) => (
              <option key={bhk} value={bhk}>
                {bhk}
              </option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="req-timeline" className="block text-xs font-medium text-slate-700">
            Buying Timeline
          </label>
          <select
            id="req-timeline"
            value={buyingTimeline}
            onChange={(e) => setBuyingTimeline(e.target.value)}
            className="mt-1.5 min-h-11 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-950 focus:border-[#0F4C3A] focus:outline-none"
          >
            {TIMELINE_OPTIONS.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="mt-6 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-lg bg-[#0F4C3A] px-6 py-3 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#0B3B2D] disabled:opacity-60"
      >
        {submitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            <span>Submitting Requirement…</span>
          </>
        ) : (
          <span>{submitLabel}</span>
        )}
      </button>

      <p className="mt-3.5 flex items-center justify-center gap-1.5 text-xs text-slate-500">
        <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-[#0F4C3A]" />
        <span>Zero owned inventory · Matched via vetted developers &amp; UP-RERA partners</span>
      </p>
    </form>
  );
}
