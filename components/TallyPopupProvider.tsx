'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { MessageSquareText, ShieldCheck, X } from 'lucide-react';
import { fraunces } from '@/lib/fonts';
import TallyEmbedForm from '@/components/TallyEmbedForm';

export interface TallyPopupOptions {
  heading?: string;
  subheading?: string;
  badge?: string;
}

interface TallyPopupContextValue {
  isOpen: boolean;
  openPopup: (options?: TallyPopupOptions) => void;
  closePopup: () => void;
}

const DEFAULT_OPTIONS: Required<TallyPopupOptions> = {
  badge: 'Noida Estate Property · Free Buyer Matching',
  heading: 'Share Your Noida Property Requirement',
  subheading:
    'Tell us your budget, preferred sector, and BHK configuration. We match verified options through vetted builders, local dealers & UP-RERA partners.',
};

const TallyPopupContext = createContext<TallyPopupContextValue>({
  isOpen: false,
  openPopup: () => {},
  closePopup: () => {},
});

export function useTallyPopup(): TallyPopupContextValue {
  return useContext(TallyPopupContext);
}

export default function TallyPopupProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [options, setOptions] = useState<Required<TallyPopupOptions>>(DEFAULT_OPTIONS);

  const openPopup = useCallback((custom?: TallyPopupOptions) => {
    setOptions({
      badge: custom?.badge || DEFAULT_OPTIONS.badge,
      heading: custom?.heading || DEFAULT_OPTIONS.heading,
      subheading: custom?.subheading || DEFAULT_OPTIONS.subheading,
    });
    setIsOpen(true);
  }, []);

  const closePopup = useCallback(() => {
    setIsOpen(false);
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  return (
    <TallyPopupContext.Provider value={{ isOpen, openPopup, closePopup }}>
      {children}

      {/* Persistent Mobile-Friendly Floating Pop-up CTA Button across every page */}
      <div className="fixed bottom-4 right-4 z-40 sm:bottom-6 sm:right-6">
        <button
          type="button"
          onClick={() => openPopup()}
          aria-label="Open Noida Estate Property requirement form popup"
          className="inline-flex min-h-12 items-center gap-2.5 rounded-xl bg-[#0F4C3A] px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-slate-950/20 ring-1 ring-white/15 transition-colors duration-150 hover:bg-[#0B3B2D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F4C3A] sm:px-5"
        >
          <MessageSquareText className="h-4 w-4 shrink-0" />
          <span className="whitespace-nowrap">Share Requirement</span>
        </button>
      </div>

      {/* Global Pop-up CTA Modal with Embedded Tally Form */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="tally-popup-heading"
            className="fixed inset-0 z-50 flex items-end justify-center bg-slate-950/60 p-0 backdrop-blur-xs sm:items-center sm:p-6"
            onClick={closePopup}
          >
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.98 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="flex max-h-[92vh] w-full max-w-2xl flex-col overflow-hidden rounded-t-2xl border border-slate-200 bg-white shadow-2xl sm:rounded-2xl"
            >
              {/* Modal Header */}
              <div className="flex items-start justify-between gap-4 border-b border-slate-200 bg-[#F8F9FA] px-5 py-4 sm:px-6 sm:py-5">
                <div className="min-w-0">
                  <p className="text-xs font-medium text-[#0F4C3A]">{options.badge}</p>
                  <h2
                    id="tally-popup-heading"
                    className={`${fraunces.className} mt-1 text-xl font-semibold leading-snug text-slate-950 sm:text-2xl`}
                  >
                    {options.heading}
                  </h2>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600 sm:text-sm">
                    {options.subheading}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={closePopup}
                  aria-label="Close requirement form popup"
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-950"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Scrollable Embedded Tally Form */}
              <div className="flex-1 overflow-y-auto px-4 py-4 sm:px-6 sm:py-5">
                <TallyEmbedForm title={options.heading} minHeight={480} />
              </div>

              {/* Modal Footer Trust Note */}
              <div className="flex items-center justify-between gap-3 border-t border-slate-200 bg-[#F8F9FA] px-5 py-3 text-xs text-slate-600 sm:px-6">
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-[#0F4C3A]" />
                  <span>Zero owned stock · Verified UP-RERA partners &amp; builders</span>
                </span>
                <button
                  type="button"
                  onClick={closePopup}
                  className="shrink-0 font-medium text-slate-700 hover:text-slate-950"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </TallyPopupContext.Provider>
  );
}
