import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { ResponsiveImg } from './ResponsiveImg';

interface HeroSectionProps {
  onExplore: () => void;
  onViewSignature: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onExplore,
  onViewSignature,
}) => {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', '8%']);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.08]);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative flex min-h-[92vh] w-full items-end overflow-hidden bg-[#EDE4D5] pt-24 pb-12 sm:min-h-screen sm:items-center sm:pt-28 sm:pb-16"
    >
      {/* Full-Width Editorial Campaign Image */}
      <motion.div
        style={{ y: imageY, scale: imageScale }}
        className="pointer-events-none absolute inset-0"
      >
        <ResponsiveImg
          srcPath="/images/aura/hero-campaign-1600.webp"
          preferFull={true}
          sizes="100vw"
          width={1600}
          height={900}
          loading="eager"
          fetchPriority="high"
          decoding="sync"
          alt="THE AURA editorial campaign — model in champagne bias-cut silk dress inside sunlit limestone atelier"
          className="h-full w-full object-cover object-[56%_18%] sm:object-[64%_22%]"
        />
      </motion.div>

      {/* Editorial Scrims for Legible Ivory/Espresso Typography */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#F5F0E8] via-[#F5F0E8]/90 via-[44%] to-transparent sm:bg-gradient-to-r sm:from-[#F5F0E8]/96 sm:via-[#F5F0E8]/80 sm:via-[42%] sm:to-transparent"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="max-w-xl">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="mb-5 inline-flex items-center gap-3 border-b border-[#332820]/25 pb-2"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#C99C99]" />
            <span className="text-[10px] font-medium uppercase tracking-[0.32em] text-[#332820]">
              Women&apos;s Fashion Boutique
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="font-serif text-[clamp(3rem,7.2vw,6rem)] font-normal leading-[0.94] tracking-[0.06em] text-[#29231F]"
          >
            THE AURA
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="mt-4 font-serif text-2xl italic leading-snug text-[#332820] sm:text-3xl"
          >
            Where Elegance Finds Its Form.
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="mt-4 max-w-md text-sm leading-relaxed text-[#332820]/85 sm:text-[15px]"
          >
            An intimate edit of handloom sarees, bias-cut silk dresses, tailored linen co-ords,
            and contemporary ethnic silhouettes composed for quiet confidence.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <button
              type="button"
              onClick={onExplore}
              className="group inline-flex items-center gap-3 bg-[#332820] px-7 py-4 text-[11px] font-medium uppercase tracking-[0.24em] text-[#F5F0E8] transition-colors duration-300 hover:bg-[#29231F]"
            >
              <span>Explore The Collection</span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
            </button>

            <button
              type="button"
              onClick={onViewSignature}
              className="border border-[#332820]/30 bg-[#FBF8F3]/80 px-6 py-4 text-[11px] font-medium uppercase tracking-[0.22em] text-[#29231F] transition-colors duration-300 hover:border-[#332820] hover:bg-[#FBF8F3]"
            >
              Signature Edit
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
