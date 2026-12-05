import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ShieldCheck } from 'lucide-react';
import storiesData from '../data/storiesAndReviews.json';
import { siteConfig } from '../config/site.config';
import { usePageSeo, buildBreadcrumbSchema } from '../utils/seo';

/* ------------------------------------------------------------------ */
/*  CONFIG                                                             */
/* ------------------------------------------------------------------ */
const HERO_VIDEO = '/videos/video.mp4'; // public/videos/video.mp4

// Images public/story/ me rakho. Naam aur photo match honi chahiye:
// flax-seeds.png = Flax Seeds ki photo, etc.
const PRODUCTS = [
  { id: 'flax', name: 'Flax Seeds', note: 'Rich in omega-3', image: '/story/flax-seeds.png' },
  { id: 'pumpkin', name: 'Pumpkin Seeds', note: 'Raw & unsalted', image: '/story/pumpkin-seeds.png' },
  { id: 'muskmelon', name: 'Muskmelon Seeds', note: 'Cleaned & graded', image: '/story/muskmelon-seeds.png' },
];

/* ------------------------------------------------------------------ */
/*  helpers                                                            */
/* ------------------------------------------------------------------ */
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const range = (a, b, x) => clamp((x - a) / (b - a));
const easeOut = (t) => 1 - Math.pow(1 - t, 3);
const easeInOut = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

/** true => laptop/desktop (scroll animations), false => mobile/tablet (simple, no scroll animation) */
function useIsDesktop() {
  const query = '(min-width: 1024px)';
  const [isDesktop, setIsDesktop] = useState(
    () => typeof window !== 'undefined' && window.matchMedia(query).matches
  );
  useEffect(() => {
    const mq = window.matchMedia(query);
    const onChange = (e) => setIsDesktop(e.matches);
    setIsDesktop(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);
  return isDesktop;
}

/** Damped (inertia) scroll progress – buttery smooth */
function useSectionProgress(ref, mode = 'sticky', damping = 0.07) {
  const [p, setP] = useState(0);
  useEffect(() => {
    const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const k = reduce ? 1 : damping;
    let raf = 0;
    let running = false;
    let target = 0;
    let cur = 0;

    const measure = () => {
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      if (mode === 'sticky') {
        const total = r.height - vh;
        target = total > 0 ? clamp(-r.top / total) : 0;
      } else {
        target = clamp((vh - r.top) / (vh + r.height));
      }
    };
    const tick = () => {
      cur += (target - cur) * k;
      if (Math.abs(target - cur) < 0.0004) {
        cur = target;
        running = false;
      } else {
        raf = requestAnimationFrame(tick);
      }
      setP(cur);
    };
    const kick = () => {
      measure();
      if (!running) {
        running = true;
        raf = requestAnimationFrame(tick);
      }
    };

    measure();
    cur = target;
    setP(cur);
    window.addEventListener('scroll', kick, { passive: true });
    window.addEventListener('resize', kick);
    return () => {
      window.removeEventListener('scroll', kick);
      window.removeEventListener('resize', kick);
      cancelAnimationFrame(raf);
    };
  }, [ref, mode, damping]);
  return p;
}

function useAutoplayVideo(ref) {
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    v.muted = true;
    const play = v.play();
    if (play && play.catch) play.catch(() => {});
  }, [ref]);
}

