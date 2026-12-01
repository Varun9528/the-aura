import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, Search, SlidersHorizontal, X } from 'lucide-react';
import { CategoryId, CollectionItem, GarmentProduct } from '../types/fashion';
import { ResponsiveImg } from './ResponsiveImg';

interface CatalogSectionProps {
  garments: GarmentProduct[];
  collections: CollectionItem[];
  activeCategory: CategoryId | 'all' | 'new-arrivals';
  onChangeCategory: (category: CategoryId | 'all' | 'new-arrivals') => void;
  onSelectGarment: (garment: GarmentProduct) => void;
  savedIds: string[];
  onToggleSave: (id: string) => void;
}

export const CatalogSection: React.FC<CatalogSectionProps> = ({
  garments,
  collections,
  activeCategory,
  onChangeCategory,
  onSelectGarment,
  savedIds,
  onToggleSave,
}) => {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredGarments = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return garments.filter((item) => {
      if (activeCategory === 'new-arrivals' && !item.isNewArrival) return false;
      if (
        activeCategory !== 'all' &&
        activeCategory !== 'new-arrivals' &&
        item.category !== activeCategory
      ) {
        return false;
      }
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.categoryLabel.toLowerCase().includes(q) ||
        item.fabric.toLowerCase().includes(q) ||
        item.colorName.toLowerCase().includes(q)
      );
    });
  }, [garments, activeCategory, searchQuery]);

  const filterTabs: Array<{ id: CategoryId | 'all' | 'new-arrivals'; label: string }> = [
    { id: 'all', label: `All Pieces (${garments.length})` },
    { id: 'new-arrivals', label: 'New Arrivals' },
    ...collections.map((c) => ({ id: c.id, label: c.title })),
  ];

  return (
    <section
      id="new-arrivals"
      className="relative border-t border-[#332820]/10 bg-[#FBF8F3] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <span className="text-[10px] font-medium uppercase tracking-[0.3em] text-[#7A6E63]">
              Seasonal Wardrobe · Demonstration Edit
            </span>
            <h2 className="mt-2 font-serif text-4xl font-normal tracking-[0.02em] text-[#29231F] sm:text-5xl">
              New Arrivals &amp; Curated Edit
            </h2>
          </div>

          {/* Search Input */}
          <div className="relative w-full max-w-sm">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#7A6E63]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search silk, saree, linen, rose..."
              aria-label="Search garments by name, fabric, or shade"
              className="w-full border border-[#332820]/18 bg-[#F5F0E8] py-2.5 pl-10 pr-9 text-xs text-[#29231F] placeholder-[#7A6E63] transition-colors focus:border-[#332820] focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#7A6E63] hover:text-[#29231F]"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Category Filter Strip */}
        <div className="no-scrollbar mb-10 flex items-center gap-2 overflow-x-auto border-y border-[#332820]/10 py-4">
          <SlidersHorizontal className="mr-1 hidden h-3.5 w-3.5 shrink-0 text-[#7A6E63] sm:block" />
          {filterTabs.map((tab) => {
            const active = activeCategory === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => onChangeCategory(tab.id)}
                className={`shrink-0 border px-4 py-2 text-[10px] font-medium uppercase tracking-[0.2em] transition-colors ${
                  active
                    ? 'border-[#332820] bg-[#332820] text-[#F5F0E8]'
                    : 'border-[#332820]/15 bg-[#F5F0E8]/60 text-[#332820] hover:border-[#332820]/45'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Product Grid */}
        {filteredGarments.length === 0 ? (
          <div className="border border-[#332820]/12 bg-[#F5F0E8] px-6 py-16 text-center">
            <p className="font-serif text-2xl text-[#29231F]">
              No garments matched your current filter.
            </p>
            <button
              type="button"
              onClick={() => {
                onChangeCategory('all');
                setSearchQuery('');
              }}
              className="mt-5 border border-[#332820] px-6 py-2.5 text-[10px] font-medium uppercase tracking-[0.22em] text-[#29231F] transition-colors hover:bg-[#332820] hover:text-[#F5F0E8]"
            >
              Reset Filter
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredGarments.map((item, idx) => {
              const isSaved = savedIds.includes(item.id);
              return (
                <motion.article
                  key={item.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{
                    duration: 0.5,
                    delay: (idx % 4) * 0.04,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="group flex flex-col"
                >
                  <div className="relative overflow-hidden bg-[#EDE4D5]">
                    <button
                      type="button"
                      onClick={() => onSelectGarment(item)}
                      className="block w-full text-left focus:outline-none"
                      aria-label={`Inspect ${item.name}`}
                    >
                      <ResponsiveImg
                        srcPath={item.image}
                        sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 23vw"
                        width={480}
                        height={640}
                        alt={`${item.name} in ${item.colorName}`}
                        className="aspect-[3/4] w-full object-cover object-top transition-transform duration-700 ease-editorial group-hover:scale-[1.035]"
                      />
                    </button>

                    {item.isNewArrival && (
                      <span className="pointer-events-none absolute left-3 top-3 bg-[#F5F0E8]/92 px-2.5 py-1 text-[9px] font-medium uppercase tracking-[0.22em] text-[#29231F]">
                        New Arrival
                      </span>
                    )}

                    <button
                      type="button"
                      onClick={() => onToggleSave(item.id)}
                      aria-label={isSaved ? `Remove ${item.name} from lookbook` : `Save ${item.name} to lookbook`}
                      className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center bg-[#F5F0E8]/92 text-[#29231F] transition-colors hover:bg-[#332820] hover:text-[#F5F0E8]"
                    >
                      <Heart
                        className={`h-3.5 w-3.5 ${isSaved ? 'fill-[#C99C99] text-[#C99C99]' : ''}`}
                      />
                    </button>

                    <div className="pointer-events-none absolute inset-x-3 bottom-3 flex justify-center opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                      <span className="w-full bg-[#332820]/90 py-2 text-center text-[10px] font-medium uppercase tracking-[0.22em] text-[#F5F0E8]">
                        View Garment Details
                      </span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectGarment(item)}
                    className="mt-4 flex flex-1 flex-col text-left focus:outline-none"
                  >
                    <div className="flex items-center justify-between gap-2 text-[10px] uppercase tracking-[0.2em] text-[#7A6E63]">
                      <span>{item.categoryLabel}</span>
                      <span className="inline-flex items-center gap-1.5">
                        <span
                          className="inline-block h-2.5 w-2.5 rounded-full border border-[#332820]/20"
                          style={{ backgroundColor: item.colorHex }}
                          aria-hidden="true"
                        />
                        {item.colorName}
                      </span>
                    </div>

                    <h3 className="mt-1.5 font-serif text-xl font-normal text-[#29231F] transition-colors group-hover:text-[#7A6E63]">
                      {item.name}
                    </h3>

                    <p className="mt-1 text-xs text-[#7A6E63]">{item.fabric}</p>

                    <div className="mt-3 flex flex-wrap gap-1.5 border-t border-[#332820]/10 pt-2.5">
                      {item.sizes.map((size) => (
                        <span
                          key={size}
                          className="text-[10px] uppercase tracking-[0.14em] text-[#7A6E63]"
                        >
                          {size}
                        </span>
                      ))}
                    </div>
                  </button>
                </motion.article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};
