import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { CategoryId, CollectionItem } from '../types/fashion';
import { ResponsiveImg } from './ResponsiveImg';

interface CollectionsSectionProps {
  collections: CollectionItem[];
  onSelectCollection: (category: CategoryId) => void;
}

const GRID_LAYOUTS: Record<
  CategoryId,
  { wrapper: string; aspect: string; preferFull?: boolean }
> = {
  dresses: {
    wrapper: 'md:col-span-6 lg:col-span-5',
    aspect: 'aspect-[3/4]',
    preferFull: true,
  },
  sarees: {
    wrapper: 'md:col-span-6 lg:col-span-4 lg:mt-12',
    aspect: 'aspect-[3/4]',
    preferFull: true,
  },
  'ethnic-wear': {
    wrapper: 'md:col-span-6 lg:col-span-3',
    aspect: 'aspect-[3/4]',
  },
  'western-wear': {
    wrapper: 'md:col-span-6 lg:col-span-3 lg:-mt-8',
    aspect: 'aspect-[3/4]',
  },
  'co-ord-sets': {
    wrapper: 'md:col-span-6 lg:col-span-5',
    aspect: 'aspect-[3/4]',
    preferFull: true,
  },
  kurtis: {
    wrapper: 'md:col-span-6 lg:col-span-4 lg:mt-6',
    aspect: 'aspect-[3/4]',
  },
  'party-wear': {
    wrapper: 'md:col-span-6 lg:col-span-6',
    aspect: 'aspect-[4/3]',
    preferFull: true,
  },
  'festive-edit': {
    wrapper: 'md:col-span-6 lg:col-span-6',
    aspect: 'aspect-[4/3]',
    preferFull: true,
  },
};

export const CollectionsSection: React.FC<CollectionsSectionProps> = ({
  collections,
  onSelectCollection,
}) => {
  return (
    <section
      id="collections"
      className="relative border-t border-[#332820]/10 bg-[#F5F0E8] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="mb-12 flex flex-col justify-between gap-6 border-b border-[#332820]/12 pb-8 md:flex-row md:items-end">
          <div>
            <span className="text-[10px] font-medium uppercase tracking-[0.3em] text-[#7A6E63]">
              Curated Chapters · 08 Categories
            </span>
            <h2 className="mt-2 font-serif text-4xl font-normal tracking-[0.02em] text-[#29231F] sm:text-5xl">
              The Collections
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#7A6E63]">
            Select any chapter to filter the boutique wardrobe—spanning heritage handloom sarees,
            tailored workwear, sunlit linen co-ords, and evening couture.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-x-6 gap-y-10 md:grid-cols-12 lg:gap-x-8 lg:gap-y-12">
          {collections.map((col, idx) => {
            const layout = GRID_LAYOUTS[col.id];
            return (
              <motion.article
                key={col.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{
                  duration: 0.6,
                  delay: (idx % 3) * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={layout.wrapper}
              >
                <button
                  type="button"
                  onClick={() => onSelectCollection(col.id)}
                  className="group block w-full text-left focus:outline-none"
                >
                  <div className="relative overflow-hidden bg-[#EDE4D5]">
                    <ResponsiveImg
                      srcPath={col.image}
                      preferFull={layout.preferFull}
                      sizes="(max-width: 768px) 92vw, (max-width: 1200px) 45vw, 35vw"
                      width={900}
                      height={1200}
                      alt={`${col.title} — ${col.subtitle}`}
                      className={`${layout.aspect} w-full object-cover object-top transition-transform duration-700 ease-editorial group-hover:scale-[1.035]`}
                    />
                    <span className="pointer-events-none absolute bottom-3 right-3 flex h-9 w-9 items-center justify-center bg-[#F5F0E8]/92 text-[#29231F] opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>

                  <div className="mt-4 flex items-baseline justify-between gap-4 border-b border-[#332820]/12 pb-3 transition-colors group-hover:border-[#332820]/40">
                    <div>
                      <span className="text-[10px] font-medium uppercase tracking-[0.24em] text-[#7A6E63]">
                        0{idx + 1} · {col.subtitle}
                      </span>
                      <h3 className="mt-1 font-serif text-2xl font-normal tracking-[0.02em] text-[#29231F]">
                        {col.title}
                      </h3>
                    </div>
                    <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#332820] opacity-75 transition-opacity group-hover:opacity-100">
                      Explore
                    </span>
                  </div>

                  <p className="mt-2.5 text-xs leading-relaxed text-[#7A6E63]">
                    {col.editorialNote}
                  </p>
                </button>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
