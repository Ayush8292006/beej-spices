import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import { ChevronLeft, ChevronRight, Quote, CheckCircle2, ArrowRight, BookOpen } from 'lucide-react';
import { siteConfig } from '../../data/siteConfig';
import { images } from '../../data/images';
import { SmartImage } from '../SmartImage';
import { RevealHeading, FadeUp } from '../RevealText';
import { SwipeCarousel } from '../SwipeCarousel';
import { SpiceCornerArt } from '../SpiceArtwork';

function CountUpNumber({ target, suffix = '' }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.1 });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setCount(target);
      return;
    }

    const duration = 1200;
    const start = performance.now();
    let rafId;

    const tick = (now) => {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setCount(Math.round(eased * target));
      if (p < 1) rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [inView, target]);

  return (
    <span ref={ref} className="font-serif font-bold text-4xl sm:text-5xl lg:text-6xl text-cream">
      {count}
      <span className="text-turmeric">{suffix}</span>
    </span>
  );
}

export function StatsBandSection() {
  return (
    <section
      aria-label="Beej Spices Impact Numbers"
      className="relative bg-chilli text-cream py-14 sm:py-20 overflow-hidden texture-jute"
    >
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4 mb-8">
          <p className="eyebrow-label text-turmeric">GROWING WITH EVERY HARVEST</p>
          <span className="text-[11px] text-cream/75 hidden sm:inline">
            Editable placeholder figures in siteConfig.js
          </span>
        </div>

        {/* Mobile: Swipe Carousel */}
        <div className="md:hidden">
          <SwipeCarousel
            itemCount={siteConfig.stats.length}
            dotColor="light"
            ariaLabel="Beej Spices statistics"
          >
            {siteConfig.stats.map((stat) => (
              <div key={stat.id} className="snap-card">
                <div className="rounded-3xl bg-soil/20 border border-cream/20 p-6">
                  <CountUpNumber target={stat.value} suffix={stat.suffix} />
                  <p className="mt-2 font-semibold text-base text-cream">
                    {stat.label}
                  </p>
                  <p className="text-[11px] text-cream/70 mt-1">
                    {stat.placeholderNote}
                  </p>
                </div>
              </div>
            ))}
          </SwipeCarousel>
        </div>

        {/* Tablet & Desktop: 4-Column Row */}
        <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {siteConfig.stats.map((stat) => (
            <div
              key={stat.id}
              className="rounded-3xl bg-soil/15 border border-cream/15 p-6 lg:p-7"
            >
              <CountUpNumber target={stat.value} suffix={stat.suffix} />
              <p className="mt-2 font-semibold text-base sm:text-lg text-cream">
                {stat.label}
              </p>
              <p className="text-[11px] text-cream/70 mt-1">
                {stat.placeholderNote}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ReviewsSection() {
  const [index, setIndex] = useState(0);
  const reviews = siteConfig.reviews;

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % reviews.length);
    }, 5200);
    return () => clearInterval(timer);
  }, [reviews.length]);

  const prev = () => setIndex((i) => (i - 1 + reviews.length) % reviews.length);
  const next = () => setIndex((i) => (i + 1) % reviews.length);

  const current = reviews[index];

  return (
    <section className="relative bg-cream text-soil py-16 sm:py-24 overflow-hidden texture-jute">
      <SpiceCornerArt
        type="turmeric"
        color="#2A1A12"
        className="w-44 h-44 absolute -top-6 -left-6"
      />

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <p className="eyebrow-label text-chilli mb-2">FROM INDIAN KITCHENS</p>
          <RevealHeading
            lines={[
              <>What home cooks <em className="italic text-chilli font-medium">notice first.</em></>,
            ]}
            className="heading-xl font-serif font-bold text-soil"
          />
          <p className="text-xs text-soil/55 mt-2">
            Placeholder reviews — easily editable in siteConfig.js
          </p>
        </div>

        {/* Auto-sliding Review Stage */}
        <div className="rounded-3xl bg-sand/75 border border-soil/12 p-6 sm:p-10 md:p-12 shadow-warm relative">
          <Quote className="w-10 h-10 text-turmeric mb-5" />
          <div className="min-h-[150px] sm:min-h-[135px] flex items-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.35 }}
                className="w-full"
              >
                <p className="font-serif text-xl sm:text-2xl md:text-3xl text-soil leading-snug">
                  “{current.quote}”
                </p>
                <div className="mt-6 flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-soil/10">
                  <div>
                    <p className="font-bold text-soil text-sm sm:text-base">
                      {current.name}
                    </p>
                    <p className="text-xs text-soil/65">
                      {current.location} • Tried {current.spice}
                    </p>
                  </div>
                  <span className="text-[11px] uppercase tracking-widest px-3 py-1 rounded-full bg-cream text-soil/70 font-semibold">
                    Sample Review
                  </span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Controls */}
          <div className="mt-6 flex items-center justify-between">
            <div className="flex items-center gap-2">
              {reviews.map((r, idx) => (
                <button
                  key={r.id}
                  type="button"
                  onClick={() => setIndex(idx)}
                  aria-label={`Read review ${idx + 1}`}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    idx === index ? 'w-7 bg-chilli' : 'w-2 bg-soil/25'
                  }`}
                />
              ))}
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={prev}
                aria-label="Previous review"
                className="tap-target w-11 h-11 rounded-full bg-cream border border-soil/15 flex items-center justify-center hover:bg-soil hover:text-cream transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={next}
                aria-label="Next review"
                className="tap-target w-11 h-11 rounded-full bg-cream border border-soil/15 flex items-center justify-center hover:bg-soil hover:text-cream transition-colors"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function SpiceGuideSection() {
  return (
    <section className="relative bg-sand text-soil py-16 sm:py-24 overflow-hidden texture-jute border-t border-soil/10">
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="eyebrow-label text-chilli mb-2 inline-flex items-center gap-1.5">
              <BookOpen className="w-3.5 h-3.5" />
              SPICE GUIDE & KITCHEN NOTES
            </p>
            <RevealHeading
              lines={[
                <>Little kitchen habits for <em className="italic text-chilli font-medium">bigger flavour.</em></>,
              ]}
              className="heading-lg font-serif font-bold text-soil"
            />
          </div>
        </div>

        {/* Mobile: Swipe Carousel */}
        <div className="md:hidden">
          <SwipeCarousel
            itemCount={siteConfig.spiceGuide.length}
            ariaLabel="Beej Spice Guide tips"
          >
            {siteConfig.spiceGuide.map((item) => {
              const img = images[item.imageKey];
              return (
                <article
                  key={item.id}
                  className="snap-card rounded-3xl bg-cream border border-soil/12 overflow-hidden shadow-warm flex flex-col"
                >
                  <SmartImage src={img.url} alt={img.alt} aspectClass="aspect-[16/10]" />
                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-widest text-chilli mb-2">
                        <span>{item.category}</span>
                        <span className="text-soil/55">{item.readTime}</span>
                      </div>
                      <h3 className="font-serif font-bold text-lg text-soil leading-snug">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-xs text-soil/75 leading-relaxed">
                        {item.excerpt}
                      </p>
                    </div>
                  </div>
                </article>
              );
            })}
          </SwipeCarousel>
        </div>

        {/* Tablet & Desktop: 3 Horizontal Cards */}
        <div className="hidden md:grid md:grid-cols-3 gap-6">
          {siteConfig.spiceGuide.map((item, idx) => {
            const img = images[item.imageKey];
            return (
              <FadeUp key={item.id} delay={idx * 0.08}>
                <article className="group h-full rounded-3xl bg-cream border border-soil/12 overflow-hidden shadow-warm hover:-translate-y-1 transition-transform flex flex-col">
                  <SmartImage
                    src={img.url}
                    alt={img.alt}
                    aspectClass="aspect-[16/10]"
                    imgClassName="group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-widest text-chilli mb-2.5">
                        <span>{item.category}</span>
                        <span className="text-soil/55">{item.readTime}</span>
                      </div>
                      <h3 className="font-serif font-bold text-xl text-soil leading-snug">
                        {item.title}
                      </h3>
                      <p className="mt-2.5 text-sm text-soil/75 leading-relaxed">
                        {item.excerpt}
                      </p>
                    </div>
                  </div>
                </article>
              </FadeUp>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function NewsletterSection() {
  const [email, setEmail] = useState('');
  const [joined, setJoined] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setJoined(true);
    setEmail('');
  };

  return (
    <section className="bg-cream py-14 sm:py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto rounded-4xl bg-soil text-cream p-7 sm:p-12 relative overflow-hidden texture-jute border border-turmeric/30 shadow-warm-lg">
        <SpiceCornerArt
          type="cardamom"
          color="#E9A21B"
          className="w-40 h-40 absolute -top-6 -right-6"
        />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
          <div className="lg:col-span-6 space-y-2.5">
            <p className="eyebrow-label text-turmeric">FRESH HARVEST NOTES</p>
            <h2 className="heading-lg font-serif font-bold text-cream">
              Join the <em className="italic text-turmeric font-medium">Beej family</em>
            </h2>
            <p className="text-sm text-cream/80 leading-relaxed">
              Seasonal harvest updates from Kota, honest spice tips, and early invites to our Sector 31 tasting mornings. No spam, ever.
            </p>
          </div>

          <div className="lg:col-span-6">
            {joined ? (
              <div className="rounded-2xl bg-cardamom/30 border border-cardamom-light/40 p-5 flex items-center gap-3 text-cream">
                <CheckCircle2 className="w-6 h-6 text-turmeric shrink-0" />
                <div>
                  <p className="font-serif font-bold text-lg">Welcome to the Beej family!</p>
                  <p className="text-xs text-cream/80">
                    You&apos;ll hear from us when fresh harvest batches arrive.
                  </p>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="flex flex-col sm:flex-row gap-3"
              >
                <label htmlFor="beej-newsletter-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="beej-newsletter-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  className="tap-target flex-1 rounded-full bg-cream text-soil placeholder:text-soil/50 px-5 py-3.5 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-turmeric"
                />
                <button
                  type="submit"
                  className="tap-target inline-flex items-center justify-center gap-2 rounded-full bg-turmeric text-soil font-bold text-sm px-6 py-3.5 hover:bg-turmeric-light active:scale-95 transition-all shrink-0"
                >
                  Subscribe <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
