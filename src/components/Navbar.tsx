import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Heart, Menu, X } from 'lucide-react';

interface NavbarProps {
  onNavigate: (sectionId: string) => void;
  onOpenSocial: () => void;
  onOpenSavedDrawer: () => void;
  savedCount: number;
  inDetailView?: boolean;
  inSocialView?: boolean;
}

const NAV_LINKS = [
  { label: 'New Arrivals', target: 'new-arrivals' },
  { label: 'Collections', target: 'collections' },
  { label: 'Signature Edit', target: 'signature-edit' },
  { label: 'Our Story', target: 'our-story' },
];

export const Navbar: React.FC<NavbarProps> = ({
  onNavigate,
  onOpenSocial,
  onOpenSavedDrawer,
  savedCount,
  inDetailView = false,
  inSocialView = false,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const handleLinkClick = (target: string) => {
    setMobileOpen(false);
    onNavigate(target);
  };

  const solidBar = scrolled || inDetailView || inSocialView || mobileOpen;

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
          solidBar
            ? 'border-b border-[#332820]/12 bg-[#F5F0E8]/95 py-3.5 shadow-[0_6px_28px_-18px_rgba(41,35,31,0.25)] backdrop-blur-sm'
            : 'bg-gradient-to-b from-[#F5F0E8]/90 via-[#F5F0E8]/55 to-transparent py-5'
        }`}
      >
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12">
          {/* Brand Wordmark */}
          <button
            type="button"
            onClick={() => handleLinkClick('hero')}
            className="group flex flex-col items-start text-left focus:outline-none"
            aria-label="THE AURA Home"
          >
            <span className="font-serif text-xl font-medium tracking-[0.26em] text-[#29231F] sm:text-2xl">
              THE AURA
            </span>
            <span className="mt-0.5 text-[9px] font-medium uppercase tracking-[0.34em] text-[#7A6E63]">
              Women&apos;s Boutique
            </span>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary navigation">
            {NAV_LINKS.map((link) => (
              <button
                key={link.target}
                type="button"
                onClick={() => handleLinkClick(link.target)}
                className="group relative py-1 text-[11px] font-medium uppercase tracking-[0.22em] text-[#332820]/80 transition-colors hover:text-[#29231F]"
              >
                {link.label}
                <span className="absolute inset-x-0 -bottom-0.5 h-px origin-left scale-x-0 bg-[#332820] transition-transform duration-300 ease-editorial group-hover:scale-x-100" />
              </button>
            ))}

            <a
              href="/social"
              onClick={(e) => {
                e.preventDefault();
                setMobileOpen(false);
                onOpenSocial();
              }}
              className={`group relative inline-flex items-center gap-1 py-1 text-[11px] font-medium uppercase tracking-[0.22em] transition-colors ${
                inSocialView
                  ? 'text-[#29231F]'
                  : 'text-[#332820]/80 hover:text-[#29231F]'
              }`}
            >
              <span>Social Hub</span>
              <ArrowUpRight className="h-3 w-3 opacity-70 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              <span
                className={`absolute inset-x-0 -bottom-0.5 h-px origin-left bg-[#C99C99] transition-transform duration-300 ease-editorial ${
                  inSocialView ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                }`}
              />
            </a>
          </nav>

          {/* Right Utilities */}
          <div className="flex items-center gap-2.5 sm:gap-3">
            {!inSocialView && (
              <button
                type="button"
                onClick={onOpenSavedDrawer}
                className="inline-flex items-center gap-2 border border-[#332820]/20 bg-[#FBF8F3] px-3.5 py-2 text-[10px] font-medium uppercase tracking-[0.2em] text-[#29231F] transition-colors hover:border-[#332820] hover:bg-[#332820] hover:text-[#F5F0E8]"
                aria-label={`Open saved lookbook (${savedCount} saved)`}
              >
                <Heart className={`h-3.5 w-3.5 ${savedCount > 0 ? 'fill-[#C99C99] text-[#C99C99]' : ''}`} />
                <span className="hidden sm:inline">Lookbook</span>
                <span className="tabular-nums">({savedCount})</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => setMobileOpen((o) => !o)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="flex h-9 w-9 items-center justify-center border border-[#332820]/20 bg-[#FBF8F3] text-[#29231F] transition-colors hover:border-[#332820] lg:hidden"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-x-0 top-[64px] z-30 border-b border-[#332820]/15 bg-[#F5F0E8] px-6 py-7 shadow-xl lg:hidden"
          >
            <div className="flex flex-col">
              {NAV_LINKS.map((link, idx) => (
                <button
                  key={link.target}
                  type="button"
                  onClick={() => handleLinkClick(link.target)}
                  className="flex items-center justify-between border-b border-[#332820]/10 py-3.5 text-left"
                >
                  <span className="font-serif text-xl tracking-[0.06em] text-[#29231F]">
                    {link.label}
                  </span>
                  <span className="text-[11px] tracking-[0.2em] text-[#7A6E63]">
                    0{idx + 1}
                  </span>
                </button>
              ))}

              <a
                href="/social"
                onClick={(e) => {
                  e.preventDefault();
                  setMobileOpen(false);
                  onOpenSocial();
                }}
                className="flex items-center justify-between border-b border-[#332820]/10 py-3.5 text-left"
              >
                <span className="font-serif text-xl tracking-[0.06em] text-[#29231F]">
                  Social Hub
                </span>
                <span className="inline-flex items-center gap-1 text-[11px] uppercase tracking-[0.2em] text-[#7A6E63]">
                  /social
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </a>
            </div>

            <p className="mt-5 font-serif text-sm italic text-[#7A6E63]">
              Where Elegance Finds Its Form.
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
