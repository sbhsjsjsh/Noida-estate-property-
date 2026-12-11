'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { fraunces } from '@/lib/fonts';
import { useTallyPopup } from '@/components/TallyPopupProvider';

const NAV_LINKS = [
  { href: '/duplex-in-noida', label: 'Duplexes' },
  { href: '/apartments-in-noida', label: 'Apartments' },
  { href: '/properties', label: 'Properties' },
  { href: '/blog', label: 'Blog' },
  { href: '/for-realtors', label: 'For Realtors' },
];

export default function SiteHeader() {
  const rawPathname = usePathname();
  const pathname = rawPathname ? rawPathname.replace(/\/+$/, '') || '/' : '/';
  const [mobileOpen, setMobileOpen] = useState(false);
  const { openPopup } = useTallyPopup();

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Brand wordmark — single clean text element */}
        <Link
          href="/"
          onClick={() => setMobileOpen(false)}
          className={`${fraunces.className} shrink-0 whitespace-nowrap text-xl font-semibold tracking-tight text-slate-950 transition-colors hover:text-[#0F4C3A]`}
        >
          Noida Estate
        </Link>

        {/* Zone 2: 5 concise single-line navigation links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-7 md:flex"
        >
          {NAV_LINKS.map((link) => {
            const isActive =
              pathname === link.href ||
              (link.href !== '/' && pathname?.startsWith(`${link.href}/`));
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`shrink-0 whitespace-nowrap text-sm font-medium transition-colors duration-150 ${
                  isActive
                    ? 'text-[#0F4C3A] underline decoration-[#0F4C3A]/60 decoration-2 underline-offset-8'
                    : 'text-slate-600 hover:text-slate-950 hover:underline hover:decoration-slate-300 hover:underline-offset-8'
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action + mobile drawer button */}
        <div className="flex shrink-0 items-center gap-3">
          <button
            type="button"
            onClick={() => openPopup()}
            className="hidden shrink-0 whitespace-nowrap rounded-lg bg-[#0F4C3A] px-4 py-2 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#0B3B2D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F4C3A] sm:inline-flex"
          >
            Share Requirement
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-slate-200 text-slate-700 transition-colors hover:bg-slate-50 hover:text-slate-950 md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
            aria-label="Mobile Navigation"
            className="border-t border-slate-200 bg-white px-4 pb-5 pt-3 shadow-lg md:hidden"
          >
            <div className="flex flex-col divide-y divide-slate-100">
              {NAV_LINKS.map((link) => {
                const isActive =
                  pathname === link.href ||
                  (link.href !== '/' && pathname?.startsWith(`${link.href}/`));
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className={`flex min-h-12 items-center text-base font-medium transition-colors ${
                      isActive ? 'text-[#0F4C3A]' : 'text-slate-700 hover:text-slate-950'
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
              <div className="pt-4">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    openPopup();
                  }}
                  className="flex min-h-12 w-full items-center justify-center rounded-lg bg-[#0F4C3A] px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-[#0B3B2D]"
                >
                  Share Property Requirement
                </button>
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
