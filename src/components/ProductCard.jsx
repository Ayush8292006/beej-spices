import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Star, ShoppingBag } from 'lucide-react';
import { MediaFrame } from './MediaFrame';
import { formatINR, getDefaultVariant } from '../utils/ecommerce';
import { useCart } from '../context/CartContext';

export function ProductCard({ product, className = '' }) {
  const { addToCart } = useCart();
  const variants = product.variants || [];
  const [selectedVariant, setSelectedVariant] = useState(() => getDefaultVariant(product));

  const isOut =
    product.stockStatus === 'out_of_stock' ||
    selectedVariant.stockStatus === 'out_of_stock';
  const isLow =
    !isOut &&
    (product.stockStatus === 'low_stock' ||
      selectedVariant.stockStatus === 'low_stock');

  const minPrice = variants.length
    ? Math.min(...variants.map((v) => v.price))
    : selectedVariant.price;

  return (
    <article
      className={`group rounded-[14px] bg-white border border-forest/10 p-3.5 sm:p-4 flex flex-col justify-between shadow-card hover:shadow-card-hover hover:-translate-y-0.5 transition-all duration-200 ${className}`}
    >
      <div>
        <Link
          to={`/product/${product.slug}`}
          className="block focus-visible:outline-gold rounded-[12px]"
        >
          <MediaFrame
            src={product.image}
            fallbackSrc={product.fallbackImage}
            alt={product.alt || product.name}
            placeholderLabel="Image coming soon"
            aspect="aspect-[4/5]"
            rounded="rounded-[12px]"
            imgClassName="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
          />
        </Link>

        {/* Meta row: Origin / Rating */}
        <div className="mt-3 flex items-center justify-between gap-2 text-[11px] font-semibold text-ink-muted">
          <span className="truncate uppercase tracking-wider text-sage">
            {product.origin}
          </span>
          <span className="inline-flex items-center gap-1 shrink-0 text-ink">
            <Star className="w-3.5 h-3.5 fill-turmeric text-turmeric" aria-hidden="true" />
            <span>{product.rating?.toFixed(1) || '4.8'}</span>
          </span>
        </div>

        {/* Name */}
        <Link
          to={`/product/${product.slug}`}
          className="mt-1 block font-serif font-semibold text-base sm:text-lg text-forest hover:text-terracotta leading-snug"
        >
          {product.name}
        </Link>

        {/* Choose Pack Size */}
        <div className="mt-2.5">
          <p className="text-[11px] font-medium text-ink-subtle mb-1.5">
            Choose pack size
          </p>
          <div className="flex flex-wrap gap-1.5" role="group" aria-label={`Pack sizes for ${product.name}`}>
            {variants.map((v) => {
              const active = v.size === selectedVariant.size;
              return (
                <button
                  key={v.size}
                  type="button"
                  onClick={() => setSelectedVariant(v)}
                  className={`px-2.5 py-1 rounded-full text-xs font-semibold border transition-colors min-h-[30px] ${
                    active
                      ? 'bg-forest text-ivory border-forest'
                      : 'bg-ivory text-ink border-forest/15 hover:border-forest/40'
                  }`}
                >
                  {v.size}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Price & Stock & Add to Bag */}
      <div className="mt-4 pt-3 border-t border-forest/10 flex items-center justify-between gap-2">
        <div>
          <div className="flex items-baseline gap-1.5">
            <span className="font-serif font-bold text-base sm:text-lg text-forest">
              {formatINR(selectedVariant.price)}
            </span>
            {variants.length > 1 && selectedVariant.price !== minPrice && (
              <span className="text-[11px] text-ink-subtle">
                from {formatINR(minPrice)}
              </span>
            )}
          </div>
          {isOut ? (
            <span className="text-[11px] font-semibold text-terracotta">Out of stock</span>
          ) : isLow ? (
            <span className="text-[11px] font-semibold text-soil">Low stock</span>
          ) : (
            <span className="text-[11px] font-medium text-sage">In stock</span>
          )}
        </div>

        <button
          type="button"
          disabled={isOut}
          onClick={() => addToCart(product, selectedVariant, 1, false)}
          aria-label={isOut ? `${product.name} out of stock` : `Add ${product.name} ${selectedVariant.size} to bag`}
          className={`tap-target inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-bold transition-colors ${
            isOut
              ? 'bg-ivory-warm text-ink-subtle cursor-not-allowed border border-forest/10'
              : 'bg-forest text-ivory hover:bg-forest-deep'
          }`}
        >
          <ShoppingBag className="w-3.5 h-3.5" aria-hidden="true" />
          <span>{isOut ? 'Sold out' : 'Add to bag'}</span>
        </button>
      </div>
    </article>
  );
}
