'use client';

import { ArrowUpRight, ShieldCheck } from 'lucide-react';
import TallyEmbedForm from '@/components/TallyEmbedForm';
import { useTallyPopup } from '@/components/TallyPopupProvider';

interface LeadCaptureFormProps {
  mode?: 'buyer' | 'realtor';
  defaultInterest?: string;
  defaultSector?: string;
  defaultBudget?: string;
  propertyTitle?: string;
  sourcePage: string;
  heading?: string;
  subheading?: string;
  ctaLabel?: string;
  compact?: boolean;
}

export default function LeadCaptureForm({
  mode = 'buyer',
  propertyTitle,
  sourcePage,
  heading,
  subheading,
  ctaLabel,
  compact = false,
}: LeadCaptureFormProps) {
  const { openPopup } = useTallyPopup();

  const resolvedHeading =
    heading ||
    (mode === 'realtor'
      ? 'Apply for Noida Estate Partner Network'
      : 'Share Your Noida Property Requirement');

  const resolvedSubheading =
    subheading ||
    (mode === 'realtor'
      ? 'Share your agency details and target Noida sectors below to partner with Noida Estate Property.'
      : 'Fill out the quick form below—Noida Estate Property matches your budget with verified options via vetted builders, local dealers & UP-RERA partners.');

  const popupTriggerLabel = ctaLabel || 'Open in Pop-up';

  return (
    <div
      data-source-page={sourcePage}
      className={`rounded-xl border border-slate-200 bg-white ${compact ? 'p-5 sm:p-6' : 'p-6 sm:p-8'}`}
    >
      <div className="mb-5 flex flex-col gap-3 border-b border-slate-100 pb-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0">
          <h3 className="text-xl font-semibold tracking-tight text-slate-950">
            {resolvedHeading}
          </h3>
          <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{resolvedSubheading}</p>
        </div>

        <button
          type="button"
          onClick={() =>
            openPopup({
              badge:
                mode === 'realtor'
                  ? 'Noida Estate Property · Partner Enquiry'
                  : 'Noida Estate Property · Quick Pop-up Enquiry',
              heading: resolvedHeading,
              subheading: resolvedSubheading,
            })
          }
          className="inline-flex min-h-10 shrink-0 items-center justify-center gap-1.5 self-start rounded-lg border border-[#0F4C3A]/30 bg-[#0F4C3A]/5 px-3.5 py-2 text-xs font-semibold text-[#0F4C3A] transition-colors hover:bg-[#0F4C3A] hover:text-white"
        >
          <span>{popupTriggerLabel}</span>
          <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
        </button>
      </div>

      {propertyTitle && (
        <div className="mb-4 rounded-lg bg-[#F8F9FA] px-3.5 py-2.5 text-xs text-slate-600">
          Sharing requirement for{' '}
          <span className="font-semibold text-slate-900">{propertyTitle}</span>
        </div>
      )}

      <TallyEmbedForm
        title={resolvedHeading}
        minHeight={compact ? 450 : 500}
      />

      <p className="mt-3 flex items-center gap-1.5 border-t border-slate-100 pt-3 text-xs text-slate-500">
        <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-[#0F4C3A]" />
        <span>
          Independent buyer advisory—zero owned stock. Matched strictly via vetted builders,
          dealers &amp; UP-RERA partners.
        </span>
      </p>
    </div>
  );
}
