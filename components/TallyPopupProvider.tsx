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
import { MessageSquareText, X } from 'lucide-react';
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

  const openPopup = useCallback(() => {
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

      {/* Persistent Mobile-Friendly Floating Pop-up CTA Button */}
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

      {/* Compact Clean Pop-up Modal: Zero Extra Title/Description Chrome, Full Form View */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            role="dialog"
            aria-modal="true"
            aria-label="Noida Estate Property Enquiry Form"
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-3 backdrop-blur-xs sm:p-5"
            onClick={closePopup}
          >
            <motion.div
              initial={{ opacity: 0, y: 14, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.98 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[95dvh] w-full max-w-lg overflow-y-auto rounded-2xl border border-slate-200 bg-white px-4 pb-3 pt-10 shadow-2xl sm:px-5 sm:pb-4 sm:pt-10"
            >
              <button
                type="button"
                onClick={closePopup}
                aria-label="Close form popup"
                className="absolute right-2.5 top-2.5 z-10 inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-950"
              >
                <X className="h-4 w-4" />
              </button>

              <TallyEmbedForm title="Noida Estate Property Form" initialHeight={360} />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </TallyPopupContext.Provider>
  );
}