/* ------------------------------------------------------------------ */
/*  HERO – DESKTOP (smooth scroll-driven)                              */
/* ------------------------------------------------------------------ */
function StoryHeroDesktop() {
  const wrapRef = useRef(null);
  const videoRef = useRef(null);
  const p = useSectionProgress(wrapRef, 'sticky', 0.07);
  useAutoplayVideo(videoRef);

  const titleT = easeInOut(range(0.08, 0.3, p));
  const videoFade = easeInOut(range(0.2, 0.55, p));
  const hintOpacity = 1 - range(0.02, 0.1, p);
  const captionT = easeOut(range(0.72, 0.9, p));

  return (
    <section ref={wrapRef} className="relative h-[300vh] bg-[#0d1a13]">
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        {/* video */}
        <div className="absolute inset-0" style={{ opacity: 1 - videoFade, willChange: 'opacity' }}>
          <video
            ref={videoRef}
            src={HERO_VIDEO}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            className="absolute inset-0 w-full h-full object-cover"
            style={{ transform: `scale(${1 + p * 0.05}) translateZ(0)`, willChange: 'transform' }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/25 to-black/60" />
        </div>

        {/* dark stage */}
        <div
          className="absolute inset-0"
          style={{
            opacity: videoFade,
            background: 'radial-gradient(ellipse at 50% 45%, #1f3a2b 0%, #12241a 55%, #0b150f 100%)',
          }}
        />

        {/* title */}
        <div
          className="absolute inset-x-0 top-[22vh] px-4 text-center"
          style={{
            opacity: 1 - titleT,
            transform: `translate3d(0, ${-titleT * 36}px, 0)`,
            willChange: 'transform, opacity',
          }}
        >
          <p className="text-gold text-xs tracking-[0.4em] uppercase mb-4">Beej Spices</p>
          <h1 className="font-serif text-ivory text-[clamp(3rem,6vw,5.2rem)] leading-[1.05] tracking-tight">
            Our Story
          </h1>
          <p className="mt-5 text-ivory/80 text-base tracking-[0.18em] uppercase">{siteConfig.brand.tagline}</p>
        </div>

        {/* scroll hint */}
        <div
          className="absolute inset-x-0 bottom-6 flex flex-col items-center gap-2 text-ivory/70"
          style={{ opacity: hintOpacity }}
        >
          <span className="text-[10px] tracking-[0.35em] uppercase">Scroll</span>
          <span className="block w-px h-9 bg-ivory/50" />
        </div>

        {/* products – sized by viewport HEIGHT so nothing gets clipped */}
        <div className="absolute inset-0 flex flex-col items-center justify-center px-8">
          <div className="flex items-end justify-center gap-[2vw]">
            {PRODUCTS.map((item, i) => {
              const start = 0.34 + i * 0.08;
              const t = easeOut(range(start, start + 0.28, p));
              const center = i === 1;
              const h = center ? 'min(54vh, 500px)' : 'min(46vh, 430px)';
              return (
                <figure
                  key={item.id}
                  className="m-0"
                  style={{
                    height: 'auto',
                    opacity: t,
                    transform: `translate3d(0, ${(1 - t) * 60}px, 0)`,
                    willChange: 'transform, opacity',
                  }}
                >
                  <div
                    className="overflow-hidden rounded-[18px] shadow-[0_30px_60px_-20px_rgba(0,0,0,0.7)] ring-1 ring-white/10 bg-forest"
                    style={{ height: h, aspectRatio: '4 / 5' }}
                  >
                    <img
                      src={item.image}
                      alt={`Beej ${item.name} 200g`}
                      draggable={false}
                      className="w-full h-full object-cover"
                      style={{ transform: `scale(${1.07 - t * 0.07}) translateZ(0)` }}
                    />
                  </div>
                  <figcaption
                    className="mt-4 text-center"
                    style={{ opacity: captionT, transform: `translate3d(0, ${(1 - captionT) * 10}px, 0)` }}
                  >
                    <span className="block font-serif text-ivory text-lg">{item.name}</span>
                    <span className="block text-ivory/60 text-xs tracking-[0.2em] uppercase mt-1">{item.note}</span>
                  </figcaption>
                </figure>
              );
            })}
          </div>
          <p
            className="mt-9 text-center text-ivory/70 text-xs tracking-[0.35em] uppercase"
            style={{ opacity: captionT }}
          >
            Farm to kitchen · Small batch · Traceable
          </p>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  HERO – MOBILE (no scroll animation, horizontal swipe)              */
/* ------------------------------------------------------------------ */
function StoryHeroMobile() {
  const videoRef = useRef(null);
  useAutoplayVideo(videoRef);

  return (
    <>
      <section className="relative h-[72svh] min-h-[420px] w-full overflow-hidden bg-[#0d1a13]">
        <video
          ref={videoRef}
          src={HERO_VIDEO}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/25 to-black/65" />
        <div className="relative h-full flex flex-col items-center justify-center px-6 text-center">
          <p className="text-gold text-[11px] tracking-[0.4em] uppercase mb-3">Beej Spices</p>
          <h1 className="font-serif text-ivory text-[2.6rem] leading-[1.05]">Our Story</h1>
          <p className="mt-4 text-ivory/85 text-xs tracking-[0.16em] uppercase">{siteConfig.brand.tagline}</p>
        </div>
      </section>

      <section className="bg-[#0f1f16] py-10">
        <p className="text-center text-gold text-[11px] tracking-[0.35em] uppercase mb-6 px-4">
          Farm to kitchen · Small batch
        </p>
        <div className="beej-hscroll flex gap-4 overflow-x-auto snap-x snap-mandatory px-5 pb-2">
          {PRODUCTS.map((item) => (
            <figure key={item.id} className="m-0 shrink-0 snap-center w-[72vw] max-w-[320px]">
              <div className="aspect-[4/5] overflow-hidden rounded-[16px] ring-1 ring-white/10 bg-forest shadow-[0_18px_40px_-18px_rgba(0,0,0,0.7)]">
                <img
                  src={item.image}
                  alt={`Beej ${item.name} 200g`}
                  loading="lazy"
                  draggable={false}
                  className="w-full h-full object-cover"
                />
              </div>
              <figcaption className="mt-3 text-center">
                <span className="block font-serif text-ivory text-lg">{item.name}</span>
                <span className="block text-ivory/60 text-[11px] tracking-[0.2em] uppercase mt-1">{item.note}</span>
              </figcaption>
            </figure>
          ))}
        </div>
        <p className="mt-4 text-center text-ivory/50 text-[10px] tracking-[0.3em] uppercase">Swipe →</p>
      </section>
    </>
  );
}

/* ------------------------------------------------------------------ */
/*  PHILOSOPHY                                                         */
/* ------------------------------------------------------------------ */
function PhotoCard({ isDesktop }) {
  const ref = useRef(null);
  const p = useSectionProgress(ref, 'through', 0.12);
  const idx = p < 0.42 ? 0 : p < 0.62 ? 1 : 2;
  if (!isDesktop) return null;
  return (
    <div ref={ref} className="lg:col-span-6">
      <div className="lg:sticky lg:top-28">
        <div className="relative aspect-square rounded-[20px] overflow-hidden shadow-card bg-forest">
          {PRODUCTS.map((item, i) => (
            <img
              key={item.id}
              src={item.image}
              alt={`Beej ${item.name}`}
              loading="lazy"
              draggable={false}
              className="absolute inset-0 w-full h-full object-cover transition-all duration-[1200ms] ease-out"
              style={{ opacity: idx === i ? 1 : 0, transform: idx === i ? 'scale(1)' : 'scale(1.05)' }}
            />
          ))}
          <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/55 to-transparent" />
          <div className="absolute left-5 bottom-5 right-5 flex items-end justify-between text-ivory">
            <div>
              <p className="text-[11px] tracking-[0.3em] uppercase text-ivory/70">Beej · 200 g</p>
              <p className="font-serif text-2xl">{PRODUCTS[idx].name}</p>
            </div>
            <div className="flex gap-1.5 pb-2">
              {PRODUCTS.map((item, i) => (
                <span
                  key={item.id}
                  className="h-1 rounded-full bg-ivory transition-all duration-500"
                  style={{ width: idx === i ? 24 : 8, opacity: idx === i ? 1 : 0.45 }}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function PhilosophySection({ isDesktop }) {
  return (
    <section className="relative bg-ivory texture-paper">
      <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8 py-14 sm:py-20 lg:py-24 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
        <div className="lg:col-span-6 space-y-5 sm:space-y-6">
          <p className="eyebrow text-soil">Beej Philosophy</p>
          <h2 className="font-serif text-forest text-3xl sm:text-4xl leading-tight">The seed of every dish.</h2>
          <p className="text-base text-ink-muted leading-relaxed">
            At <strong className="text-forest">Beej</strong>, we believe that spices are more than ingredients — they are{' '}
            <strong className="text-forest">the seed of every dish</strong>, a reflection of land, labour and generations of farming wisdom.
          </p>
          <p className="text-base text-ink-muted leading-relaxed">
            Over the years, speed and scale took precedence over purity. We saw a gap —{' '}
            <strong className="text-forest">a disconnection between the farmer who grows and the kitchen that cooks.</strong>{' '}
            That is where Beej’s journey began.
          </p>
          <p className="text-base text-ink-muted leading-relaxed">
            We work hand-in-hand with Indian farming families, building long-term partnerships rooted in fair pay, sustainable practices and mutual respect.
            Our spices are <strong className="text-forest">grown with care, harvested at peak ripeness</strong> and processed at our own plant in{' '}
            <strong className="text-forest">Arandkhera Village, Kota (Rajasthan).</strong>
          </p>
          <p className="text-base text-ink-muted leading-relaxed">
            There, spices are <strong className="text-forest">cleaned, graded and minimally milled in small batches</strong> — creating local rural employment while keeping volatile oils intact.
          </p>
          {storiesData?.founderStory?.body && (
            <p className="text-base text-ink-muted leading-relaxed border-l-2 border-gold pl-4">
              {storiesData.founderStory.body}
            </p>
          )}
          <p className="text-base text-ink-muted leading-relaxed">
            So the next time you open a Beej jar, know this:{' '}
            <strong className="text-forest">you’re not just adding flavour — you’re adding trust, tradition and a touch of earth.</strong>
          </p>
          <p className="text-base font-bold text-forest">Beej — {siteConfig.brand.tagline}</p>

          <div className="pt-2 flex flex-wrap gap-3">
            <Link
              to="/traceability"
              className="tap-target inline-flex items-center gap-2 rounded-full bg-forest text-ivory font-bold text-sm px-6 py-3"
            >
              Explore Traceability <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/shop"
              className="tap-target inline-flex items-center gap-2 rounded-full border border-forest text-forest font-bold text-sm px-6 py-3"
            >
              Shop Spices
            </Link>
          </div>
        </div>

        <PhotoCard isDesktop={isDesktop} />
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  COMMITMENTS – desktop marquee / mobile swipe                       */
/* ------------------------------------------------------------------ */
function CommitmentCard({ c }) {
  return (
    <div className="shrink-0 w-[260px] sm:w-[290px] rounded-[14px] bg-white border border-forest/10 p-5 shadow-card">
      <div className="flex items-center gap-2 font-serif font-semibold text-lg text-forest mb-2">
        <ShieldCheck className="w-5 h-5 text-sage" />
        <span>{c.title}</span>
      </div>
      <p className="text-sm text-ink-muted leading-relaxed">{c.line}</p>
    </div>
  );
}

function CommitmentsSection({ isDesktop }) {
  const items = storiesData?.commitments || [];
  return (
    <section className="bg-ivory texture-paper pb-14 sm:pb-24 overflow-hidden">
      <div className="text-center mb-8 sm:mb-10 px-4">
        <p className="eyebrow text-soil">What we stand for</p>
        <h2 className="font-serif text-forest text-2xl sm:text-3xl mt-2">Our Commitments</h2>
      </div>

      {isDesktop ? (
        <div className="beej-marquee-wrap">
          <div className="beej-marquee">
            {[...items, ...items].map((c, i) => (
              <div key={`${c.id}-${i}`} className="mx-3">
                <CommitmentCard c={c} />
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="beej-hscroll flex gap-4 overflow-x-auto snap-x snap-mandatory px-5 pb-2">
          {items.map((c) => (
            <div key={c.id} className="snap-center">
              <CommitmentCard c={c} />
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  PAGE                                                               */
/* ------------------------------------------------------------------ */
export function OurStoryPage() {
  const isDesktop = useIsDesktop();

  usePageSeo({
    title: 'Our Story',
    description:
      'Jaisa Beej, Waisa Bhavishya. Learn how Beej Spices partners with Indian farmers and processes spices gently at Arandkhera Village, Kota.',
    path: '/our-story',
    jsonLd: buildBreadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: 'Our Story', path: '/our-story' },
    ]),
  });

  return (
    <main className="bg-ivory min-h-screen">
      <style>{`
        @keyframes beejMarquee { from{transform:translateX(0)} to{transform:translateX(-50%)} }
        .beej-marquee{display:flex;width:max-content;animation:beejMarquee 50s linear infinite}
        .beej-marquee-wrap:hover .beej-marquee{animation-play-state:paused}
        .beej-hscroll{-webkit-overflow-scrolling:touch;scrollbar-width:none}
        .beej-hscroll::-webkit-scrollbar{display:none}
        @media (prefers-reduced-motion: reduce){ .beej-marquee{animation:none} }
      `}</style>

      {isDesktop ? <StoryHeroDesktop /> : <StoryHeroMobile />}
      <PhilosophySection isDesktop={isDesktop} />
      <CommitmentsSection isDesktop={isDesktop} />
    </main>
  );
}