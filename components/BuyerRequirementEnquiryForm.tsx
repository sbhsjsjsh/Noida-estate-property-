'use client';

import { ArrowUpRight, ShieldCheck } from 'lucide-react';
import { fraunces } from '@/lib/fonts';
import TallyEmbedForm from '@/components/TallyEmbedForm';
import { useTallyPopup } from '@/components/TallyPopupProvider';

interface BuyerRequirementEnquiryFormProps {
  sourcePage?: string;
  heading?: string;
  description?: string;
  submitLabel?: string;
}

export default function BuyerRequirementEnquiryForm({
  sourcePage = 'where-to-buy-property-in-noida',
  heading = 'Find Your Ideal Property in Noida',
  description = 'Tell us your property requirements, and we will help you explore suitable options through property developers and verified property partners.',
  submitLabel = 'Open Enquiry Pop-up',
}: BuyerRequirementEnquiryFormProps) {
  const { openPopup } = useTallyPopup();

  return (
    <div
      data-source-page={sourcePage}
      className="rounded-xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8"
    >
      <div className="mb-5 flex flex-col gap-3 border-b border-slate-100 pb-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0">
          <p className="text-xs font-medium text-[#0F4C3A]">Buyer Requirement Enquiry</p>
          <h2
            className={`${fraunces.className} mt-1 text-2xl font-semibold tracking-tight text-slate-950`}
          >
            {heading}
          </h2>
          <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{description}</p>
        </div>

        <button
          type="button"
          onClick={() =>
            openPopup({
              badge: 'Noida Estate Property · Buyer Requirement Pop-up',
              heading,
              subheading: description,
            })
          }
          className="inline-flex min-h-10 shrink-0 items-center justify-center gap-1.5 self-start rounded-lg bg-[#0F4C3A] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#0B3B2D]"
        >
          <span>{submitLabel}</span>
          <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
        </button>
      </div>

      <TallyEmbedForm title={heading} minHeight={520} />

      <p className="mt-3.5 flex items-center justify-center gap-1.5 border-t border-slate-100 pt-3.5 text-xs text-slate-500">
        <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-[#0F4C3A]" />
        <span>Zero owned inventory · Matched via vetted developers &amp; UP-RERA partners</span>
      </p>
    </div>
  );
}
