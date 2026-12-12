'use client';

import TallyEmbedForm from '@/components/TallyEmbedForm';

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
  sourcePage,
  compact = false,
}: LeadCaptureFormProps) {
  return (
    <div
      data-source-page={sourcePage}
      className={`rounded-xl border border-slate-200 bg-white ${compact ? 'px-3 py-3 sm:px-4 sm:py-4' : 'px-4 py-4 sm:px-5 sm:py-5'}`}
    >
      <TallyEmbedForm title="Noida Estate Property Form" initialHeight={740} />
    </div>
  );
}
