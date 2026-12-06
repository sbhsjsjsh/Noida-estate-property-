'use client';

import { useState, FormEvent } from 'react';
import { CheckCircle2, AlertCircle, Loader2, ArrowRight } from 'lucide-react';
import { ibmPlexMono } from '@/lib/fonts';

interface LeadCaptureFormProps {
  mode?: 'buyer' | 'realtor';
  defaultInterest?: string;
  defaultSector?: string;
  propertyTitle?: string;
  sourcePage: string;
  heading?: string;
  subheading?: string;
  ctaLabel?: string;
  compact?: boolean;
}

const BUYER_INTERESTS = [
  '4 BHK / 5 BHK Luxury Duplex',
  '3 BHK Luxury Apartment',
  '4 BHK Luxury Apartment',
  'Duplex Penthouse / Sky Villa',
  'Noida Investment Advisory',
];

const SECTORS = [
  'Sector 150, Noida',
  'Sector 128, Noida',
  'Sector 44, Noida',
  'Sector 79, Noida',
  'Sector 94 / Noida Expressway',
  'Sector 137, Noida',
  'Open to Recommendations',
];

const BUDGET_BANDS = [
  '₹1.5 Cr – ₹2.5 Cr',
  '₹2.5 Cr – ₹4.0 Cr',
  '₹4.0 Cr – ₹6.5 Cr',
  '₹6.5 Cr – ₹10 Cr+',
];

