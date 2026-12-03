import React from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, CheckCircle2, Sparkles } from 'lucide-react';
import { images } from '../../data/images';
import { productsData } from '../../data/productsData';
import { PackMockup } from '../SpiceArtwork';

const TRUST_CHIPS = [
  'No added colours',
  'Export-grade quality',
  'Minimal processing',
];

const HERO_PACKS = productsData.slice(0, 3);

export function HeroSection({ introDone = true }) {
  const shouldReduceMotion = useReducedMotion();

  const handleStoryClick = (e) => {
    e.preventDefault();
    document.getElementById('farm-to-kitchen')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      aria-label="Hero"
      className="relative min-h-[100svh] w-full flex items-center overflow-hidden bg-soil text-cream pt-28 pb-12 sm:pt-32 sm:pb-16 lg:pt-36 lg:pb-20"
    >
      {/* Background Hero Image with slow 1.15 -> 1 zoom */}
      <motion.div
        initial={shouldReduceMotion ? false : { scale: 1.15 }}
        animate={introDone ? { scale: 1 } : { scale: 1.15 }}
        transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-0 z-0 will-change-transform"
      >
        <img
          src={images.heroSpices.url}
          alt={images.heroSpices.alt}
          loading="eager"
          decoding="sync"
          className="w-full h-full object-cover object-center"
        />
        {/* Warm rich Soil Dark gradient overlay for crisp contrast */}
        <div className="absolute inset-0 bg-soil/55" />
        <div className="absolute inset-0 bg-gradient-to-r from-soil/95 via-soil/80 to-soil/55" />
        <div className="absolute inset-0 bg-gradient-to-t from-soil via-transparent to-soil/50" />
      </motion.div>

      {/* Main Content */}
      <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Copy Column */}
          <div className="lg:col-span-7 space-y-5 sm:space-y-6">
            {/* Eyebrow Label */}
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
              animate={introDone ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
              transition={{ duration: 0.6, delay: 0.08 }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-turmeric/15 border border-turmeric/40 text-turmeric eyebrow-label"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>FARM-TO-KITCHEN SPICES</span>
            </motion.div>

            {/* Masked Line-by-Line Headline */}
            <h1 className="heading-hero font-serif font-bold text-cream">
              {[
                <>The Best of <em className="italic text-turmeric font-medium">India&apos;s Spices,</em></>,
                <>Straight From the Farmer.</>,
              ].map((line, i) => (
                <span key={i} className="block overflow-hidden pb-1">
                  <motion.span
                    className="block will-change-transform"
                    initial={shouldReduceMotion ? false : { y: '108%', opacity: 0 }}
                    animate={introDone ? { y: '0%', opacity: 1 } : { y: '108%', opacity: 0 }}
                    transition={{
                      duration: 0.78,
                      delay: 0.14 + i * 0.14,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    {line}
                  </motion.span>
                </span>
              ))}
            </h1>

            {/* Subtext */}
            <motion.p
              initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
              animate={introDone ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
              transition={{ duration: 0.65, delay: 0.36 }}
              className="text-base sm:text-lg text-cream/85 max-w-xl leading-relaxed"
            >
              Traceable, export-grade spices with no added colours or artificial flavours.
              Minimally processed at our own facility in Arandkhera Village, Kota.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
              animate={introDone ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
              transition={{ duration: 0.65, delay: 0.46 }}
              className="flex flex-wrap items-center gap-3.5 pt-1"
            >
              <Link
                to="/shop"
                className="tap-target inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-turmeric text-soil font-bold text-sm sm:text-base hover:bg-turmeric-light active:scale-95 transition-all shadow-warm"
              >
                Shop Spices
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href="#farm-to-kitchen"
                onClick={handleStoryClick}
                className="tap-target inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full border border-cream/35 bg-soil/40 backdrop-blur-xs text-cream font-semibold text-sm sm:text-base hover:border-turmeric hover:text-turmeric active:scale-95 transition-all"
              >
                Our Farm-to-Kitchen Story
              </a>
            </motion.div>

            {/* Trust Chips */}
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
              animate={introDone ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
              transition={{ duration: 0.65, delay: 0.56 }}
              className="flex flex-wrap items-center gap-2.5 pt-2"
            >
              {TRUST_CHIPS.map((chip) => (
                <span
                  key={chip}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-cream/10 border border-cream/15 text-xs font-medium text-cream/90"
                >
                  <CheckCircle2 className="w-3.5 h-3.5 text-turmeric shrink-0" />
                  {chip}
                </span>
              ))}
            </motion.div>
          </div>

          {/* Right Visual Column: Bouncing Pack Mockups + Rotating Circular Badge */}
          <div className="lg:col-span-5 relative flex items-center justify-center pt-10 lg:pt-16">
            {/* Rotating Circular Stamp Badge */}
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.7 }}
              animate={introDone ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.7 }}
              transition={{ duration: 0.7, delay: 0.55 }}
              className="hidden sm:flex absolute -top-6 right-0 lg:-top-4 lg:-right-2 z-20 w-28 h-28 lg:w-32 lg:h-32 items-center justify-center rounded-full bg-chilli/95 text-cream shadow-warm-lg border border-turmeric/50"
              aria-hidden="true"
            >
              <svg viewBox="0 0 120 120" className="w-full h-full p-1 animate-spin-slow">
                <defs>
                  <path
                    id="beejBadgeCircle"
                    d="M 60, 60 m -46, 0 a 46,46 0 1,1 92,0 a 46,46 0 1,1 -92,0"
                  />
                </defs>
                <text
                  fill="#FBF3E4"
                  fontSize="5.1"
                  fontWeight="700"
                  letterSpacing="0.85"
                  fontFamily="DM Sans, sans-serif"
                >
                  <textPath href="#beejBadgeCircle" startOffset="0%">
                    TRACEABLE • NEAR-DIRECT SOURCING • JAISA BEEJ, WAISA BHAVISHYA •
                  </textPath>
                </text>
              </svg>
              <span className="absolute inset-0 flex items-center justify-center font-devanagari text-sm text-turmeric font-bold">
                बीज
              </span>
            </motion.div>

            {/* Dropping Pack Mockups Cluster */}
            <div className="relative flex items-end justify-center gap-0 sm:gap-2 w-full max-w-md mx-auto">
              {HERO_PACKS.map((pack, idx) => {
                const isCenter = idx === 1;
                const xOffset = idx === 0 ? 'translate-x-4 sm:translate-x-5 -rotate-6' : idx === 2 ? '-translate-x-4 sm:-translate-x-5 rotate-6' : 'z-10 -translate-y-3';
                return (
                  <motion.div
                    key={pack.id}
                    initial={shouldReduceMotion ? false : { y: -70, opacity: 0, scale: 0.9 }}
                    animate={
                      introDone
                        ? { y: 0, opacity: 1, scale: 1 }
                        : { y: -70, opacity: 0, scale: 0.9 }
                    }
                    transition={{
                      type: 'spring',
                      stiffness: 180,
                      damping: 15,
                      delay: 0.35 + idx * 0.12,
                    }}
                    className={`relative ${xOffset} transition-transform duration-300 hover:-translate-y-3`}
                  >
                    <Link
                      to={`/product/${pack.slug}`}
                      aria-label={`View ${pack.name}`}
                      className="block focus:outline-none"
                    >
                      <PackMockup
                        name={pack.name}
                        hindiName={pack.hindiName}
                        size={pack.defaultSize}
                        packBg={pack.packBg}
                        packText={pack.packText}
                        accentColor={pack.accentColor}
                        packType={pack.packType}
                        className={
                          isCenter
                            ? 'w-36 h-44 sm:w-44 sm:h-56 drop-shadow-2xl'
                            : 'w-28 h-36 sm:w-36 sm:h-48 drop-shadow-xl'
                        }
                      />
                    </Link>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
