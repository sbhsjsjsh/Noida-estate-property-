'use client';

import TallyEmbedForm from '@/components/TallyEmbedForm';

interface BuyerRequirementEnquiryFormProps {
  sourcePage?: string;
  heading?: string;
  description?: string;
  submitLabel?: string;
}

export default function BuyerRequirementEnquiryForm({
  sourcePage = 'where-to-buy-property-in-noida',
}: BuyerRequirementEnquiryFormProps) {
  return (
    <div
      data-source-page={sourcePage}
      className="rounded-xl border border-slate-200 bg-white px-4 py-4 shadow-xs sm:px-5 sm:py-5"
    >
      <TallyEmbedForm title="Noida Estate Property Form" initialHeight={740} />
    </div>
  );
}
