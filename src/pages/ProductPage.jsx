import React, { useState, useEffect, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  ArrowLeft,
  Star,
  Plus,
  Minus,
  ShoppingBag,
  ShieldCheck,
  MapPin,
  Truck,
  Sprout,
} from 'lucide-react';
import productsData from '../data/products.json';
import { siteConfig } from '../config/site.config';
import {
  getPublishedProducts,
  getDefaultVariant,
  formatINR,
  checkPinServiceability,
} from '../utils/ecommerce';
import { usePageSeo, buildBreadcrumbSchema } from '../utils/seo';
import { MediaFrame } from '../components/MediaFrame';
import { ProductCard } from '../components/ProductCard';
import { useCart } from '../context/CartContext';

const TABS = ['Description', 'How to Use', 'Storage', 'Food Labelling'];

export function ProductPage() {
  const { slug } = useParams();
  const { addToCart, pinCode, setPinCode } = useCart();

  const published = useMemo(() => getPublishedProducts(productsData), []);
  const product = published.find((p) => p.slug === slug) || published[0];

  const [selectedVariant, setSelectedVariant] = useState(() => getDefaultVariant(product));
  const [activeImgIdx, setActiveImgIdx] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('Description');
  const [pinInput, setPinInput] = useState(pinCode || '');
  const [pinCheckResult, setPinCheckResult] = useState(null);

  useEffect(() => {
    setSelectedVariant(getDefaultVariant(product));
    setActiveImgIdx(0);
    setQuantity(1);
    setActiveTab('Description');
    window.scrollTo(0, 0);
  }, [product]);

  const gallery = product.gallery?.length
    ? product.gallery
    : product.image
      ? [{ webp: product.image, fallback: product.fallbackImage, label: product.name }]
      : [];

  const activeMedia = gallery[activeImgIdx] || null;
  const isOut =
    product.stockStatus === 'out_of_stock' ||
    selectedVariant.stockStatus === 'out_of_stock';
  const isLow =
    !isOut &&
    (product.stockStatus === 'low_stock' ||
      selectedVariant.stockStatus === 'low_stock');

  usePageSeo({
    title: `${product.name} (${selectedVariant.size})`,
    description: product.shortNote || product.description,
    path: `/product/${product.slug}`,
    jsonLd: [
      {
        '@context': 'https://schema.org',
        '@type': 'Product',
        name: product.name,
        description: product.description,
        sku: selectedVariant.sku,
        image: product.image ? `${siteConfig.brand.url}${product.image}` : undefined,
        brand: { '@type': 'Brand', name: 'Beej Spices' },
        offers: {
          '@type': 'Offer',
          priceCurrency: 'INR',
          price: selectedVariant.price,
          availability: isOut
            ? 'https://schema.org/OutOfStock'
            : 'https://schema.org/InStock',
          url: `${siteConfig.brand.url}/product/${product.slug}`,
        },
      },
      buildBreadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: 'Shop', path: '/shop' },
        { name: product.category, path: `/shop/${product.categorySlug}` },
        { name: product.name, path: `/product/${product.slug}` },
      ]),
    ],
  });

  const handlePinCheck = (e) => {
    e.preventDefault();
    const res = checkPinServiceability(pinInput, selectedVariant.price * quantity);
    setPinCheckResult(res);
    if (res.valid) setPinCode(res.pin);
  };

  const related = published
    .filter((p) => p.id !== product.id && p.categorySlug === product.categorySlug)
    .concat(published.filter((p) => p.id !== product.id && p.categorySlug !== product.categorySlug))
    .slice(0, 4);

  return (
    <main className="bg-ivory texture-paper min-h-screen py-8 sm:py-12">
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-2 text-xs font-medium text-ink-muted">
          <Link to="/shop" className="inline-flex items-center gap-1.5 text-forest font-semibold hover:text-terracotta">
            <ArrowLeft className="w-4 h-4" /> Shop
          </Link>
          <span>/</span>
          <Link to={`/shop/${product.categorySlug}`} className="hover:text-forest">
            {product.category}
          </Link>
          <span>/</span>
          <span className="text-ink">{product.name}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left: Product Gallery */}
          <div className="lg:col-span-6 space-y-3">
            <MediaFrame
              src={activeMedia?.webp || null}
              fallbackSrc={activeMedia?.fallback || null}
              alt={product.alt || product.name}
              placeholderLabel="Image coming soon"
              aspect="aspect-[4/5] sm:aspect-square"
              rounded="rounded-[16px]"
              priority={true}
              className="shadow-card"
            />

            {gallery.length > 1 && (
              <div className="flex gap-3">
                {gallery.map((g, idx) => (
                  <button
                    key={g.webp}
                    type="button"
                    onClick={() => setActiveImgIdx(idx)}
                    className={`w-20 h-20 rounded-[12px] overflow-hidden border-2 bg-white transition-all ${
                      activeImgIdx === idx ? 'border-forest' : 'border-forest/15 opacity-75 hover:opacity-100'
                    }`}
                  >
                    <img
                      src={g.webp}
                      alt={g.label}
                      width={80}
                      height={80}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right: Purchase & Compliance Info */}
          <div className="lg:col-span-6 space-y-5">
            <div>
              <div className="flex flex-wrap items-center gap-2.5 text-xs font-bold uppercase tracking-wider text-sage mb-1.5">
                <span>{product.category}</span>
                <span>•</span>
                <span>Origin: {product.origin}</span>
              </div>
              <h1 className="heading-xl font-serif text-forest">{product.name}</h1>

              <div className="mt-2 flex items-center gap-3 text-xs">
                <span className="inline-flex items-center gap-1 font-bold text-ink">
                  <Star className="w-4 h-4 fill-turmeric text-turmeric" />
                  {product.rating?.toFixed(1)} ({product.reviewCount} reviews)
                </span>
                <span className="text-ink-subtle">SKU: {selectedVariant.sku}</span>
              </div>
              <p className="mt-3 text-sm sm:text-base text-ink-muted leading-relaxed">
                {product.shortNote}
              </p>
            </div>

            {/* Price & Stock */}
            <div className="pb-4 border-b border-forest/12 flex flex-wrap items-baseline justify-between gap-3">
              <div className="flex items-baseline gap-2.5">
                <span className="font-serif font-bold text-3xl text-forest">
                  {formatINR(selectedVariant.price)}
                </span>
                {selectedVariant.mrp > selectedVariant.price && (
                  <span className="text-sm text-ink-subtle line-through">
                    {formatINR(selectedVariant.mrp)}
                  </span>
                )}
                <span className="text-xs text-ink-muted">
                  (Incl. of all taxes)
                </span>
              </div>
              {isOut ? (
                <span className="px-3 py-1 rounded-full bg-terracotta/15 text-terracotta text-xs font-bold">
                  Out of stock
                </span>
              ) : isLow ? (
                <span className="px-3 py-1 rounded-full bg-turmeric/20 text-soil-dark text-xs font-bold">
                  Low stock — order soon
                </span>
              ) : (
                <span className="px-3 py-1 rounded-full bg-sage-soft text-forest text-xs font-bold">
                  In stock
                </span>
              )}
            </div>

            {product.priceIsEditablePlaceholder && (
              <p className="text-[11px] text-soil bg-ivory-warm px-3 py-1.5 rounded-lg border border-forest/10">
                Note: Price shown is an editable catalog placeholder pending final MRP confirmation.
              </p>
            )}

            {/* Pack Size Selector */}
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-ink-muted mb-2">
                Pack Size: <span className="text-forest">{selectedVariant.size}</span>
              </p>
              <div className="flex flex-wrap gap-2">
                {product.variants.map((v) => {
                  const active = v.size === selectedVariant.size;
                  return (
                    <button
                      key={v.size}
                      type="button"
                      onClick={() => setSelectedVariant(v)}
                      className={`tap-target px-4 py-2 rounded-full text-sm font-semibold border transition-colors ${
                        active
                          ? 'bg-forest text-ivory border-forest'
                          : 'bg-white text-ink border-forest/15 hover:border-forest/45'
                      }`}
                    >
                      {v.size} — {formatINR(v.price)}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Quantity + Actions */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <div className="inline-flex items-center rounded-full border border-forest/20 bg-white">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="tap-target w-11 h-11 inline-flex items-center justify-center hover:text-forest"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="w-8 text-center font-bold text-sm">{quantity}</span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  aria-label="Increase quantity"
                  className="tap-target w-11 h-11 inline-flex items-center justify-center hover:text-forest"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              <button
                type="button"
                disabled={isOut}
                onClick={() => addToCart(product, selectedVariant, quantity, false)}
                className={`tap-target flex-1 min-w-[160px] inline-flex items-center justify-center gap-2 rounded-full font-bold text-sm py-3.5 px-6 transition-colors ${
                  isOut
                    ? 'bg-ivory-warm text-ink-subtle cursor-not-allowed border border-forest/10'
                    : 'bg-forest text-ivory hover:bg-forest-deep'
                }`}
              >
                <ShoppingBag className="w-4 h-4" />
                <span>{isOut ? 'Out of stock' : 'Add to bag'}</span>
              </button>

              {!isOut && (
                <button
                  type="button"
                  onClick={() => addToCart(product, selectedVariant, quantity, true)}
                  className="tap-target inline-flex items-center justify-center rounded-full border border-forest text-forest font-bold text-sm py-3.5 px-6 hover:bg-ivory-warm transition-colors"
                >
                  Buy now
                </button>
              )}
            </div>

            {/* PIN Code Delivery Check */}
            <div className="rounded-[14px] bg-white border border-forest/12 p-4 space-y-2.5">
              <p className="text-xs font-bold uppercase tracking-wider text-forest flex items-center gap-1.5">
                <Truck className="w-4 h-4" />
                <span>Check delivery & shipping</span>
              </p>
              <form onSubmit={handlePinCheck} className="flex gap-2">
                <input
                  type="text"
                  maxLength={6}
                  inputMode="numeric"
                  value={pinInput}
                  onChange={(e) => setPinInput(e.target.value)}
                  placeholder="Enter 6-digit PIN (e.g. 122001)"
                  aria-label="Delivery PIN code"
                  className="flex-1 rounded-full bg-ivory border border-forest/15 px-4 py-2 text-xs sm:text-sm focus:outline-none focus:border-forest"
                />
                <button
                  type="submit"
                  className="px-4 py-2 rounded-full bg-forest text-ivory text-xs font-bold hover:bg-forest-deep"
                >
                  Check
                </button>
              </form>
              {pinCheckResult && (
                <p className={`text-xs font-medium ${pinCheckResult.serviceable ? 'text-forest' : 'text-terracotta'}`}>
                  {pinCheckResult.message}{' '}
                  {pinCheckResult.serviceable && (
                    <span>
                      Shipping: {pinCheckResult.isFreeShipping ? 'FREE' : formatINR(pinCheckResult.shippingCharge)}.
                    </span>
                  )}
                </p>
              )}
            </div>

            {/* Origin & Traceability Banner */}
            <div className="rounded-[14px] bg-forest text-ivory p-4 space-y-1.5">
              <div className="flex items-center justify-between text-xs font-bold text-gold">
                <span className="inline-flex items-center gap-1.5">
                  <Sprout className="w-4 h-4" />
                  BATCH TRACEABILITY
                </span>
                <span>Code: {product.batchCode}</span>
              </div>
              <p className="text-xs text-ivory/85 leading-relaxed">
                Minimally processed at Arandkhera Village, Kota. No added colours, preservatives, or artificial flavours.
              </p>
              <Link to="/traceability" className="inline-block text-xs font-bold text-gold-light hover:underline pt-0.5">
                Verify batch journey →
              </Link>
            </div>

            {/* Product Details & Food Labelling Tabs */}
            <div className="pt-2">
              <div className="flex gap-2 overflow-x-auto no-scrollbar border-b border-forest/12 pb-3" role="tablist">
                {TABS.map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    role="tab"
                    aria-selected={activeTab === tab}
                    onClick={() => setActiveTab(tab)}
                    className={`shrink-0 px-4 py-2 rounded-full text-xs font-bold transition-colors ${
                      activeTab === tab
                        ? 'bg-forest text-ivory'
                        : 'bg-white text-ink-muted border border-forest/10 hover:text-forest'
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>

              <div className="pt-4 text-sm text-ink-muted leading-relaxed">
                {activeTab === 'Description' && <p>{product.description}</p>}
                {activeTab === 'How to Use' && <p>{product.howToUse}</p>}
                {activeTab === 'Storage' && <p>{product.storage}</p>}
                {activeTab === 'Food Labelling' && (
                  <div className="rounded-[12px] bg-white border border-forest/10 p-4 space-y-2 text-xs">
                    <div className="flex items-center gap-1.5 font-bold text-forest mb-1">
                      <ShieldCheck className="w-4 h-4" />
                      <span>Regulatory & Food Labelling Disclosure (Editable)</span>
                    </div>
                    <p><strong className="text-ink">Ingredients:</strong> {product.labelling?.ingredients}</p>
                    <p><strong className="text-ink">Net Weight Options:</strong> {product.labelling?.netWeight}</p>
                    <p><strong className="text-ink">Best Before:</strong> {product.labelling?.bestBefore}</p>
                    <p><strong className="text-ink">FSSAI Licence No.:</strong> {product.labelling?.fssai || siteConfig.compliance.fssaiNumber}</p>
                    <p className="inline-flex items-center gap-1"><MapPin className="w-3.5 h-3.5 text-forest" /> Packed at {siteConfig.compliance.packedAt} · Marketed by {siteConfig.compliance.marketedBy}</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Related Products */}
        <section className="mt-16 pt-12 border-t border-forest/12">
          <div className="flex items-end justify-between gap-4 mb-7">
            <div>
              <p className="eyebrow text-soil mb-1">Pair With</p>
              <h2 className="heading-lg font-serif text-forest">More from Beej</h2>
            </div>
            <Link to="/shop" className="text-sm font-bold text-forest hover:text-terracotta">
              View all →
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
