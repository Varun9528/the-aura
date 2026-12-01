import React from 'react';
import { motion } from 'framer-motion';
import { ResponsiveImg } from './ResponsiveImg';

export const OurStorySection: React.FC = () => {
  return (
    <section
      id="our-story"
      className="relative border-t border-[#332820]/10 bg-[#F5F0E8] py-20 sm:py-28"
    >
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16 lg:px-12">
        {/* Story Copy */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="order-2 lg:order-1 lg:col-span-7"
        >
          <span className="text-[10px] font-medium uppercase tracking-[0.32em] text-[#7A6E63]">
            Our Story · Boutique Philosophy
          </span>

          <h2 className="mt-3 font-serif text-4xl font-normal leading-[1.08] tracking-[0.02em] text-[#29231F] sm:text-5xl">
            Curated Around Form, Touch, and Feminine Poise.
          </h2>

          <p className="mt-5 max-w-xl text-sm leading-relaxed text-[#332820]/85 sm:text-[15px]">
            THE AURA was conceived as a calm dressing space—a women&apos;s boutique where each
            garment earns its place on the rail through proportion, drape, and enduring wearability.
            From understated cotton kurtis and tailored linen separates to ceremonial sarees and
            evening silhouettes, every piece is selected to feel personal the moment it is worn.
          </p>

          <div className="mt-10 grid grid-cols-1 gap-6 border-t border-[#332820]/12 pt-8 sm:grid-cols-3">
            {[
              {
                num: '01',
                title: 'Editorial Selection',
                desc: 'Eight cohesive chapters curated so ethnic heritage and modern tailoring live side by side.',
              },
              {
                num: '02',
                title: 'Tactile Fabrics',
                desc: 'Emphasis on mulberry silk, crisp cotton poplin, handloom weaves, and fluid georgette.',
              },
              {
                num: '03',
                title: 'Considered Styling',
                desc: 'Thoughtful silhouette pairings and sizing guidance tailored to real occasions.',
              },
            ].map((item) => (
              <div key={item.num}>
                <span className="text-[10px] font-medium uppercase tracking-[0.26em] text-[#C99C99]">
                  {item.num}
                </span>
                <h3 className="mt-2 font-serif text-xl font-normal text-[#29231F]">
                  {item.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#7A6E63]">{item.desc}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Atelier Image */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="order-1 lg:order-2 lg:col-span-5"
        >
          <div className="relative bg-[#EDE4D5] p-3 sm:p-4">
            <ResponsiveImg
              srcPath="/images/aura/our-story-1000.webp"
              preferFull={true}
              sizes="(max-width: 1024px) 92vw, 38vw"
              width={900}
              height={1200}
              alt="THE AURA boutique atelier rail with silk gowns, tailored linen blazer, and fabric swatches"
              className="aspect-[3/4] w-full object-cover object-center"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
};
