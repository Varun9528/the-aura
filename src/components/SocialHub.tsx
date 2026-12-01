import React from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowUpRight, Lock } from 'lucide-react';
import {
  BOUTIQUE_SOCIAL_INFO,
  socialLinks,
  SocialLinkItem,
} from '../data/socialLinks';
import { SocialPlatformIcon } from './SocialIcons';
import { ResponsiveImg } from './ResponsiveImg';

interface SocialHubProps {
  onBackToBoutique: () => void;
}

const SocialLinkCard: React.FC<{ item: SocialLinkItem }> = ({ item }) => {
  const isConfigured = item.enabled && item.url.trim().length > 0;

  const content = (
    <div className="flex items-center justify-between gap-4">
      <div className="flex min-w-0 items-center gap-3.5">
        <div
          className={`flex h-10 w-10 shrink-0 items-center justify-center border ${
            isConfigured
              ? 'border-[#332820] bg-[#332820] text-[#F5F0E8]'
              : 'border-[#332820]/15 bg-[#EDE4D5]/60 text-[#7A6E63]'
          }`}
        >
          <SocialPlatformIcon icon={item.icon} className="h-4 w-4" />
        </div>
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <h2 className="truncate font-serif text-lg font-normal text-[#29231F]">
              {item.platform}
            </h2>
          </div>
          <p className="truncate text-[11px] text-[#7A6E63]">{item.label}</p>
        </div>
      </div>

      <div className="shrink-0">
        {isConfigured ? (
          <span className="inline-flex items-center gap-1 text-[10px] font-medium uppercase tracking-[0.2em] text-[#29231F]">
            <span>Open</span>
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
        ) : (
          <span className="inline-flex items-center gap-1.5 border border-[#332820]/12 bg-[#F5F0E8] px-2.5 py-1 text-[9px] font-medium uppercase tracking-[0.18em] text-[#7A6E63]">
            <Lock className="h-2.5 w-2.5" />
            <span>Soon</span>
          </span>
        )}
      </div>
    </div>
  );

  if (isConfigured) {
    return (
      <a
        href={item.url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Open THE AURA on ${item.platform}`}
        className="group block border border-[#332820]/18 bg-[#FBF8F3] p-4 transition-all duration-300 hover:border-[#332820] hover:bg-[#EDE4D5]/45"
      >
        {content}
      </a>
    );
  }

  return (
    <div
      aria-disabled="true"
      title={`${item.platform} link will be configured in src/data/socialLinks.ts`}
      className="select-none border border-[#332820]/10 bg-[#FBF8F3]/75 p-4 opacity-85"
    >
      {content}
    </div>
  );
};

export const SocialHub: React.FC<SocialHubProps> = ({ onBackToBoutique }) => {
  const orderedLinks = [...socialLinks].sort((a, b) => a.displayOrder - b.displayOrder);
  const configuredCount = orderedLinks.filter((item) => item.enabled && item.url.trim()).length;

  return (
    <div className="relative min-h-screen w-full bg-[#F5F0E8] pt-24 pb-16 text-[#29231F] sm:pt-28">
      <div className="mx-auto max-w-[1040px] px-5 sm:px-8">
        {/* Compact Top Bar */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={onBackToBoutique}
            className="group inline-flex items-center gap-2 border border-[#332820]/22 bg-[#FBF8F3] px-4 py-2 text-[10px] font-medium uppercase tracking-[0.22em] text-[#29231F] transition-colors hover:border-[#332820] hover:bg-[#332820] hover:text-[#F5F0E8]"
          >
            <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5" />
            <span>Back to Boutique</span>
          </button>

          <span className="border border-[#332820]/15 bg-[#FBF8F3] px-3.5 py-1.5 text-[10px] font-medium uppercase tracking-[0.22em] text-[#7A6E63]">
            {configuredCount > 0
              ? `${configuredCount} / ${orderedLinks.length} Channels Live`
              : 'Official Directory'}
          </span>
        </div>

        {/* Compact Digital Brand Card */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="overflow-hidden border border-[#332820]/16 bg-[#FBF8F3] shadow-[0_24px_60px_-34px_rgba(41,35,31,0.35)]"
        >
          {/* Editorial Brand Header */}
          <div className="grid grid-cols-1 border-b border-[#332820]/12 md:grid-cols-12">
            <div className="flex flex-col justify-between p-6 sm:p-9 md:col-span-7">
              <div>
                <div className="inline-flex items-center gap-2.5 border-b border-[#332820]/18 pb-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#C99C99]" />
                  <span className="text-[10px] font-medium uppercase tracking-[0.28em] text-[#7A6E63]">
                    {BOUTIQUE_SOCIAL_INFO.submark}
                  </span>
                </div>

                <h1 className="mt-5 font-serif text-4xl font-normal tracking-[0.06em] text-[#29231F] sm:text-5xl">
                  {BOUTIQUE_SOCIAL_INFO.brandName}
                </h1>
                <p className="mt-1.5 font-serif text-xl italic text-[#7A6E63]">
                  {BOUTIQUE_SOCIAL_INFO.tagline}
                </p>
              </div>

              <div className="mt-8 border-t border-[#332820]/12 pt-5">
                <p className="text-[11px] font-medium uppercase tracking-[0.26em] text-[#332820]">
                  {BOUTIQUE_SOCIAL_INFO.heading}
                </p>
                <p className="mt-2 max-w-md text-xs leading-relaxed text-[#7A6E63]">
                  {BOUTIQUE_SOCIAL_INFO.subtitle}
                </p>
              </div>
            </div>

            <div className="relative h-64 bg-[#EDE4D5] md:col-span-5 md:h-auto md:min-h-[280px]">
              <ResponsiveImg
                srcPath="/images/aura/social-backdrop-1000.webp"
                preferFull={true}
                sizes="(max-width: 768px) 92vw, 380px"
                width={900}
                height={1200}
                loading="eager"
                alt="THE AURA editorial portrait in dusty-rose silk wrap dress"
                className="h-full w-full object-cover object-top"
              />
            </div>
          </div>

          {/* Social Links Grid */}
          <div className="p-5 sm:p-8">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {orderedLinks.map((item) => (
                <SocialLinkCard key={item.id} item={item} />
              ))}
            </div>

            <div className="mt-6 flex flex-col items-start justify-between gap-2 border-t border-[#332820]/10 pt-4 text-[11px] text-[#7A6E63] sm:flex-row sm:items-center">
              <span>
                Channels marked &ldquo;Soon&rdquo; activate automatically once official boutique URLs
                are added in{' '}
                <code className="bg-[#EDE4D5] px-1.5 py-0.5 text-[10px] text-[#29231F]">
                  src/data/socialLinks.ts
                </code>
                .
              </span>
              <span className="uppercase tracking-[0.2em] text-[#332820]">THE AURA</span>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};
