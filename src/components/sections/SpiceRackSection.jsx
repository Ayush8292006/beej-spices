import React, { useRef, useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ShoppingBag, ExternalLink, ArrowRight } from 'lucide-react';
import { productsData } from '../../data/productsData';
import { PackMockup, SpiceCornerArt } from '../SpiceArtwork';
import { RevealHeading } from '../RevealText';
import { SwipeCarousel } from '../SwipeCarousel';
import { useCart } from '../../context/CartContext';

gsap.registerPlugin(ScrollTrigger);

const FEATURED_PRODUCTS = productsData.filter((p) => p.featured);

const PUFF_OFFSETS = [
  { x: -38, y: -44, s: 7 },
  { x: 40, y: -38, s: 6 },
  { x: -24, y: -62, s: 5 },
  { x: 26, y: -58, s: 7 },
  { x: 0, y: -70, s: 5 },
  { x: -46, y: -18, s: 4 },
  { x: 46, y: -16, s: 5 },
];

function SpiceRackCard({ product }) {
  const { addToCart } = useCart();
  const [selectedSize, setSelectedSize] = useState(product.defaultSize);
  const [puffKey, setPuffKey] = useState(0);
  const [isPuffing, setIsPuffing] = useState(false);

  const triggerPuff = () => {
    setPuffKey((k) => k + 1);
    setIsPuffing(true);
    setTimeout(() => setIsPuffing(false), 650);
  };

  return (
    <article
      onMouseEnter={triggerPuff}
      onTouchStart={triggerPuff}
      className="spice-pack-card group relative h-full rounded-3xl bg-cream border border-soil/12 p-5 sm:p-6 flex flex-col justify-between shadow-warm hover:shadow-warm-lg transition-shadow"
    >
      {/* Top Row: Category & Editable Placeholder badge */}
      <div className="flex items-center justify-between gap-2 text-[11px] font-bold uppercase tracking-widest">
        <span className="text-cardamom">{product.category}</span>
        <span className="text-soil/50">{product.hindiName}</span>
      </div>

      {/* Pack Stage with Lift/Tilt + Spice Particle Puff */}
      <Link
        to={`/product/${product.slug}`}
        className="relative my-5 flex items-center justify-center h-52 sm:h-56"
      >
        {/* Soft Particle Puff */}
        {isPuffing &&
          PUFF_OFFSETS.map((pt, i) => (
            <motion.span
              key={`${puffKey}-${i}`}
              initial={{ x: 0, y: 0, scale: 0.4, opacity: 0.9 }}
              animate={{ x: pt.x, y: pt.y, scale: 1.1, opacity: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="absolute rounded-full pointer-events-none"
              style={{
                width: pt.s,
                height: pt.s,
                backgroundColor:
                  product.particleColors[i % product.particleColors.length],
              }}
            />
          ))}

        {/* Warm shelf halo */}
        <div
          className="absolute bottom-3 w-36 h-6 rounded-full blur-md opacity-20"
          style={{ backgroundColor: product.accentColor }}
          aria-hidden="true"
        />

        <div className="transition-transform duration-300 ease-out group-hover:-translate-y-3 group-hover:-rotate-2 active:scale-95">
          <PackMockup
            name={product.name}
            hindiName={product.hindiName}
            size={selectedSize}
            packBg={product.packBg}
            packText={product.packText}
            accentColor={product.accentColor}
            packType={product.packType}
            className="w-40 h-52 sm:w-44 sm:h-56"
          />
        </div>
      </Link>

      {/* Details */}
      <div className="space-y-3">
        <div className="flex items-baseline justify-between gap-2">
          <Link
            to={`/product/${product.slug}`}
            className="font-serif font-bold text-xl text-soil hover:text-chilli transition-colors"
          >
            {product.name}
          </Link>
          <span className="font-serif font-bold text-lg text-chilli shrink-0">
            {product.priceDisplay}
          </span>
        </div>

        <p className="text-xs sm:text-sm text-soil/75 leading-relaxed line-clamp-2">
          {product.tasteAndUse}
        </p>

        {/* Pack Size Selector */}
        <div className="flex flex-wrap gap-1.5 pt-1">
          {product.packSizes.map((sz) => (
            <button
              key={sz}
              type="button"
              onClick={() => setSelectedSize(sz)}
              className={`px-2.5 py-1 rounded-full text-xs font-semibold transition-colors ${
                selectedSize === sz
                  ? 'bg-soil text-cream'
                  : 'bg-sand text-soil/80 hover:bg-sand-dark'
              }`}
            >
              {sz}
            </button>
          ))}
        </div>

        {/* Actions */}
        <div className="pt-2 flex items-center gap-2">
          <button
            type="button"
            onClick={() => addToCart(product, selectedSize, 1)}
            className="tap-target flex-1 inline-flex items-center justify-center gap-1.5 rounded-full bg-turmeric text-soil font-bold text-xs sm:text-sm py-2.5 px-3 hover:bg-turmeric-light active:scale-95 transition-all"
          >
            <ShoppingBag className="w-4 h-4" />
            Add to cart
          </button>
          <a
            href={product.blinkitUrl}
            target="_blank"
            rel="noreferrer"
            className="tap-target inline-flex items-center justify-center gap-1 rounded-full border border-soil/20 bg-sand/60 text-soil font-semibold text-xs py-2.5 px-3 hover:border-chilli hover:text-chilli transition-colors"
            title="Buy on Blinkit"
          >
            Blinkit
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </article>
  );
}

export function SpiceRackSection() {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const mm = gsap.matchMedia();
    mm.add('(min-width: 1024px)', () => {
      const section = sectionRef.current;
      const track = trackRef.current;
      if (!section || !track) return;

      const getScrollAmount = () =>
        Math.max(0, track.scrollWidth - window.innerWidth + 96);

      const tween = gsap.to(track, {
        x: () => -getScrollAmount(),
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: () => `+=${getScrollAmount() + 260}`,
          pin: true,
          scrub: 0.85,
          invalidateOnRefresh: true,
          anticipatePin: 1,
        },
      });

      return () => {
        tween.scrollTrigger?.kill();
        tween.kill();
      };
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="spice-rack"
      className="relative bg-sand text-soil py-16 lg:py-0 lg:min-h-[100svh] lg:flex lg:flex-col lg:justify-center overflow-hidden texture-jute border-y border-soil/10"
    >
      <SpiceCornerArt
        type="chilli"
        color="#B3261E"
        className="w-44 h-44 absolute top-2 right-2"
      />

      <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 mb-8 lg:mb-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="eyebrow-label text-chilli mb-2">THE SPICE RACK</p>
            <RevealHeading
              lines={[
                <>Everyday essentials, <em className="italic text-chilli font-medium">extraordinary aroma.</em></>,
              ]}
              className="heading-xl font-serif font-bold text-soil"
            />
          </div>
          <div className="flex items-center gap-4">
            <span className="hidden lg:inline-block text-xs uppercase tracking-widest text-soil/60 font-semibold">
              Scroll to browse shelf →
            </span>
            <Link
              to="/shop"
              className="tap-target inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-soil text-cream font-semibold text-sm hover:bg-chilli transition-colors"
            >
              View All Spices <ArrowRight className="w-4 h-4 text-turmeric" />
            </Link>
          </div>
        </div>
      </div>

      {/* Mobile & Tablet: Swipe-Snap Horizontal Carousel */}
      <div className="relative z-10 lg:hidden px-4 sm:px-6">
        <SwipeCarousel
          itemCount={FEATURED_PRODUCTS.length}
          ariaLabel="Beej Spices featured spice rack"
        >
          {FEATURED_PRODUCTS.map((product) => (
            <div key={product.id} className="snap-card">
              <SpiceRackCard product={product} />
            </div>
          ))}
        </SwipeCarousel>
      </div>

      {/* Desktop: Pinned Horizontal Scroll Track */}
      <div className="relative z-10 hidden lg:block overflow-visible">
        <div
          ref={trackRef}
          className="flex items-stretch gap-6 pl-8 xl:pl-[max(2rem,calc((100vw-80rem)/2+2rem))] pr-16 w-max will-change-transform"
        >
          {FEATURED_PRODUCTS.map((product) => (
            <div key={product.id} className="w-[330px] xl:w-[350px] shrink-0">
              <SpiceRackCard product={product} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
