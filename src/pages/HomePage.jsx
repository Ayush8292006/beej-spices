import React, { useState, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Globe,
  MapPin,
  Search,
  CheckCircle2,
  ShieldCheck,
  Factory,
  Sparkles,
} from 'lucide-react';
import categoriesData from '../data/categories.json';
import productsData from '../data/products.json';
import partnershipsData from '../data/partnerships.json';
import traceabilityData from '../data/traceability.json';
import storiesData from '../data/storiesAndReviews.json';
import { getPublishedProducts } from '../utils/ecommerce';
import { usePageSeo } from '../utils/seo';
import { MediaFrame } from '../components/MediaFrame';
import { ProductCard } from '../components/ProductCard';
import { RevealOnScroll } from '../components/RevealOnScroll';
import {
  SeedIcon,
  SproutIcon,
  LeafIcon,
  GrainIcon,
  BotanicalIcon,
  OrganicDivider,
} from '../components/BotanicalIcons';

const MANUFACTURING_CAPABILITIES = [
  'Cleaning',
  'Grading',
  'Grinding',
  'Blending',
  'Packing',
  'Quality checks',
];

const HERO_SLIDES = [
  {
    src: '/optimized/1-39-51-pm.webp',
    fallback: '/WhatsApp Image 2026-12-04 at 1.39.51 PM.jpeg',
    alt: 'Beej Natural Flax Seeds 200g jar on natural jute cloth',
    label: 'Natural Flax Seeds • 200g',
  },
  {
    src: '/optimized/1-39-46-pm-1.webp',
    fallback: '/WhatsApp Image 2026-12-04 at 1.39.46 PM (1).jpeg',
    alt: 'Beej Raw Chia Seeds 200g jar with glass bowl',
    label: 'Raw Chia Seeds • 200g',
  },
  {
    src: '/optimized/1-39-45-pm-3.webp',
    fallback: '/WhatsApp Image 2026-12-04 at 1.39.45 PM (3).jpeg',
    alt: 'Beej Raw Pumpkin Seeds 200g jar and ceramic bowl',
    label: 'Raw Pumpkin Seeds • 200g',
  },
  {
    src: '/optimized/1-39-52-pm-2.webp',
    fallback: '/WhatsApp Image 2026-12-04 at 1.39.52 PM (2).jpeg',
    alt: 'Beej Muskmelon Seeds 200g jar with brass bowl',
    label: 'Muskmelon Seeds • 200g',
  },
];

