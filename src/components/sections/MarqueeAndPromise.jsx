import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Sparkles, Award, Sprout } from 'lucide-react';
import { siteConfig } from '../../data/siteConfig';
import { RevealHeading, FadeUp } from '../RevealText';
import { SwipeCarousel } from '../SwipeCarousel';
import { SpiceCornerArt } from '../SpiceArtwork';

const PROMISE_ICONS = {
  traceable: Sprout,
  pure: ShieldCheck,
  'export-grade': Award,
  'fair-premium': Sparkles,
};

export function MarqueeBand() {
  const items = [...siteConfig.marqueeItems, ...siteConfig.marqueeItems];

  return (
    <div
      aria-label="Beej Spices Range"
      className="bg-chilli text-cream py-3.5 sm:py-4 border-y border-turmeric/30 overflow-hidden select-none"
    >
      <div className="animate-marquee flex items-center">
        {items.map((item, idx) => (
          <span
            key={idx}
            className="inline-flex items-center gap-6 px-4 font-serif text-lg sm:text-2xl font-medium tracking-wide whitespace-nowrap"
          >
            <span>{item}</span>
            <span className="w-2 h-2 rounded-full bg-turmeric shrink-0" aria-hidden="true" />
          </span>
        ))}
      </div>
    </div>
  );
}

function PromiseCard({ item, index }) {
  const Icon = PROMISE_ICONS[item.id] || Sprout;
  const tilt = index % 2 === 0 ? 'md:-rotate-1' : 'md:rotate-1';

  return (
    <motion.article
      whileHover={{ y: -6, rotate: 0 }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: 'spring', stiffness: 280, damping: 20 }}
      className={`h-full rounded-3xl border-2 border-soil p-6 shadow-sticker flex flex-col justify-between ${item.accent} ${tilt}`}
    >
      <div>
        <div className="flex items-center justify-between gap-2 mb-5">
          <span className={`px-3 py-1 rounded-full text-[11px] font-bold tracking-widest uppercase ${item.badgeBg}`}>
            {item.tag}
          </span>
          <span className="w-10 h-10 rounded-full bg-soil/5 flex items-center justify-center text-soil">
            <Icon className="w-5 h-5" />
          </span>
        </div>
        <h3 className="font-serif font-bold text-xl sm:text-2xl text-soil leading-snug">
          {item.title}
        </h3>
        <p className="mt-3 text-sm text-soil/80 leading-relaxed">
          {item.description}
        </p>
      </div>
      <div className="mt-6 pt-3 border-t border-soil/10 flex items-center justify-between text-[11px] font-bold uppercase tracking-widest text-chilli">
        <span>BEEJ PROMISE</span>
        <span>•</span>
      </div>
    </motion.article>
  );
}

export function PromiseSection() {
  return (
    <section className="relative bg-cream text-soil py-16 sm:py-24 overflow-hidden texture-jute">
      <SpiceCornerArt
        type="turmeric"
        color="#2A1A12"
        className="w-48 h-48 absolute -top-4 -right-6"
      />
      <SpiceCornerArt
        type="coriander"
        color="#B3261E"
        className="w-40 h-40 absolute -bottom-8 -left-4"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 sm:mb-14">
          <div className="max-w-2xl">
            <p className="eyebrow-label text-chilli mb-2">THE BEEJ PROMISE</p>
            <RevealHeading
              lines={[
                <>Honest spices, <em className="italic text-chilli font-medium">zero shortcuts.</em></>,
              ]}
              className="heading-xl font-serif font-bold text-soil"
            />
          </div>
          <FadeUp delay={0.15} className="max-w-sm">
            <p className="text-sm sm:text-base text-soil/75 leading-relaxed">
              Every pouch of Beej Spices is built on four non-negotiable standards—from the farmer&apos;s soil to your masala dabba.
            </p>
          </FadeUp>
        </div>

        {/* Mobile: Horizontal Swipe Carousel */}
        <div className="md:hidden">
          <SwipeCarousel
            itemCount={siteConfig.promises.length}
            ariaLabel="The Beej Promise cards"
          >
            {siteConfig.promises.map((item, idx) => (
              <div key={item.id} className="snap-card">
                <PromiseCard item={item} index={idx} />
              </div>
            ))}
          </SwipeCarousel>
        </div>

        {/* Tablet & Desktop: 2 to 4 Column Grid */}
        <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {siteConfig.promises.map((item, idx) => (
            <FadeUp key={item.id} delay={idx * 0.08}>
              <PromiseCard item={item} index={idx} />
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}
