import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Trash2, X } from 'lucide-react';
import { GarmentProduct } from '../types/fashion';
import { ResponsiveImg } from './ResponsiveImg';

interface SavedLookbookDrawerProps {
  open: boolean;
  savedGarments: GarmentProduct[];
  onClose: () => void;
  onSelectGarment: (garment: GarmentProduct) => void;
  onRemoveGarment: (id: string) => void;
  onOpenSocial: () => void;
}

export const SavedLookbookDrawer: React.FC<SavedLookbookDrawerProps> = ({
  open,
  savedGarments,
  onClose,
  onSelectGarment,
  onRemoveGarment,
  onOpenSocial,
}) => {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true" aria-label="Saved Lookbook">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#29231F]/45"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex h-full w-full max-w-md flex-col border-l border-[#332820]/15 bg-[#F5F0E8] text-[#29231F]"
          >
            <div className="flex items-center justify-between border-b border-[#332820]/12 px-6 py-5">
              <div>
                <span className="text-[10px] font-medium uppercase tracking-[0.26em] text-[#7A6E63]">
                  Personal Edit
                </span>
                <h2 className="mt-0.5 font-serif text-2xl font-normal text-[#29231F]">
                  Saved Lookbook ({savedGarments.length})
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close lookbook drawer"
                className="flex h-9 w-9 items-center justify-center border border-[#332820]/20 bg-[#FBF8F3] text-[#29231F] transition-colors hover:border-[#332820]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-6">
              {savedGarments.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <p className="font-serif text-2xl text-[#29231F]">Your lookbook is empty.</p>
                  <p className="mt-2 max-w-xs text-xs leading-relaxed text-[#7A6E63]">
                    Select the heart icon on any silhouette to curate your personal wardrobe edit.
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {savedGarments.map((item) => (
                    <div
                      key={item.id}
                      className="flex gap-4 border-b border-[#332820]/10 pb-4"
                    >
                      <button
                        type="button"
                        onClick={() => {
                          onClose();
                          onSelectGarment(item);
                        }}
                        className="h-24 w-[72px] shrink-0 overflow-hidden bg-[#EDE4D5]"
                      >
                        <ResponsiveImg
                          srcPath={item.image}
                          sizes="72px"
                          width={180}
                          height={240}
                          alt={item.name}
                          className="h-full w-full object-cover object-top"
                        />
                      </button>

                      <div className="flex flex-1 flex-col justify-between">
                        <div>
                          <span className="text-[10px] uppercase tracking-[0.18em] text-[#7A6E63]">
                            {item.categoryLabel}
                          </span>
                          <button
                            type="button"
                            onClick={() => {
                              onClose();
                              onSelectGarment(item);
                            }}
                            className="mt-0.5 block text-left font-serif text-lg text-[#29231F] hover:underline"
                          >
                            {item.name}
                          </button>
                          <span className="text-xs text-[#7A6E63]">{item.colorName}</span>
                        </div>

                        <div className="flex items-center justify-between pt-2">
                          <button
                            type="button"
                            onClick={() => {
                              onClose();
                              onSelectGarment(item);
                            }}
                            className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#29231F] underline underline-offset-4"
                          >
                            Inspect
                          </button>
                          <button
                            type="button"
                            onClick={() => onRemoveGarment(item.id)}
                            aria-label={`Remove ${item.name}`}
                            className="text-[#7A6E63] transition-colors hover:text-[#29231F]"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="border-t border-[#332820]/12 bg-[#FBF8F3] px-6 py-5">
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenSocial();
                }}
                className="flex w-full items-center justify-center gap-2 bg-[#332820] px-6 py-3.5 text-[11px] font-medium uppercase tracking-[0.22em] text-[#F5F0E8] transition-colors hover:bg-[#29231F]"
              >
                <span>Connect via Social Hub</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
};