export function HomePage() {
  usePageSeo({
    title: 'BEEJ SPICES — Traceable Spices | Jaisa Beej, Waisa Bhavishya.',
    description:
      'Premium traceable Indian spices. Carefully sourced from farmers, processed gently at Arandkhera, Kota, and crafted for your kitchen.',
    path: '/',
  });

  const [heroIdx, setHeroIdx] = useState(0);
  const [batchInput, setBatchInput] = useState('BJ-KOTA-2604');
  const [batchResult, setBatchResult] = useState(traceabilityData.demoBatches[0]);
  const [batchNotFound, setBatchNotFound] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mq.matches) return;
    const timer = setInterval(() => {
      setHeroIdx((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 3500);
    return () => clearInterval(timer);
  }, []);

  const featuredProducts = useMemo(() => {
    const published = getPublishedProducts(productsData);
    return published.filter((p) => p.featured || p.bestseller).slice(0, 8);
  }, []);

  useEffect(() => {
    // Keep default demo batch visible on mount
    setBatchResult(traceabilityData.demoBatches[0]);
  }, []);

  const handleBatchTrace = (e) => {
    e.preventDefault();
    const code = batchInput.trim().toUpperCase();
    const match = traceabilityData.demoBatches.find((b) => b.batchCode === code);
    if (match) {
      setBatchResult(match);
      setBatchNotFound(false);
    } else {
      setBatchResult(null);
      setBatchNotFound(true);
    }
  };

  return (
    <main>
      {/* 1. HERO SECTION */}
      <section className="bg-ivory texture-paper relative">
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-5">
              <p className="eyebrow text-soil inline-flex items-center gap-2">
                <SproutIcon className="w-4 h-4 text-forest" />
                <span>Rooted in Indian Farms</span>
              </p>
              <h1 className="heading-hero font-serif text-forest">
                Good food begins with a good seed.
              </h1>
              <p className="text-base sm:text-lg text-ink-muted leading-relaxed max-w-xl">
                Premium traceable spices. Carefully sourced. Crafted for your kitchen.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <Link
                  to="/shop"
                  className="tap-target inline-flex items-center justify-center gap-2 rounded-full bg-forest text-ivory font-bold text-sm px-7 py-3.5 hover:bg-forest-deep transition-colors"
                >
                  <span>Shop Now</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/partner/retail-partnership"
                  className="tap-target inline-flex items-center justify-center gap-2 rounded-full border border-forest text-forest font-bold text-sm px-7 py-3.5 hover:bg-ivory-warm transition-colors"
                >
                  <span>Partner With Us</span>
                </Link>
              </div>
              <p className="text-xs text-ink-subtle pt-1">
                Tagline: <span className="font-serif italic text-soil">Jaisa Beej, Waisa Bhavishya.</span>
              </p>
            </div>

            <div className="lg:col-span-6">
              <div className="relative max-w-md lg:max-w-lg mx-auto">
                <div className="relative overflow-hidden rounded-[16px] border border-forest/10 bg-white shadow-card-hover aspect-[4/5] sm:aspect-square">
                  {HERO_SLIDES.map((slide, idx) => (
                    <picture
                      key={slide.src}
                      className={`absolute inset-0 w-full h-full transition-all duration-1000 ease-in-out ${
                        idx === heroIdx
                          ? 'opacity-100 scale-100 z-10'
                          : 'opacity-0 scale-[1.03] z-0 pointer-events-none'
                      }`}
                    >
                      <source srcSet={slide.src} type="image/webp" />
                      <img
                        src={slide.fallback}
                        alt={slide.alt}
                        width={800}
                        height={800}
                        loading={idx === 0 ? 'eager' : 'lazy'}
                        fetchPriority={idx === 0 ? 'high' : 'auto'}
                        className="w-full h-full object-cover"
                      />
                    </picture>
                  ))}
                </div>
                <div className="mt-3 flex items-center justify-between text-xs text-ink-muted px-1">
                  <span>{HERO_SLIDES[heroIdx].label}</span>
                  <div className="flex items-center gap-1.5" role="group" aria-label="Hero product slides">
                    {HERO_SLIDES.map((s, idx) => (
                      <button
                        key={s.src}
                        type="button"
                        onClick={() => setHeroIdx(idx)}
                        aria-label={`Show ${s.label}`}
                        className={`h-2 rounded-full transition-all ${
                          idx === heroIdx ? 'w-5 bg-forest' : 'w-2 bg-forest/25 hover:bg-forest/50'
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. TRUST STRIP (Dark Green Animated Marquee) */}
      <section aria-label="Brand trust pillars" className="bg-forest text-ivory border-y border-gold/20 overflow-hidden">
        <div className="py-4">
          <div className="animate-trust-marquee">
            {[0, 1].map((dup) => (
              <div key={dup} className="flex items-center gap-8 sm:gap-12 pr-8 sm:pr-12 shrink-0">
                {[
                  { label: 'Farm Sourced', Icon: SeedIcon },
                  { label: 'Traceable', Icon: SproutIcon },
                  { label: 'Quality Tested', Icon: LeafIcon },
                  { label: 'Natural Goodness', Icon: GrainIcon },
                  { label: 'Zero Added Colours', Icon: SeedIcon },
                  { label: 'Processed in Kota', Icon: SproutIcon },
                ].map(({ label, Icon }) => (
                  <div key={`${dup}-${label}`} className="flex items-center gap-2.5 shrink-0">
                    <span className="w-8 h-8 rounded-full bg-ivory/10 border border-gold/30 flex items-center justify-center text-gold shrink-0">
                      <Icon className="w-4 h-4" />
                    </span>
                    <span className="text-xs sm:text-sm font-semibold tracking-wide text-ivory whitespace-nowrap">
                      {label}
                    </span>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. SHOP BY CATEGORY (9 Categories) */}
      <section className="py-14 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealOnScroll>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div>
                <p className="eyebrow text-soil mb-1.5">Explore Our Collections</p>
                <h2 className="heading-xl font-serif text-forest">Shop by category</h2>
              </div>
              <Link
                to="/shop"
                className="text-sm font-bold text-forest hover:text-terracotta inline-flex items-center gap-1"
              >
                View full catalog <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>

            {/* Mobile: Horizontal snap row; Tablet/Desktop: Clean responsive grid */}
            <div className="snap-row md:grid md:grid-cols-3 lg:grid-cols-5 md:gap-5">
              {categoriesData.map((cat) => (
                <Link
                  key={cat.id}
                  to={cat.slug === 'horeca-bulk' ? '/partner/private-label-manufacturing' : `/shop/${cat.slug}`}
                  className="snap-item w-[46vw] sm:w-[32vw] md:w-auto group rounded-[14px] bg-ivory border border-forest/10 p-3 hover:border-forest/35 hover:shadow-card transition-all"
                >
                  <MediaFrame
                    src={cat.image}
                    fallbackSrc={cat.fallbackImage}
                    alt={cat.alt}
                    placeholderLabel="Image coming soon"
                    aspect="aspect-square"
                    rounded="rounded-[12px]"
                    imgClassName="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                  <h3 className="mt-3 font-serif font-semibold text-base text-forest group-hover:text-terracotta">
                    {cat.name}
                  </h3>
                  <p className="text-xs text-ink-muted line-clamp-1 mt-0.5">
                    {cat.description}
                  </p>
                </Link>
              ))}
            </div>
          </RevealOnScroll>
        </div>
      </section>

      {/* 4. FEATURED PRODUCTS & BESTSELLERS */}
      <section className="py-14 sm:py-20 bg-ivory texture-paper relative">
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealOnScroll>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div>
                <p className="eyebrow text-terracotta mb-1.5">Signature Spices & Naturals</p>
                <h2 className="heading-xl font-serif text-forest">
                  Featured products & bestsellers
                </h2>
              </div>
              <Link
                to="/shop"
                className="text-sm font-bold text-forest hover:text-terracotta inline-flex items-center gap-1"
              >
                Shop all products <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="snap-row md:grid md:grid-cols-2 lg:grid-cols-4 md:gap-5">
              {featuredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  className="snap-item w-[74vw] sm:w-[46vw] md:w-auto"
                />
              ))}
            </div>
          </RevealOnScroll>
        </div>
      </section>

      {/* 5. REGIONAL SOURCING STORIES */}
      <section className="py-14 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealOnScroll>
            <div className="max-w-2xl mb-9">
              <p className="eyebrow text-soil mb-1.5">Taste the Origin</p>
              <h2 className="heading-xl font-serif text-forest">
                Regional sourcing stories
              </h2>
              <p className="mt-2 text-sm sm:text-base text-ink-muted">
                Every spice carries the soil, climate, and care of the region where it grew.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {storiesData.regionalStories.map((story) => (
                <article
                  key={story.id}
                  className="rounded-[14px] bg-ivory border border-forest/10 p-3.5 flex flex-col justify-between hover:shadow-card transition-shadow"
                >
                  <div>
                    <MediaFrame
                      src={story.image}
                      fallbackSrc={story.fallbackImage}
                      alt={story.alt}
                      placeholderLabel={story.imageLabel || 'Image coming soon'}
                      aspect="aspect-[3/4]"
                      rounded="rounded-[12px]"
                    />
                    <span className="mt-3.5 inline-block px-2.5 py-1 rounded-full bg-sage-soft text-[11px] font-bold tracking-wider uppercase text-forest">
                      {story.regionTag}
                    </span>
                    <h3 className="mt-2 font-serif font-semibold text-xl text-forest">
                      {story.title}
                    </h3>
                    <p className="mt-1 text-xs font-medium text-soil">
                      {story.subtitle}
                    </p>
                    <p className="mt-2 text-xs sm:text-sm text-ink-muted leading-relaxed">
                      {story.description}
                    </p>
                  </div>
                  <Link
                    to={`/product/${story.productSlug}`}
                    className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-forest hover:text-terracotta"
                  >
                    Explore harvest <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </article>
              ))}
            </div>
          </RevealOnScroll>
        </div>
      </section>

      {/* 6. FARM-TO-KITCHEN TRACEABILITY (5 Steps + Batch Lookup) */}
      <section className="py-14 sm:py-20 bg-ivory texture-paper relative">
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealOnScroll>
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-10">
              <div className="max-w-2xl">
                <p className="eyebrow text-forest mb-1.5">Know Your Food</p>
                <h2 className="heading-xl font-serif text-forest">
                  Farm-to-kitchen traceability
                </h2>
                <p className="mt-2 text-sm sm:text-base text-ink-muted">
                  From training farmers in IPM and natural inputs to minimal processing at Arandkhera, Kota—follow every pack back to its harvest.
                </p>
              </div>
              <Link
                to="/traceability"
                className="text-sm font-bold text-forest hover:text-terracotta inline-flex items-center gap-1 shrink-0"
              >
                Full traceability journey <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {/* 5-Step Visual Timeline */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 mb-10">
              {traceabilityData.steps.map((st) => (
                <div
                  key={st.step}
                  className="rounded-[14px] bg-white border border-forest/12 p-5 flex flex-col justify-between shadow-card"
                >
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-xs font-bold text-gold-dark tracking-widest">
                        STEP {st.step}
                      </span>
                      <span className="w-9 h-9 rounded-full bg-ivory-warm flex items-center justify-center text-forest">
                        <BotanicalIcon name={st.icon} className="w-4 h-4" />
                      </span>
                    </div>
                    <h3 className="font-serif font-semibold text-lg text-forest">
                      {st.title}
                    </h3>
                    <p className="text-xs font-semibold text-sage mt-0.5">
                      {st.subtitle}
                    </p>
                    <p className="mt-2 text-xs text-ink-muted leading-relaxed">
                      {st.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Interactive Trace Your Pack Batch Field */}
            <div className="rounded-[16px] bg-white border border-forest/15 p-5 sm:p-8 shadow-card">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                <div className="lg:col-span-5 space-y-3">
                  <p className="eyebrow text-terracotta">Trace Your Pack (Demo)</p>
                  <h3 className="font-serif font-semibold text-2xl text-forest">
                    Check harvest & facility origin
                  </h3>
                  <form onSubmit={handleBatchTrace} className="flex gap-2">
                    <div className="relative flex-1">
                      <Search className="w-4 h-4 text-ink-subtle absolute left-3.5 top-1/2 -translate-y-1/2" aria-hidden="true" />
                      <input
                        type="text"
                        value={batchInput}
                        onChange={(e) => setBatchInput(e.target.value)}
                        placeholder="Enter batch code e.g. BJ-KOTA-2604"
                        aria-label="Batch code"
                        className="w-full rounded-full bg-ivory border border-forest/20 pl-10 pr-4 py-2.5 text-sm font-medium uppercase focus:outline-none focus:border-forest"
                      />
                    </div>
                    <button
                      type="submit"
                      className="tap-target px-5 rounded-full bg-forest text-ivory text-sm font-bold hover:bg-forest-deep transition-colors"
                    >
                      Trace
                    </button>
                  </form>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    <span className="text-[11px] text-ink-subtle mr-1 self-center">Try:</span>
                    {traceabilityData.demoBatches.map((b) => (
                      <button
                        key={b.batchCode}
                        type="button"
                        onClick={() => {
                          setBatchInput(b.batchCode);
                          setBatchResult(b);
                          setBatchNotFound(false);
                        }}
                        className="px-2.5 py-1 rounded-full bg-ivory-warm text-[11px] font-semibold text-forest hover:bg-gold/25 transition-colors"
                      >
                        {b.batchCode}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="lg:col-span-7">
                  {batchResult ? (
                    <div className="rounded-[14px] bg-ivory border border-forest/15 p-5 space-y-2.5">
                      <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-forest/10">
                        <span className="inline-flex items-center gap-1.5 text-xs font-bold text-forest">
                          <CheckCircle2 className="w-4 h-4 text-forest" />
                          Verified Demo Batch: {batchResult.batchCode}
                        </span>
                        <span className="text-xs font-medium text-soil">
                          {batchResult.harvestWindow}
                        </span>
                      </div>
                      <p className="font-serif font-semibold text-lg text-forest">
                        {batchResult.product}
                      </p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-ink-muted">
                        <p><strong className="text-ink">Origin:</strong> {batchResult.region}</p>
                        <p><strong className="text-ink">Processed:</strong> {batchResult.processedAt}</p>
                        <p><strong className="text-ink">Grower Collective:</strong> {batchResult.farmerGroup}</p>
                        <p><strong className="text-ink">Quality:</strong> {batchResult.qualityNotes}</p>
                      </div>
                    </div>
                  ) : batchNotFound ? (
                    <div className="rounded-[14px] bg-ivory border border-terracotta/30 p-5 text-sm text-terracotta">
                      Batch code &ldquo;{batchInput}&rdquo; was not found in the demo dataset. Try one of the sample batch codes on the left.
                    </div>
                  ) : null}
                </div>
              </div>
            </div>
          </RevealOnScroll>
        </div>
      </section>

      <OrganicDivider topColor="#FAF7EF" bottomColor="#203D2B" />

      {/* 7. BUSINESS PARTNERSHIP OPPORTUNITIES (7 Cards) */}
      <section className="py-14 sm:py-20 bg-forest text-ivory">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealOnScroll>
            <div className="text-center max-w-2xl mx-auto mb-10">
              <p className="eyebrow text-gold mb-2">Grow With Beej</p>
              <h2 className="heading-xl font-serif text-ivory">
                Your dream. Your business. Our expertise.
              </h2>
              <p className="mt-2.5 text-sm sm:text-base text-ivory/80">
                Choose a transparent partnership model tailored to your city, store format, or global market.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5">
              {partnershipsData.map((partner) => (
                <Link
                  key={partner.id}
                  to={`/partner/${partner.slug}`}
                  className="group rounded-[14px] bg-forest-deep/80 border border-ivory/15 p-4 flex flex-col justify-between hover:border-gold/60 transition-all"
                >
                  <div>
                    <MediaFrame
                      src={partner.image}
                      alt={partner.title}
                      placeholderLabel={partner.imageLabel || 'Image coming soon'}
                      aspect="aspect-[16/10]"
                      rounded="rounded-[10px]"
                      className="bg-ivory/95 text-forest"
                    />
                    <div className="mt-3.5 flex items-center justify-between text-xs font-bold text-gold">
                      <span>{partner.number}</span>
                      <ArrowRight className="w-4 h-4 opacity-70 group-hover:translate-x-0.5 transition-transform" />
                    </div>
                    <h3 className="mt-1 font-serif font-semibold text-lg text-ivory group-hover:text-gold-light">
                      {partner.title}
                    </h3>
                    <p className="mt-1.5 text-xs text-ivory/75 leading-relaxed">
                      {partner.shortDesc}
                    </p>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-gold-light">
                    Explore opportunity →
                  </span>
                </Link>
              ))}
            </div>
          </RevealOnScroll>
        </div>
      </section>

      {/* 8. MANUFACTURING & PRIVATE LABELLING BAND */}
      <section className="py-14 sm:py-16 bg-forest-deep text-ivory border-t border-ivory/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealOnScroll>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-6 space-y-4">
                <p className="eyebrow text-gold inline-flex items-center gap-2">
                  <Factory className="w-4 h-4" aria-hidden="true" />
                  <span>Manufacturing & Private Labelling</span>
                </p>
                <h2 className="heading-xl font-serif text-ivory">
                  Build your own food & spice brand with Beej.
                </h2>
                <p className="text-sm sm:text-base text-ivory/80 leading-relaxed max-w-xl">
                  From direct Rajasthan procurement to custom grinding, blending, and retail pouch/jar packing at our Arandkhera, Kota facility.
                </p>
                <div className="pt-1">
                  <Link
                    to="/partner/private-label-manufacturing"
                    className="tap-target inline-flex items-center justify-center gap-2 rounded-full bg-gold text-forest-deep font-bold text-sm px-7 py-3.5 hover:bg-gold-light transition-colors"
                  >
                    <span>Discuss Private Labelling</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {MANUFACTURING_CAPABILITIES.map((cap, idx) => (
                    <div
                      key={cap}
                      className="rounded-[12px] bg-ivory/5 border border-ivory/15 p-4"
                    >
                      <span className="text-[11px] font-bold text-gold">0{idx + 1}</span>
                      <p className="mt-1 font-serif font-semibold text-base text-ivory">
                        {cap}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </RevealOnScroll>
        </div>
      </section>

      <OrganicDivider topColor="#172E21" bottomColor="#FAF7EF" flip />

      {/* 9. INTERNATIONAL OPPORTUNITIES */}
      <section className="py-14 sm:py-16 bg-ivory texture-paper relative">
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <RevealOnScroll>
            <div className="w-12 h-12 rounded-full bg-forest/10 text-forest flex items-center justify-center mx-auto mb-3">
              <Globe className="w-6 h-6" aria-hidden="true" />
            </div>
            <p className="eyebrow text-soil">Beyond Borders</p>
            <h2 className="heading-xl font-serif text-forest">
              Indian Roots. Global Ambitions.
            </h2>
            <p className="text-sm sm:text-base text-ink-muted max-w-2xl mx-auto leading-relaxed">
              Bring Beej to your country. We welcome international franchise, import, distribution, and retail partnerships subject to country-specific food import norms.
            </p>
            <div className="pt-2">
              <Link
                to="/partner/international-partnership"
                className="tap-target inline-flex items-center justify-center gap-2 rounded-full bg-forest text-ivory font-bold text-sm px-7 py-3.5 hover:bg-forest-deep transition-colors"
              >
                <span>Become a Global Partner</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </RevealOnScroll>
        </div>
      </section>

      {/* 10. FOUNDER STORY, CUSTOMER REVIEWS, STORE LOCATOR & COMMITMENT STRIP */}
      <section className="py-14 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {/* Founder Story */}
          <RevealOnScroll>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div className="lg:col-span-5">
                <MediaFrame
                  src={storiesData.founderStory.image}
                  alt="Beej Spices farmer and founder story"
                  placeholderLabel={storiesData.founderStory.founderNote}
                  aspect="aspect-[3/4]"
                  rounded="rounded-[16px]"
                />
              </div>
              <div className="lg:col-span-7 space-y-4">
                <p className="eyebrow text-soil">{storiesData.founderStory.eyebrow}</p>
                <h2 className="heading-xl font-serif text-forest">
                  {storiesData.founderStory.headline}
                </h2>
                <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
                  {storiesData.founderStory.body}
                </p>
                <div className="pt-2 flex flex-wrap gap-3">
                  <Link
                    to="/our-story"
                    className="tap-target inline-flex items-center gap-2 rounded-full border border-forest text-forest font-bold text-sm px-6 py-3 hover:bg-ivory transition-colors"
                  >
                    Read Our Story <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
          </RevealOnScroll>

          {/* Customer Reviews (Static Simple Cards) */}
          <RevealOnScroll>
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
                <div>
                  <p className="eyebrow text-terracotta mb-1">From Home Kitchens</p>
                  <h2 className="heading-lg font-serif text-forest">
                    Loved by mindful cooks
                  </h2>
                </div>
                <span className="text-xs text-ink-subtle">
                  Editable placeholder reviews in storiesAndReviews.json
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {storiesData.customerReviews.map((rev) => (
                  <blockquote
                    key={rev.id}
                    className="rounded-[14px] bg-ivory border border-forest/10 p-6 flex flex-col justify-between"
                  >
                    <p className="text-sm text-ink leading-relaxed">
                      &ldquo;{rev.quote}&rdquo;
                    </p>
                    <footer className="mt-4 pt-3 border-t border-forest/10 flex items-center justify-between text-xs">
                      <span className="font-bold text-forest">
                        {rev.name}, {rev.city}
                      </span>
                      <span className="text-soil font-medium">{rev.product}</span>
                    </footer>
                  </blockquote>
                ))}
              </div>
            </div>
          </RevealOnScroll>

          {/* Store Locator Teaser + Our Commitment Strip */}
          <RevealOnScroll>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
              {/* Store Locator Teaser */}
              <div className="lg:col-span-5 rounded-[16px] bg-forest text-ivory p-6 sm:p-8 flex flex-col justify-between">
                <div className="space-y-3">
                  <p className="eyebrow text-gold inline-flex items-center gap-1.5">
                    <MapPin className="w-4 h-4" />
                    <span>Visit Our Flagship Store</span>
                  </p>
                  <h3 className="font-serif font-semibold text-2xl text-ivory">
                    Sector 31, NH-48, Gurugram
                  </h3>
                  <p className="text-sm text-ivory/80 leading-relaxed">
                    Right on the Delhi–Jaipur Highway with ample parking—approx. 20–25 minutes from IGI Airport. Also available across Gurugram, Manesar, Rewari, Kota, Blinkit, Amazon & Flipkart.
                  </p>
                </div>
                <div className="pt-5">
                  <Link
                    to="/stores"
                    className="tap-target inline-flex items-center gap-2 rounded-full bg-gold text-forest-deep font-bold text-sm px-6 py-3 hover:bg-gold-light transition-colors"
                  >
                    <span>Find Stores & Channels</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>

              {/* Our Commitment Strip */}
              <div className="lg:col-span-7 rounded-[16px] bg-ivory border border-forest/15 p-6 sm:p-8 flex flex-col justify-between">
                <div>
                  <p className="eyebrow text-soil inline-flex items-center gap-1.5 mb-2">
                    <Sparkles className="w-3.5 h-3.5 text-forest" />
                    <span>Our Commitment</span>
                  </p>
                  <h3 className="font-serif font-semibold text-2xl text-forest mb-5">
                    Responsible growth at every step
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {storiesData.commitments.map((c) => (
                      <div key={c.id} className="rounded-[12px] bg-white border border-forest/10 p-4">
                        <div className="flex items-center gap-2 text-sm font-serif font-semibold text-forest">
                          <ShieldCheck className="w-4 h-4 text-sage shrink-0" />
                          <span>{c.title}</span>
                        </div>
                        <p className="mt-1 text-xs text-ink-muted leading-relaxed">
                          {c.line}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </RevealOnScroll>
        </div>
      </section>
    </main>
  );
}
