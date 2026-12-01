import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { GarmentProduct } from '../types/fashion';
import { ResponsiveImg } from './ResponsiveImg';

interface SignatureEditorialSectionProps {
  featuredGarment: GarmentProduct;
  onExploreSarees: () => void;
  onInspectFeatured: (garment: GarmentProduct) => void;
}

export const SignatureEditorialSection: React.FC<SignatureEditorialSectionProps> = ({
  featuredGarment,
  onExploreSarees,
  onInspectFeatured,
}) => {
  return (
    <section
      id="signature-edit"
      className="relative overflow-hidden border-t border-[#332820]/10 bg-[#EDE4D5]/55 py-20 sm:py-28"
    >
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16 lg:px-12">
        {/* Asymmetric Campaign Photography */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-6"
        >
          <div className="relative bg-[#D8C5A5]/30 p-3 sm:p-5">
            <ResponsiveImg
              srcPath="/images/aura/signature-edit-1000.webp"
              preferFull={true}
              sizes="(max-width: 1024px) 92vw, 46vw"
              width={900}
              height={1200}
              alt="THE AURA Signature Edit — Espresso-bronze handloom silk drape in sunlit limestone courtyard"
              className="aspect-[3/4] w-full object-cover object-top"
            />
          </div>
        </motion.div>

        {/* Editorial Copy & Campaign Statement */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.75, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-6"
        >
          <span className="text-[10px] font-medium uppercase tracking-[0.32em] text-[#7A6E63]">
            Signature Edit · Campaign Study
          </span>

          <h2 className="mt-4 font-serif text-4xl font-normal leading-[1.06] tracking-[0.02em] text-[#29231F] sm:text-5xl lg:text-[3.35rem]">
            Draped in Quiet Radiance, Tailored for Motion.
          </h2>

          <p className="mt-6 font-serif text-xl italic leading-relaxed text-[#332820] sm:text-2xl">
            &ldquo;True poise never announces itself; it moves through a room in the natural fall
            of silk, linen, and handloom thread.&rdquo;
          </p>

          <p className="mt-5 max-w-lg text-sm leading-relaxed text-[#332820]/80 sm:text-[15px]">
            Our Signature Edit pairs architectural restraint with luminous textures—champagne bias
            satins, antique zari weaves, and soft dusty-rose layers chosen to hold their presence
            across seasons rather than fleeting trends.
          </p>

          <div className="mt-8 grid max-w-md grid-cols-2 gap-6 border-y border-[#332820]/14 py-5">
            <div>
              <span className="block font-serif text-2xl text-[#29231F]">Silk &amp; Handloom</span>
              <span className="mt-1 block text-[11px] uppercase tracking-[0.18em] text-[#7A6E63]">
                Luminous Textures
              </span>
            </div>
            <div>
              <span className="block font-serif text-2xl text-[#29231F]">Measured Fit</span>
              <span className="mt-1 block text-[11px] uppercase tracking-[0.18em] text-[#7A6E63]">
                Day to Evening
              </span>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onExploreSarees}
              className="group inline-flex items-center gap-3 bg-[#332820] px-7 py-4 text-[11px] font-medium uppercase tracking-[0.22em] text-[#F5F0E8] transition-colors hover:bg-[#29231F]"
            >
              <span>Browse Heritage Sarees</span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
            </button>

            <button
              type="button"
              onClick={() => onInspectFeatured(featuredGarment)}
              className="border border-[#332820]/30 px-6 py-4 text-[11px] font-medium uppercase tracking-[0.2em] text-[#29231F] transition-colors hover:border-[#332820] hover:bg-[#FBF8F3]"
            >
              Inspect {featuredGarment.name}
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
