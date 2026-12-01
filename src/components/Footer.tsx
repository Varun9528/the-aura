import React, { useState } from 'react';
import { ArrowUp, ArrowUpRight, Check } from 'lucide-react';
import { COLLECTIONS } from '../data/catalog';
import { CategoryId } from '../types/fashion';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
  onSelectCollection: (category: CategoryId) => void;
  onOpenSocial: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onNavigate,
  onSelectCollection,
  onOpenSocial,
}) => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleDispatch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="border-t border-[#332820]/12 bg-[#332820] py-16 text-[#F5F0E8] sm:py-20">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          {/* Brand Column & Newsletter Preview */}
          <div className="md:col-span-5">
            <div className="flex flex-col items-start">
              <span className="font-serif text-2xl font-normal tracking-[0.26em] text-[#F5F0E8]">
                THE AURA
              </span>
              <span className="mt-1 text-[9px] font-medium uppercase tracking-[0.34em] text-[#D8C5A5]">
                Women&apos;s Boutique
              </span>
            </div>

            <p className="mt-4 max-w-sm font-serif text-lg italic text-[#D8C5A5]">
              Where Elegance Finds Its Form.
            </p>

            <p className="mt-3 max-w-sm text-xs leading-relaxed text-[#F5F0E8]/75">
              Curated women&apos;s fashion showroom featuring seasonal edits across Ethnic Wear,
              Sarees, Dresses, Co-ord Sets, Kurtis, and Festive Couture. Demonstration showcase.
            </p>

            {/* Boutique Dispatch Input (Local Frontend Preview) */}
            <form onSubmit={handleDispatch} className="mt-6 max-w-sm">
              <label
                htmlFor="aura-dispatch-email"
                className="block text-[10px] font-medium uppercase tracking-[0.24em] text-[#D8C5A5]"
              >
                Seasonal Lookbook Dispatch
              </label>
              <div className="mt-2.5 flex border border-[#F5F0E8]/25 bg-[#29231F]/60">
                <input
                  id="aura-dispatch-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="w-full bg-transparent px-4 py-2.5 text-xs text-[#F5F0E8] placeholder-[#F5F0E8]/45 focus:outline-none"
                />
                <button
                  type="submit"
                  className="shrink-0 bg-[#D8C5A5] px-4 py-2.5 text-[10px] font-medium uppercase tracking-[0.2em] text-[#29231F] transition-colors hover:bg-[#F5F0E8]"
                >
                  {subscribed ? <Check className="h-3.5 w-3.5" /> : 'Join'}
                </button>
              </div>
              {subscribed && (
                <p className="mt-2 text-[11px] text-[#D8C5A5]">
                  Preview preference noted for this session.
                </p>
              )}
            </form>
          </div>

          {/* Quick Navigation */}
          <div className="md:col-span-2">
            <span className="text-[10px] font-medium uppercase tracking-[0.24em] text-[#D8C5A5]">
              Boutique
            </span>
            <ul className="mt-4 space-y-2.5 text-xs text-[#F5F0E8]/80">
              {[
                { label: 'Home Campaign', id: 'hero' },
                { label: 'Collections', id: 'collections' },
                { label: 'New Arrivals', id: 'new-arrivals' },
                { label: 'Signature Edit', id: 'signature-edit' },
                { label: 'Our Story', id: 'our-story' },
              ].map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate(item.id)}
                    className="transition-colors hover:text-[#D8C5A5]"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div className="md:col-span-3">
            <span className="text-[10px] font-medium uppercase tracking-[0.24em] text-[#D8C5A5]">
              Collections
            </span>
            <div className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5 text-xs text-[#F5F0E8]/80">
              {COLLECTIONS.map((col) => (
                <button
                  key={col.id}
                  type="button"
                  onClick={() => onSelectCollection(col.id)}
                  className="text-left transition-colors hover:text-[#D8C5A5]"
                >
                  {col.title}
                </button>
              ))}
            </div>
          </div>

          {/* Contact & Social Hub Placeholders */}
          <div className="md:col-span-2">
            <span className="text-[10px] font-medium uppercase tracking-[0.24em] text-[#D8C5A5]">
              Concierge &amp; Social
            </span>
            <div className="mt-4 space-y-3 text-xs text-[#F5F0E8]/80">
              <p className="leading-relaxed text-[#F5F0E8]/70">
                Boutique Address &amp; Private Appointment Hours — To Be Announced
              </p>
              <a
                href="/social"
                onClick={(e) => {
                  e.preventDefault();
                  onOpenSocial();
                }}
                className="inline-flex items-center gap-1.5 border border-[#D8C5A5]/45 px-3.5 py-2 text-[10px] font-medium uppercase tracking-[0.2em] text-[#F5F0E8] transition-colors hover:bg-[#D8C5A5] hover:text-[#29231F]"
              >
                <span>Social Hub</span>
                <ArrowUpRight className="h-3 w-3" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-[#F5F0E8]/15 pt-6 sm:flex-row sm:items-center">
          <span className="text-[10px] uppercase tracking-[0.22em] text-[#F5F0E8]/65">
            © 2026 THE AURA · Women&apos;s Boutique · All Rights Reserved
          </span>

          <button
            type="button"
            onClick={() => onNavigate('hero')}
            className="inline-flex items-center gap-2 border border-[#F5F0E8]/25 px-4 py-2 text-[10px] font-medium uppercase tracking-[0.2em] text-[#F5F0E8] transition-colors hover:border-[#D8C5A5] hover:text-[#D8C5A5]"
          >
            <span>Back to Top</span>
            <ArrowUp className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
};
