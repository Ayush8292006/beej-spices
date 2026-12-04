import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { X, Plus, Minus, Trash2, ShoppingBag, Truck, Tag, ArrowRight } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { siteConfig } from '../config/site.config';
import { formatINR } from '../utils/ecommerce';
import { trackEvent } from '../utils/analytics';

export function CartDrawer() {
  const navigate = useNavigate();
  const {
    items,
    totalCount,
    subtotal,
    discountAmount,
    discountedSubtotal,
    couponCode,
    setCouponCode,
    couponEval,
    isCartOpen,
    setIsCartOpen,
    updateQuantity,
    removeItem,
  } = useCart();

  const [couponInput, setCouponInput] = useState(couponCode || '');

  if (!isCartOpen) return null;

  const freeThreshold = siteConfig.ecommerce.freeShippingThreshold;
  const remainingForFree = Math.max(0, freeThreshold - discountedSubtotal);
  const progress = Math.min(100, Math.round((discountedSubtotal / freeThreshold) * 100));

  const handleApplyCoupon = (e) => {
    e.preventDefault();
    setCouponCode(couponInput.trim().toUpperCase());
  };

  const goTo = (path) => {
    setIsCartOpen(false);
    if (path === '/checkout') {
      trackEvent('begin_checkout', { currency: 'INR', value: discountedSubtotal });
    }
    navigate(path);
  };

  return (
    <div className="fixed inset-0 z-[70] flex justify-end" role="dialog" aria-modal="true" aria-label="Shopping bag">
      <div
        onClick={() => setIsCartOpen(false)}
        className="fixed inset-0 bg-forest-deep/55 backdrop-blur-[2px]"
      />

      <aside className="relative z-10 w-full max-w-md bg-ivory text-ink shadow-2xl flex flex-col h-full">
        {/* Header */}
        <div className="px-5 py-4 border-b border-forest/10 flex items-center justify-between bg-white">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-forest" aria-hidden="true" />
            <h2 className="font-serif font-semibold text-xl text-forest">
              Your Bag ({totalCount})
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setIsCartOpen(false)}
            aria-label="Close bag"
            className="tap-target inline-flex items-center justify-center w-10 h-10 rounded-full hover:bg-ivory-warm text-ink-muted hover:text-forest"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Free Shipping Bar */}
        <div className="px-5 py-3 bg-sage-soft/70 border-b border-forest/10">
          <div className="flex items-center gap-2 text-xs font-semibold text-forest">
            <Truck className="w-4 h-4 shrink-0" aria-hidden="true" />
            {remainingForFree === 0 ? (
              <span>Free India shipping unlocked!</span>
            ) : (
              <span>
                Add {formatINR(remainingForFree)} more for free shipping (orders {formatINR(freeThreshold)}+)
              </span>
            )}
          </div>
          <div className="mt-2 h-1.5 w-full rounded-full bg-forest/15 overflow-hidden">
            <div
              className="h-full rounded-full bg-forest transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-5 py-4 space-y-3">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <div className="w-14 h-14 rounded-full bg-ivory-warm flex items-center justify-center mb-3 text-forest/60">
                <ShoppingBag className="w-6 h-6" />
              </div>
              <p className="font-serif text-xl font-semibold text-forest">
                Your spice bag is empty
              </p>
              <p className="text-sm text-ink-muted mt-1 max-w-xs">
                Explore farm-sourced Kota coriander, Lakadong turmeric, super seeds, and pure honey.
              </p>
              <button
                type="button"
                onClick={() => goTo('/shop')}
                className="mt-5 tap-target inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-forest text-ivory font-bold text-sm hover:bg-forest-deep transition-colors"
              >
                Shop Spices <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          ) : (
            items.map((item) => (
              <div
                key={item.key}
                className="flex gap-3.5 p-3 rounded-[14px] bg-white border border-forest/10"
              >
                <Link
                  to={`/product/${item.slug}`}
                  onClick={() => setIsCartOpen(false)}
                  className="w-16 h-20 rounded-[10px] overflow-hidden bg-ivory shrink-0 border border-forest/10"
                >
                  {item.image ? (
                    <img
                      src={item.image}
                      alt={item.alt || item.name}
                      width={64}
                      height={80}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-[10px] text-ink-subtle text-center p-1">
                      Beej
                    </div>
                  )}
                </Link>

                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <Link
                      to={`/product/${item.slug}`}
                      onClick={() => setIsCartOpen(false)}
                      className="font-serif font-semibold text-sm text-forest hover:text-terracotta truncate"
                    >
                      {item.name}
                    </Link>
                    <button
                      type="button"
                      onClick={() => removeItem(item.key)}
                      aria-label={`Remove ${item.name}`}
                      className="text-ink-subtle hover:text-terracotta p-1"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <p className="text-xs text-ink-muted mt-0.5">
                    {item.size} · {formatINR(item.price)}
                  </p>

                  <div className="mt-2.5 flex items-center justify-between">
                    <div className="inline-flex items-center rounded-full border border-forest/15 bg-ivory">
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.key, -1)}
                        aria-label="Decrease quantity"
                        className="w-8 h-8 inline-flex items-center justify-center hover:text-forest"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="w-7 text-center text-xs font-bold">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.key, 1)}
                        aria-label="Increase quantity"
                        className="w-8 h-8 inline-flex items-center justify-center hover:text-forest"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <span className="font-semibold text-sm text-forest">
                      {formatINR(item.price * item.quantity)}
                    </span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="p-5 border-t border-forest/10 bg-white space-y-3">
            <form onSubmit={handleApplyCoupon} className="flex gap-2">
              <div className="relative flex-1">
                <Tag className="w-3.5 h-3.5 text-ink-subtle absolute left-3 top-1/2 -translate-y-1/2" aria-hidden="true" />
                <input
                  type="text"
                  value={couponInput}
                  onChange={(e) => setCouponInput(e.target.value)}
                  placeholder="Coupon (e.g. BEEJ10)"
                  aria-label="Coupon code"
                  className="w-full rounded-full bg-ivory border border-forest/15 pl-8 pr-3 py-2 text-xs font-medium uppercase focus:outline-none focus:border-forest"
                />
              </div>
              <button
                type="submit"
                className="px-4 py-2 rounded-full border border-forest text-forest text-xs font-bold hover:bg-ivory-warm transition-colors"
              >
                Apply
              </button>
            </form>
            {couponCode && couponEval.message && (
              <p className={`text-xs font-medium ${couponEval.valid ? 'text-forest' : 'text-terracotta'}`}>
                {couponEval.message}
              </p>
            )}

            <div className="space-y-1 text-sm pt-1">
              <div className="flex justify-between text-ink-muted">
                <span>Subtotal</span>
                <span>{formatINR(subtotal)}</span>
              </div>
              {discountAmount > 0 && (
                <div className="flex justify-between text-forest font-medium">
                  <span>Discount ({couponEval.code})</span>
                  <span>-{formatINR(discountAmount)}</span>
                </div>
              )}
              <div className="flex justify-between font-serif font-bold text-base text-forest pt-1 border-t border-forest/10">
                <span>Estimated Total</span>
                <span>{formatINR(discountedSubtotal)}</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => goTo('/cart')}
                className="tap-target rounded-full border border-forest text-forest font-bold text-xs sm:text-sm py-2.5 px-4 hover:bg-ivory-warm transition-colors"
              >
                View Bag & PIN
              </button>
              <button
                type="button"
                onClick={() => goTo('/checkout')}
                className="tap-target rounded-full bg-forest text-ivory font-bold text-xs sm:text-sm py-2.5 px-4 hover:bg-forest-deep transition-colors"
              >
                Checkout
              </button>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