export default function LeadCaptureForm({
  mode = 'buyer',
  defaultInterest = '4 BHK / 5 BHK Luxury Duplex',
  defaultSector = 'Sector 150, Noida',
  propertyTitle,
  sourcePage,
  heading,
  subheading,
  ctaLabel,
  compact = false,
}: LeadCaptureFormProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [interest, setInterest] = useState(defaultInterest);
  const [sector, setSector] = useState(defaultSector);
  const [budget, setBudget] = useState(BUDGET_BANDS[1]);
  const [agencyName, setAgencyName] = useState('');
  const [reraLicense, setReraLicense] = useState('');
  const [notes, setNotes] = useState('');
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const [referenceId, setReferenceId] = useState('');

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErrorMessage('');

    const cleanedPhone = phone.replace(/[\s\-()+]/g, '');
    if (name.trim().length < 2) {
      setStatus('error');
      setErrorMessage('Please enter your full name.');
      return;
    }
    if (!/^(\+?91)?[6-9]\d{9}$/.test(cleanedPhone) && cleanedPhone.length < 10) {
      setStatus('error');
      setErrorMessage('Please enter a valid 10-digit Indian mobile number.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setStatus('error');
      setErrorMessage('Please enter a valid email address.');
      return;
    }

    setStatus('submitting');

    try {
      const response = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          leadType: mode,
          name: name.trim(),
          phone: phone.trim(),
          email: email.trim(),
          interest,
          sector,
          budget: mode === 'buyer' ? budget : undefined,
          propertyTitle: propertyTitle || undefined,
          agencyName: mode === 'realtor' ? agencyName.trim() : undefined,
          reraLicense: mode === 'realtor' ? reraLicense.trim() : undefined,
          notes: notes.trim() || undefined,
          sourcePage,
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        setStatus('error');
        setErrorMessage(data.error || 'Could not submit inquiry. Please verify your details.');
        return;
      }

      setReferenceId(data.referenceId || 'NE-2026');
      setStatus('success');
    } catch {
      setStatus('error');
      setErrorMessage('Network interruption. Please try submitting again.');
    }
  }

  function handleReset() {
    setName('');
    setPhone('');
    setEmail('');
    setNotes('');
    setAgencyName('');
    setReraLicense('');
    setErrorMessage('');
    setStatus('idle');
  }

  if (status === 'success') {
    return (
      <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-6 sm:p-8">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-[#0F4C3A]" />
          <div>
            <h3 className="text-lg font-semibold text-slate-950">
              {mode === 'realtor'
                ? 'Partner Application Received'
                : 'Inquiry Verified & Assigned'}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-700">
              {mode === 'realtor'
                ? 'Our Noida Estate partner onboarding team will review your UP-RERA credentials and contact you within 1 business day with sector lead allocation rates.'
                : `Thank you, ${name}. A dedicated Noida Estate advisor specializing in ${sector} will share the verified RERA floor plan, cost sheet, and site visit confirmation within 15 minutes.`}
            </p>
            <p className={`${ibmPlexMono.className} mt-4 text-xs font-medium text-slate-600 tabular-nums`}>
              Reference ID: {referenceId}
            </p>
            <button
              type="button"
              onClick={handleReset}
              className="mt-5 inline-flex min-h-11 items-center rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-800 transition-colors hover:bg-slate-50"
            >
              Submit Another Request
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className={`rounded-xl border border-slate-200 bg-white ${compact ? 'p-5 sm:p-6' : 'p-6 sm:p-8'}`}
    >
      {heading && (
        <div className="mb-6">
          <h3 className="text-xl font-semibold tracking-tight text-slate-950">{heading}</h3>
          {subheading && (
            <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{subheading}</p>
          )}
        </div>
      )}

      {propertyTitle && (
        <div className="mb-5 border-b border-slate-100 pb-4 text-xs text-slate-600">
          Requesting verified floor plan &amp; site visit for{' '}
          <span className="font-semibold text-slate-900">{propertyTitle}</span>
        </div>
      )}

      {status === 'error' && errorMessage && (
        <div
          role="alert"
          className="mb-5 flex items-start gap-2.5 rounded-lg border border-red-200 bg-red-50 px-3.5 py-3 text-sm text-red-800"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" />
          <span>{errorMessage}</span>
        </div>
      )}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label htmlFor={`name-${sourcePage}`} className="block text-xs font-medium text-slate-700">
            Full Name
          </label>
          <input
            id={`name-${sourcePage}`}
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder={mode === 'realtor' ? 'e.g. Vikramaditya Sharma' : 'e.g. Ananya Verma'}
            className="mt-1.5 min-h-11 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0F4C3A] focus:outline-none focus:ring-2 focus:ring-[#0F4C3A]/15"
          />
        </div>

        <div>
          <label htmlFor={`phone-${sourcePage}`} className="block text-xs font-medium text-slate-700">
            Mobile Number (WhatsApp / Call)
          </label>
          <input
            id={`phone-${sourcePage}`}
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 98104 XXXXX"
            className="mt-1.5 min-h-11 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0F4C3A] focus:outline-none focus:ring-2 focus:ring-[#0F4C3A]/15"
          />
        </div>

        <div>
          <label htmlFor={`email-${sourcePage}`} className="block text-xs font-medium text-slate-700">
            Email Address
          </label>
          <input
            id={`email-${sourcePage}`}
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="name@domain.com"
            className="mt-1.5 min-h-11 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0F4C3A] focus:outline-none focus:ring-2 focus:ring-[#0F4C3A]/15"
          />
        </div>

        {mode === 'realtor' ? (
          <>
            <div>
              <label
                htmlFor={`agency-${sourcePage}`}
                className="block text-xs font-medium text-slate-700"
              >
                Agency / Brokerage Name
              </label>
              <input
                id={`agency-${sourcePage}`}
                type="text"
                required
                value={agencyName}
                onChange={(e) => setAgencyName(e.target.value)}
                placeholder="e.g. Expressway Realty Partners"
                className="mt-1.5 min-h-11 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0F4C3A] focus:outline-none focus:ring-2 focus:ring-[#0F4C3A]/15"
              />
            </div>

            <div>
              <label
                htmlFor={`rera-${sourcePage}`}
                className="block text-xs font-medium text-slate-700"
              >
                UP-RERA Agent Registration ID
              </label>
              <input
                id={`rera-${sourcePage}`}
                type="text"
                value={reraLicense}
                onChange={(e) => setReraLicense(e.target.value)}
                placeholder="UPRERAAGT12345"
                className="mt-1.5 min-h-11 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0F4C3A] focus:outline-none focus:ring-2 focus:ring-[#0F4C3A]/15"
              />
            </div>

            <div className="sm:col-span-2">
              <label
                htmlFor={`sector-${sourcePage}`}
                className="block text-xs font-medium text-slate-700"
              >
                Primary Noida Micro-Market Focus
              </label>
              <select
                id={`sector-${sourcePage}`}
                value={sector}
                onChange={(e) => setSector(e.target.value)}
                className="mt-1.5 min-h-11 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#0F4C3A] focus:outline-none focus:ring-2 focus:ring-[#0F4C3A]/15"
              >
                {SECTORS.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>
          </>
        ) : (
          <>
            <div>
              <label
                htmlFor={`interest-${sourcePage}`}
                className="block text-xs font-medium text-slate-700"
              >
                Property Type
              </label>
              <select
                id={`interest-${sourcePage}`}
                value={interest}
                onChange={(e) => setInterest(e.target.value)}
                className="mt-1.5 min-h-11 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#0F4C3A] focus:outline-none focus:ring-2 focus:ring-[#0F4C3A]/15"
              >
                {BUYER_INTERESTS.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor={`sector-${sourcePage}`}
                className="block text-xs font-medium text-slate-700"
              >
                Preferred Sector
              </label>
              <select
                id={`sector-${sourcePage}`}
                value={sector}
                onChange={(e) => setSector(e.target.value)}
                className="mt-1.5 min-h-11 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#0F4C3A] focus:outline-none focus:ring-2 focus:ring-[#0F4C3A]/15"
              >
                {SECTORS.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>

            <div className="sm:col-span-2">
              <label
                htmlFor={`budget-${sourcePage}`}
                className="block text-xs font-medium text-slate-700"
              >
                Estimated Budget
              </label>
              <div className="mt-1.5 grid grid-cols-2 gap-2 sm:grid-cols-4">
                {BUDGET_BANDS.map((band) => (
                  <button
                    key={band}
                    type="button"
                    onClick={() => setBudget(band)}
                    className={`min-h-10 whitespace-nowrap rounded-lg border px-2.5 py-2 text-xs font-medium transition-colors ${
                      budget === band
                        ? 'border-[#0F4C3A] bg-[#0F4C3A] text-white'
                        : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300 hover:bg-white'
                    }`}
                  >
                    {band}
                  </button>
                ))}
              </div>
            </div>
          </>
        )}

        {!compact && (
          <div className="sm:col-span-2">
            <label
              htmlFor={`notes-${sourcePage}`}
              className="block text-xs font-medium text-slate-700"
            >
              Requirements or Preferred Visit Day (Optional)
            </label>
            <textarea
              id={`notes-${sourcePage}`}
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder={
                mode === 'realtor'
                  ? 'Share your monthly duplex/apartment inventory volume and target buyer segments.'
                  : 'e.g. Looking for ready-to-move 4 BHK duplex facing golf course, weekend morning visit.'
              }
              className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0F4C3A] focus:outline-none focus:ring-2 focus:ring-[#0F4C3A]/15"
            />
          </div>
        )}
      </div>

      <button
        type="submit"
        disabled={status === 'submitting'}
        className="mt-5 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-lg bg-[#0F4C3A] px-5 py-3 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#0B3B2D] disabled:opacity-60"
      >
        {status === 'submitting' ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            <span>Submitting Inquiry...</span>
          </>
        ) : (
          <>
            <span>
              {ctaLabel ||
                (mode === 'realtor'
                  ? 'Apply for Noida Lead Partnership'
                  : 'Request Verified Floor Plan & Visit')}
            </span>
            <ArrowRight className="h-4 w-4" />
          </>
        )}
      </button>

      <p className="mt-3 text-xs text-slate-500">
        Zero spam guarantee. Your contact is shared only with your assigned UP-RERA verified advisor.
      </p>
    </form>
  );
}
