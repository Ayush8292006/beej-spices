import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  ArrowLeft,
  Plus,
  Minus,
  ShoppingBag,
  MapPin,
  ShieldCheck,
  ExternalLink,
  Sprout,
} from 'lucide-react';
import { getProductBySlug, productsData } from '../data/productsData';
import { images } from '../data/images';
import { PackMockup } from '../components/SpiceArtwork';
import { SmartImage } from '../components/SmartImage';
import { SwipeCarousel } from '../components/SwipeCarousel';
import { useCart } from '../context/CartContext';

const TABS = ['Description', 'How to use', 'Storage', 'Reviews'];

export function ProductPage() {
  const { slug } = useParams();
  const product = getProductBySlug(slug) || productsData[0];
  const { addToCart } = useCart();

  const [activeMedia, setActiveMedia] = useState('pack'); // 'pack' | 'photo'
  const [selectedSize, setSelectedSize] = useState(product.defaultSize);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('Description');

  useEffect(() => {
    setSelectedSize(product.defaultSize);
    setQuantity(1);
    setActiveMedia('pack');
    setActiveTab('Description');
    document.title = `${product.name} — BEEJ SPICES | Farm-to-Kitchen`;
  }, [product]);

  const spicePhoto = images[product.imageKey] || images.heroSpices;
  const related = productsData.filter((p) => p.id !== product.id).slice(0, 4);

  const productSchema = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: `${product.name} — Beej Spices`,
    description: product.description,
    brand: { '@type': 'Brand', name: 'Beej Spices' },
    category: product.category,
    image: spicePhoto.url,
  };

  return (
    <main className="pt-28 sm:pt-32 pb-20 bg-cream min-h-screen">
      {/* Product JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <Link
          to="/shop"
          className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-soil/75 hover:text-chilli mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Spice Shop
        </Link>

        {/* Main 2-Col Product Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left: Gallery */}
          <div className="lg:col-span-6 space-y-4">
            <div className="rounded-3xl bg-sand/75 border border-soil/10 aspect-[4/3] sm:aspect-square flex items-center justify-center overflow-hidden relative p-6">
              {activeMedia === 'pack' ? (
                <PackMockup
                  name={product.name}
                  hindiName={product.hindiName}
                  size={selectedSize}
                  packBg={product.packBg}
                  packText={product.packText}
                  accentColor={product.accentColor}
                  packType={product.packType}
                  className="w-56 h-72 sm:w-72 sm:h-96 drop-shadow-xl"
                />
              ) : (
                <SmartImage
                  src={spicePhoto.url}
                  alt={spicePhoto.alt}
                  className="absolute inset-0 w-full h-full"
                />
              )}
            </div>

            {/* Thumbnail Switcher */}
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setActiveMedia('pack')}
                className={`p-3 rounded-2xl border-2 text-xs font-bold flex items-center justify-center gap-2 transition-colors ${
                  activeMedia === 'pack'
                    ? 'border-chilli bg-sand text-soil'
                    : 'border-soil/10 bg-cream text-soil/70 hover:border-soil/30'
                }`}
              >
                Pack Mockup View
              </button>
              <button
                type="button"
                onClick={() => setActiveMedia('photo')}
                className={`p-3 rounded-2xl border-2 text-xs font-bold flex items-center justify-center gap-2 transition-colors ${
                  activeMedia === 'photo'
                    ? 'border-chilli bg-sand text-soil'
                    : 'border-soil/10 bg-cream text-soil/70 hover:border-soil/30'
                }`}
              >
                Raw Spice Close-Up
              </button>
            </div>
          </div>

          {/* Right: Details & Purchase Controls */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <div className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-widest text-cardamom mb-2">
                <span>{product.category}</span>
                <span>•</span>
                <span className="font-devanagari text-sm normal-case text-soil/75">
                  {product.hindiName}
                </span>
              </div>
              <h1 className="heading-xl font-serif font-bold text-soil">
                {product.name}
              </h1>
              <p className="mt-2.5 text-base text-soil/80 leading-relaxed">
                {product.tasteAndUse}
              </p>
            </div>

            {/* Price Placeholder */}
            <div className="flex items-baseline gap-3 pb-4 border-b border-soil/10">
              <span className="font-serif font-bold text-3xl text-chilli">
                {product.priceDisplay}
              </span>
              <span className="text-xs text-soil/60">
                Editable price placeholder • Pack size: {selectedSize}
              </span>
            </div>

            {/* Pack Size Selector */}
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-soil/70 mb-2.5">
                Select Pack Size
              </p>
              <div className="flex flex-wrap gap-2">
                {product.packSizes.map((sz) => (
                  <button
                    key={sz}
                    type="button"
                    onClick={() => setSelectedSize(sz)}
                    className={`tap-target px-4 py-2 rounded-full text-sm font-bold border transition-all ${
                      selectedSize === sz
                        ? 'bg-soil text-cream border-soil'
                        : 'bg-sand/70 text-soil border-soil/15 hover:border-soil'
                    }`}
                  >
                    {sz}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity + CTAs */}
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-3">
                <div className="inline-flex items-center rounded-full border border-soil/20 bg-sand/60">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                    className="tap-target w-11 h-11 inline-flex items-center justify-center hover:text-chilli"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="w-8 text-center font-bold text-base">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => q + 1)}
                    aria-label="Increase quantity"
                    className="tap-target w-11 h-11 inline-flex items-center justify-center hover:text-chilli"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => addToCart(product, selectedSize, quantity, false)}
                  className="tap-target flex-1 min-w-[160px] inline-flex items-center justify-center gap-2 rounded-full bg-turmeric text-soil font-bold text-sm sm:text-base py-3.5 px-6 hover:bg-turmeric-light active:scale-95 transition-all"
                >
                  <ShoppingBag className="w-4 h-4" />
                  Add to cart
                </button>

                <button
                  type="button"
                  onClick={() => addToCart(product, selectedSize, quantity, true)}
                  className="tap-target inline-flex items-center justify-center rounded-full bg-chilli text-cream font-bold text-sm sm:text-base py-3.5 px-6 hover:bg-chilli-dark active:scale-95 transition-all"
                >
                  Buy now
                </button>
              </div>

              <a
                href={product.blinkitUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-soil/75 hover:text-chilli pt-1"
              >
                Need it in minutes? Buy on Blinkit
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>

            {/* Origin / Traceability Card */}
            <div className="rounded-2xl bg-cardamom text-cream p-5 space-y-2 border border-cardamom-light/30">
              <div className="flex items-center gap-2 text-turmeric text-xs font-bold uppercase tracking-widest">
                <Sprout className="w-4 h-4" />
                ORIGIN & TRACEABILITY
              </div>
              <p className="font-serif font-semibold text-lg leading-snug">
                Grown by farmers near Kota, processed at Arandkhera
              </p>
              <p className="text-xs sm:text-sm text-cream/85 leading-relaxed">
                {product.origin}
              </p>
              <div className="flex flex-wrap gap-3 pt-1 text-[11px] text-cream/85 font-medium">
                <span className="inline-flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-turmeric" />
                  No added colours
                </span>
                <span className="inline-flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-turmeric" />
                  Arandkhera Village, Kota
                </span>
              </div>
            </div>

            {/* Tabs (Horizontally scrollable chip row on mobile) */}
            <div className="pt-2">
              <div
                className="flex items-center gap-2 overflow-x-auto no-scrollbar border-b border-soil/15 pb-3"
                role="tablist"
              >
                {TABS.map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    role="tab"
                    aria-selected={activeTab === tab}
                    onClick={() => setActiveTab(tab)}
                    className={`shrink-0 px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition-colors ${
                      activeTab === tab
                        ? 'bg-soil text-cream'
                        : 'bg-sand/70 text-soil/75 hover:bg-sand'
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>

              <div className="pt-4 text-sm sm:text-base text-soil/80 leading-relaxed min-h-[100px]">
                {activeTab === 'Description' && <p>{product.description}</p>}
                {activeTab === 'How to use' && <p>{product.howToUse}</p>}
                {activeTab === 'Storage' && <p>{product.storage}</p>}
                {activeTab === 'Reviews' && (
                  <div className="space-y-3">
                    {product.reviews.map((rev, idx) => (
                      <div
                        key={idx}
                        className="p-4 rounded-2xl bg-sand/60 border border-soil/10"
                      >
                        <p className="text-sm text-soil">“{rev.text}”</p>
                        <p className="text-xs font-bold text-soil/65 mt-1.5">
                          — {rev.author}, {rev.city}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Related Spices Carousel */}
        <section className="mt-16 sm:mt-24 pt-12 border-t border-soil/10">
          <div className="flex items-end justify-between gap-4 mb-8">
            <div>
              <p className="eyebrow-label text-chilli mb-1">PAIR WITH</p>
              <h2 className="heading-lg font-serif font-bold text-soil">
                More From the Spice Rack
              </h2>
            </div>
            <Link
              to="/shop"
              className="text-sm font-bold text-chilli hover:underline"
            >
              View all →
            </Link>
          </div>

          {/* Mobile: Swipe Carousel */}
          <div className="md:hidden">
            <SwipeCarousel itemCount={related.length} ariaLabel="Related spices">
              {related.map((p) => (
                <Link
                  key={p.id}
                  to={`/product/${p.slug}`}
                  className="snap-card rounded-3xl bg-sand/65 border border-soil/10 p-5 flex flex-col items-center text-center"
                >
                  <PackMockup
                    name={p.name}
                    hindiName={p.hindiName}
                    size={p.defaultSize}
                    packBg={p.packBg}
                    packText={p.packText}
                    accentColor={p.accentColor}
                    packType={p.packType}
                    className="w-32 h-40 mb-3"
                  />
                  <h3 className="font-serif font-bold text-lg text-soil">
                    {p.name}
                  </h3>
                  <span className="text-sm font-bold text-chilli mt-1">
                    {p.priceDisplay}
                  </span>
                </Link>
              ))}
            </SwipeCarousel>
          </div>

          {/* Desktop: 4-Col Grid */}
          <div className="hidden md:grid md:grid-cols-4 gap-5">
            {related.map((p) => (
              <Link
                key={p.id}
                to={`/product/${p.slug}`}
                className="group rounded-3xl bg-sand/65 border border-soil/10 p-5 flex flex-col items-center text-center hover:border-chilli/40 hover:-translate-y-1 transition-all"
              >
                <PackMockup
                  name={p.name}
                  hindiName={p.hindiName}
                  size={p.defaultSize}
                  packBg={p.packBg}
                  packText={p.packText}
                  accentColor={p.accentColor}
                  packType={p.packType}
                  className="w-36 h-44 mb-3 transition-transform group-hover:-rotate-2"
                />
                <h3 className="font-serif font-bold text-lg text-soil group-hover:text-chilli">
                  {p.name}
                </h3>
                <span className="text-sm font-bold text-chilli mt-1">
                  {p.priceDisplay}
                </span>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
