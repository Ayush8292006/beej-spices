import React, { useEffect, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { siteConfig } from '../data/siteConfig';
import { images } from '../data/images';

const SESSION_KEY = 'beej_intro_seen_v1';

const SPICE_PARTICLES = [
  { id: 1, x: -95, y: -62, r: -28, color: '#B3261E', shape: 'chilli' },
  { id: 2, x: 92, y: -58, r: 34, color: '#E9A21B', shape: 'turmeric' },
  { id: 3, x: -72, y: -110, r: -14, color: '#2F5D3A', shape: 'cardamom' },
  { id: 4, x: 76, y: -108, r: 22, color: '#B3261E', shape: 'chilli' },
  { id: 5, x: -124, y: -18, r: -40, color: '#E9A21B', shape: 'turmeric' },
  { id: 6, x: 120, y: -22, r: 42, color: '#2F5D3A', shape: 'cardamom' },
  { id: 7, x: -34, y: -132, r: -10, color: '#E9A21B', shape: 'dot' },
  { id: 8, x: 38, y: -128, r: 16, color: '#B3261E', shape: 'dot' },
];

const BRAND_LETTERS = 'BEEJ SPICES'.split('');

export function OpeningLoader({ onComplete }) {
  const [shouldShow, setShouldShow] = useState(() => {
    try {
      return !sessionStorage.getItem(SESSION_KEY);
    } catch {
      return false;
    }
  });

  const [counter, setCounter] = useState(0);
  const [stage, setStage] = useState(0);
  // 0: seed drop, 1: sprout & particle burst, 2: wordmark & tagline, 3: chilli circular wipe
  const [reducedMotion, setReducedMotion] = useState(false);

  const finish = useCallback(() => {
    try {
      sessionStorage.setItem(SESSION_KEY, '1');
    } catch {
      // ignore
    }
    document.documentElement.classList.remove('scroll-locked');
    document.body.classList.remove('scroll-locked');
    setShouldShow(false);
    onComplete?.();
  }, [onComplete]);

  useEffect(() => {
    if (!shouldShow) {
      onComplete?.();
      return;
    }

    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const isReduced = mq.matches;
    setReducedMotion(isReduced);

    document.documentElement.classList.add('scroll-locked');
    document.body.classList.add('scroll-locked');

    // Preload hero image while loader plays
    const heroImg = new Image();
    heroImg.src = images.heroSpices.url;

    if (isReduced) {
      const t = setTimeout(() => finish(), 450);
      return () => {
        clearTimeout(t);
        document.documentElement.classList.remove('scroll-locked');
        document.body.classList.remove('scroll-locked');
      };
    }

    // 0 -> 100% smooth counter over ~2.4s
    const start = performance.now();
    const duration = 2300;
    let rafId;
    const tick = (now) => {
      const p = Math.min(1, (now - start) / duration);
      setCounter(Math.round(p * 100));
      if (p < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };
    rafId = requestAnimationFrame(tick);

    const t1 = setTimeout(() => setStage(1), 750);
    const t2 = setTimeout(() => setStage(2), 1650);
    const t3 = setTimeout(() => setStage(3), 2900);
    const t4 = setTimeout(() => finish(), 3650);

    return () => {
      cancelAnimationFrame(rafId);
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
      document.documentElement.classList.remove('scroll-locked');
      document.body.classList.remove('scroll-locked');
    };
  }, [shouldShow, finish, onComplete]);

  return (
    <AnimatePresence>
      {shouldShow && (
        <motion.div
          key="beej-opening-loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: reducedMotion ? 0.35 : 0.25 } }}
          className="fixed inset-0 z-[100] bg-soil text-cream flex flex-col items-center justify-center overflow-hidden select-none"
          role="dialog"
          aria-label="Beej Spices intro animation"
        >
          {/* Subtle paper grain */}
          <div className="absolute inset-0 texture-jute pointer-events-none" />

          {/* Top Bar: Counter + Skip */}
          <div className="absolute top-0 inset-x-0 flex items-center justify-between px-5 sm:px-8 py-5 z-20">
            <span className="font-mono text-xs sm:text-sm tracking-widest text-turmeric">
              {String(counter).padStart(3, '0')}%
            </span>
            <button
              type="button"
              onClick={finish}
              className="tap-target inline-flex items-center justify-center px-4 py-2 rounded-full border border-cream/25 text-xs uppercase tracking-[0.18em] text-cream/85 hover:text-cream hover:border-turmeric transition-colors"
            >
              Skip
            </button>
          </div>

          {/* Center Animation Stage */}
          {!reducedMotion ? (
            <div className="relative z-10 flex flex-col items-center justify-center px-6 text-center">
              {/* Seed -> Sprout -> Spice Burst SVG Stage */}
              <div className="relative w-56 h-44 flex items-end justify-center mb-4">
                {/* Spice Particle Burst */}
                {stage >= 1 &&
                  SPICE_PARTICLES.map((p, idx) => (
                    <motion.div
                      key={p.id}
                      initial={{ x: 0, y: -36, scale: 0, opacity: 0, rotate: 0 }}
                      animate={{
                        x: p.x,
                        y: p.y,
                        scale: [0, 1.15, 0.9],
                        opacity: [0, 1, 0.85],
                        rotate: p.r,
                      }}
                      transition={{
                        duration: 0.95,
                        delay: 0.32 + idx * 0.04,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="absolute bottom-6 left-1/2 -translate-x-1/2 pointer-events-none"
                    >
                      {p.shape === 'chilli' && (
                        <svg width="18" height="18" viewBox="0 0 20 20" fill="none">
                          <path
                            d="M15 4C13 9 9 14 4 16C8 17 14 14 16 9C17 7 16 5 15 4Z"
                            fill={p.color}
                          />
                        </svg>
                      )}
                      {p.shape === 'turmeric' && (
                        <svg width="16" height="16" viewBox="0 0 20 20" fill="none">
                          <rect x="3" y="7" width="14" height="6" rx="3" fill={p.color} />
                        </svg>
                      )}
                      {p.shape === 'cardamom' && (
                        <svg width="16" height="16" viewBox="0 0 20 20" fill="none">
                          <ellipse cx="10" cy="10" rx="6" ry="4" fill={p.color} />
                        </svg>
                      )}
                      {p.shape === 'dot' && (
                        <span
                          className="block w-2.5 h-2.5 rounded-full"
                          style={{ backgroundColor: p.color }}
                        />
                      )}
                    </motion.div>
                  ))}

                {/* Soil line */}
                <motion.div
                  initial={{ scaleX: 0, opacity: 0 }}
                  animate={{ scaleX: 1, opacity: 1 }}
                  transition={{ duration: 0.5, ease: 'easeOut' }}
                  className="absolute bottom-4 w-44 h-[2px] bg-gradient-to-r from-transparent via-turmeric/75 to-transparent"
                />

                {/* Dropping Golden Seed */}
                <motion.div
                  initial={{ y: -180, opacity: 0, scale: 0.85 }}
                  animate={{ y: 0, opacity: 1, scale: 1 }}
                  transition={{
                    type: 'spring',
                    stiffness: 240,
                    damping: 14,
                    mass: 0.8,
                  }}
                  className="relative z-10 mb-2.5"
                >
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <path
                      d="M12 3C8.5 7 6.5 11 6.5 14.2C6.5 17.5 9 20 12 20C15 20 17.5 17.5 17.5 14.2C17.5 11 15.5 7 12 3Z"
                      fill="#E9A21B"
                    />
                  </svg>
                </motion.div>

                {/* Growing Sprout + Two Unfurling Leaves */}
                <svg
                  viewBox="0 0 120 120"
                  fill="none"
                  className="absolute bottom-6 left-1/2 -translate-x-1/2 w-28 h-28 overflow-visible"
                >
                  {/* Stem */}
                  <motion.path
                    d="M60 108V48"
                    stroke="#FBF3E4"
                    strokeWidth="2.8"
                    strokeLinecap="round"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: stage >= 1 ? 1 : 0 }}
                    transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  />
                  {/* Left Leaf */}
                  <motion.path
                    d="M60 64C42 62 30 48 32 34C48 36 58 48 60 64Z"
                    fill="#2F5D3A"
                    stroke="#FBF3E4"
                    strokeWidth="1.6"
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{
                      scale: stage >= 1 ? 1 : 0,
                      opacity: stage >= 1 ? 1 : 0,
                    }}
                    style={{ transformOrigin: '60px 64px' }}
                    transition={{ duration: 0.45, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
                  />
                  {/* Right Leaf */}
                  <motion.path
                    d="M60 56C78 54 90 40 88 26C72 28 62 40 60 56Z"
                    fill="#3D754B"
                    stroke="#FBF3E4"
                    strokeWidth="1.6"
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{
                      scale: stage >= 1 ? 1 : 0,
                      opacity: stage >= 1 ? 1 : 0,
                    }}
                    style={{ transformOrigin: '60px 56px' }}
                    transition={{ duration: 0.45, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  />
                </svg>
              </div>

              {/* Letter-by-letter BEEJ SPICES reveal */}
              <div className="min-h-[3.5rem] flex items-center justify-center overflow-hidden">
                <div className="flex flex-wrap items-center justify-center font-serif font-bold text-3xl sm:text-5xl tracking-[0.14em] text-cream">
                  {BRAND_LETTERS.map((char, idx) => (
                    <motion.span
                      key={idx}
                      initial={{ y: 36, opacity: 0 }}
                      animate={
                        stage >= 2
                          ? { y: 0, opacity: 1 }
                          : { y: 36, opacity: 0 }
                      }
                      transition={{
                        duration: 0.45,
                        delay: idx * 0.035,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className={char === ' ' ? 'w-3 sm:w-4' : 'inline-block'}
                    >
                      {char}
                    </motion.span>
                  ))}
                </div>
              </div>

              {/* Devanagari Tagline + Gold Line */}
              <div className="mt-3 flex flex-col items-center">
                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  animate={
                    stage >= 2
                      ? { opacity: 1, y: 0 }
                      : { opacity: 0, y: 10 }
                  }
                  transition={{ duration: 0.55, delay: 0.35 }}
                  className="font-devanagari text-lg sm:text-2xl text-turmeric tracking-wide"
                >
                  {siteConfig.brand.taglineHindi}
                </motion.p>
                <motion.div
                  initial={{ scaleX: 0 }}
                  animate={stage >= 2 ? { scaleX: 1 } : { scaleX: 0 }}
                  transition={{ duration: 0.65, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  className="mt-2 h-[2px] w-44 sm:w-56 bg-turmeric origin-center"
                />
              </div>
            </div>
          ) : (
            <div className="text-center px-6">
              <p className="font-serif font-bold text-3xl tracking-[0.14em] text-cream">
                BEEJ SPICES
              </p>
              <p className="font-devanagari text-xl text-turmeric mt-2">
                {siteConfig.brand.taglineHindi}
              </p>
            </div>
          )}

          {/* Circular Chilli Red Spice-Bowl Wipe Reveal */}
          {!reducedMotion && (
            <motion.div
              aria-hidden="true"
              initial={{ clipPath: 'circle(0% at 50% 50%)' }}
              animate={
                stage >= 3
                  ? { clipPath: 'circle(150% at 50% 50%)' }
                  : { clipPath: 'circle(0% at 50% 50%)' }
              }
              transition={{ duration: 0.72, ease: [0.76, 0, 0.24, 1] }}
              className="fixed inset-0 z-30 bg-chilli pointer-events-none flex items-center justify-center"
            >
              <span className="font-serif italic text-cream/90 text-xl sm:text-2xl tracking-wide">
                {siteConfig.brand.tagline}
              </span>
            </motion.div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
