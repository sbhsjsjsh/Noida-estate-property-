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
      className={`rounded-xl border border-slate-200 bg-white ${compact ? 'p-3 sm:p-4' : 'p-4 sm:p-5'}`}
    >
      <TallyEmbedForm title="Noida Estate Property Form" initialHeight={360} />
    </div>
  );
}
