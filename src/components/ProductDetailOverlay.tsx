import React, { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowUpRight, Check, ChevronLeft, ChevronRight, Heart } from 'lucide-react';
import { GarmentProduct } from '../types/fashion';
import { ProductImageGallery } from './ProductImageGallery';
import { ResponsiveImg } from './ResponsiveImg';

interface ProductDetailOverlayProps {
  garment: GarmentProduct;
  allGarments: GarmentProduct[];
  isSaved: boolean;
  onToggleSave: (id: string) => void;
  onClose: () => void;
  onSelectGarment: (garment: GarmentProduct) => void;
  onOpenSocial: () => void;
}

export const ProductDetailOverlay: React.FC<ProductDetailOverlayProps> = ({
  garment,
  allGarments,
  isSaved,
  onToggleSave,
  onClose,
  onSelectGarment,
  onOpenSocial,
}) => {
  const [selectedSize, setSelectedSize] = useState<string>(garment.sizes[0] ?? 'M');
  const [activeGalleryIdx, setActiveGalleryIdx] = useState(0);
  const [inquiryNoted, setInquiryNoted] = useState(false);

  useEffect(() => {
    setSelectedSize(garment.sizes[Math.min(1, garment.sizes.length - 1)] ?? garment.sizes[0]);
    setActiveGalleryIdx(0);
    setInquiryNoted(false);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [garment.id, garment.sizes]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  const handleAdjacent = (dir: -1 | 1) => {
    const idx = allGarments.findIndex((g) => g.id === garment.id);
    if (idx === -1) return;
    const nextIdx = (idx + dir + allGarments.length) % allGarments.length;
    onSelectGarment(allGarments[nextIdx]);
  };

  const relatedGarments = useMemo(() => {
    const sameCategory = allGarments.filter(
      (g) => g.id !== garment.id && g.category === garment.category
    );
    const others = allGarments.filter(
      (g) => g.id !== garment.id && g.category !== garment.category
    );
    return [...sameCategory, ...others].slice(0, 4);
  }, [allGarments, garment.id, garment.category]);

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label={`${garment.name} garment details`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      className="min-h-screen w-full bg-[#F5F0E8] pt-24 pb-20 text-[#29231F]"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Top Utility Bar */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-[#332820]/12 pb-4">
          <button
            type="button"
            onClick={onClose}
            className="group inline-flex items-center gap-2.5 border border-[#332820]/25 bg-[#FBF8F3] px-4 py-2 text-[10px] font-medium uppercase tracking-[0.22em] text-[#29231F] transition-colors hover:border-[#332820] hover:bg-[#332820] hover:text-[#F5F0E8]"
          >
            <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5" />
            <span>Return to Boutique</span>
          </button>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => handleAdjacent(-1)}
              aria-label="Previous garment"
              className="flex h-9 w-9 items-center justify-center border border-[#332820]/20 bg-[#FBF8F3] text-[#29231F] transition-colors hover:border-[#332820]"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <span className="px-2 text-[10px] font-medium uppercase tracking-[0.22em] text-[#7A6E63]">
              {garment.id} · {garment.categoryLabel}
            </span>
            <button
              type="button"
              onClick={() => handleAdjacent(1)}
              aria-label="Next garment"
              className="flex h-9 w-9 items-center justify-center border border-[#332820]/20 bg-[#FBF8F3] text-[#29231F] transition-colors hover:border-[#332820]"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Two-Column Editorial Garment Showcase */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-6">
            <ProductImageGallery
              images={garment.galleryImages}
              activeIndex={activeGalleryIdx}
              onChangeIndex={setActiveGalleryIdx}
              productName={garment.name}
            />
          </div>

          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <span className="text-[10px] font-medium uppercase tracking-[0.28em] text-[#7A6E63]">
                THE AURA · {garment.categoryLabel}
              </span>

              <h1 className="mt-2 font-serif text-4xl font-normal leading-[1.05] text-[#29231F] sm:text-5xl">
                {garment.name}
              </h1>

              <p className="mt-2 font-serif text-xl italic text-[#7A6E63]">
                {garment.subtitle}
              </p>

              <p className="mt-6 max-w-xl text-sm leading-relaxed text-[#332820]/85 sm:text-[15px]">
                {garment.description}
              </p>

              {/* Garment Specifications */}
              <div className="mt-8 divide-y divide-[#332820]/10 border-y border-[#332820]/14">
                <div className="flex items-baseline justify-between gap-4 py-3.5 text-xs">
                  <span className="uppercase tracking-[0.2em] text-[#7A6E63]">Fabric</span>
                  <span className="text-right font-medium text-[#29231F]">{garment.fabric}</span>
                </div>
                <div className="flex items-baseline justify-between gap-4 py-3.5 text-xs">
                  <span className="uppercase tracking-[0.2em] text-[#7A6E63]">Silhouette / Fit</span>
                  <span className="text-right font-medium text-[#29231F]">{garment.fit}</span>
                </div>
                <div className="flex items-center justify-between gap-4 py-3.5 text-xs">
                  <span className="uppercase tracking-[0.2em] text-[#7A6E63]">Colour</span>
                  <span className="inline-flex items-center gap-2 font-medium text-[#29231F]">
                    <span
                      className="inline-block h-3.5 w-3.5 rounded-full border border-[#332820]/25"
                      style={{ backgroundColor: garment.colorHex }}
                      aria-hidden="true"
                    />
                    {garment.colorName}
                  </span>
                </div>
                <div className="flex items-baseline justify-between gap-4 py-3.5 text-xs">
                  <span className="uppercase tracking-[0.2em] text-[#7A6E63]">Occasion</span>
                  <span className="text-right font-medium text-[#29231F]">{garment.occasion}</span>
                </div>
                <div className="flex items-baseline justify-between gap-4 py-3.5 text-xs">
                  <span className="uppercase tracking-[0.2em] text-[#7A6E63]">Care</span>
                  <span className="text-right font-medium text-[#29231F]">{garment.careNote}</span>
                </div>
              </div>

              {/* Size Selector */}
              <div className="mt-7">
                <div className="flex items-center justify-between text-[10px] font-medium uppercase tracking-[0.22em] text-[#7A6E63]">
                  <span>Available Sizes</span>
                  <span className="text-[#29231F]">Selected: {selectedSize}</span>
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  {garment.sizes.map((size) => {
                    const active = selectedSize === size;
                    return (
                      <button
                        key={size}
                        type="button"
                        onClick={() => setSelectedSize(size)}
                        className={`min-w-[54px] border px-4 py-2.5 text-xs font-medium tracking-[0.14em] transition-colors ${
                          active
                            ? 'border-[#332820] bg-[#332820] text-[#F5F0E8]'
                            : 'border-[#332820]/20 bg-[#FBF8F3] text-[#29231F] hover:border-[#332820]'
                        }`}
                      >
                        {size}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Actions */}
              <div className="mt-8 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => onToggleSave(garment.id)}
                  className={`inline-flex flex-1 items-center justify-center gap-2.5 border px-6 py-4 text-[11px] font-medium uppercase tracking-[0.22em] transition-colors sm:flex-none ${
                    isSaved
                      ? 'border-[#332820] bg-[#332820] text-[#F5F0E8]'
                      : 'border-[#332820] bg-[#332820] text-[#F5F0E8] hover:bg-[#29231F]'
                  }`}
                >
                  <Heart
                    className={`h-3.5 w-3.5 ${isSaved ? 'fill-[#C99C99] text-[#C99C99]' : ''}`}
                  />
                  <span>{isSaved ? 'Saved in Lookbook' : 'Save to Lookbook'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setInquiryNoted(true)}
                  className="inline-flex items-center justify-center gap-2 border border-[#332820]/30 bg-[#FBF8F3] px-6 py-4 text-[11px] font-medium uppercase tracking-[0.2em] text-[#29231F] transition-colors hover:border-[#332820]"
                >
                  {inquiryNoted ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#332820]" />
                      <span>Size {selectedSize} Noted</span>
                    </>
                  ) : (
                    <span>Request Styling Note</span>
                  )}
                </button>
              </div>

              {inquiryNoted && (
                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border border-[#D8C5A5] bg-[#FBF8F3] px-4 py-3 text-xs text-[#332820]">
                  <span>
                    Noted {garment.name} ({selectedSize}). Reach our boutique concierge via the
                    Social Hub once channels are active.
                  </span>
                  <button
                    type="button"
                    onClick={onOpenSocial}
                    className="inline-flex items-center gap-1 text-[10px] font-medium uppercase tracking-[0.2em] underline underline-offset-4"
                  >
                    <span>Social Hub</span>
                    <ArrowUpRight className="h-3 w-3" />
                  </button>
                </div>
              )}
            </div>

            {/* Styling Note Box */}
            <div className="mt-8 border-l-2 border-[#C99C99] bg-[#FBF8F3] p-5">
              <span className="text-[10px] font-medium uppercase tracking-[0.24em] text-[#7A6E63]">
                Boutique Styling Note
              </span>
              <p className="mt-1.5 font-serif text-lg italic text-[#29231F]">
                {garment.stylingNote}
              </p>
            </div>
          </div>
        </div>

        {/* Related Silhouettes */}
        <div className="mt-20 border-t border-[#332820]/12 pt-12">
          <div className="mb-8 flex items-end justify-between">
            <div>
              <span className="text-[10px] font-medium uppercase tracking-[0.28em] text-[#7A6E63]">
                Continue Exploring
              </span>
              <h2 className="mt-1 font-serif text-3xl font-normal text-[#29231F]">
                Complementary Silhouettes
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-5 sm:gap-6 lg:grid-cols-4">
            {relatedGarments.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectGarment(item)}
                className="group text-left focus:outline-none"
              >
                <div className="overflow-hidden bg-[#EDE4D5]">
                  <ResponsiveImg
                    srcPath={item.image}
                    sizes="(max-width: 640px) 45vw, 22vw"
                    width={480}
                    height={640}
                    alt={item.name}
                    className="aspect-[3/4] w-full object-cover object-top transition-transform duration-700 ease-editorial group-hover:scale-[1.035]"
                  />
                </div>
                <span className="mt-3 block text-[10px] uppercase tracking-[0.2em] text-[#7A6E63]">
                  {item.categoryLabel}
                </span>
                <h3 className="mt-1 font-serif text-lg text-[#29231F]">{item.name}</h3>
              </button>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
};
