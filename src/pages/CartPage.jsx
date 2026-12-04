import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Minus, Trash2, Tag, Truck, ArrowRight, ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { siteConfig } from '../config/site.config';
import { formatINR, calculateGstBreakup } from '../utils/ecommerce';
import { usePageSeo } from '../utils/seo';
import { trackEvent } from '../utils/analytics';

export function CartPage() {
  usePageSeo({
    title: 'Your Spice Bag',
    description: 'Review your Beej Spices order, apply coupon codes, and check PIN code delivery availability.',
    path: '/cart',
  });

  const {
    items,
    subtotal,
    discountAmount,
    discountedSubtotal,
    couponCode,
    setCouponCode,
    couponEval,
    pinCode,
    setPinCode,
    pinResult,
    updateQuantity,
    removeItem,
  } = useCart();

  const [couponInput, setCouponInput] = useState(couponCode || '');
  const [pinInput, setPinInput] = useState(pinCode || '');

  const shippingCharge =
    items.length === 0
      ? 0
      : pinResult?.serviceable
        ? pinResult.shippingCharge
        : discountedSubtotal >= siteConfig.ecommerce.freeShippingThreshold
          ? 0
          : siteConfig.ecommerce.shippingZones[0].standardCharge;

  const grandTotal = discountedSubtotal + shippingCharge;
  const gst = calculateGstBreakup(discountedSubtotal);

  const handleCoupon = (e) => {
    e.preventDefault();
    setCouponCode(couponInput.trim().toUpperCase());
  };

  const handlePin = (e) => {
    e.preventDefault();
    setPinCode(pinInput.replace(/\D/g, '').slice(0, 6));
  };

  return (
    <main className="bg-ivory texture-paper min-h-screen py-10 sm:py-14">
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="heading-xl font-serif text-forest mb-8">Your Spice Bag</h1>

        {items.length === 0 ? (
          <div className="rounded-[16px] bg-white border border-forest/10 p-12 text-center space-y-4">
            <ShoppingBag className="w-10 h-10 text-forest/50 mx-auto" />
            <h2 className="font-serif text-2xl text-forest">Your bag is empty</h2>
            <p className="text-sm text-ink-muted max-w-md mx-auto">
              Discover farm-sourced whole spices, Lakadong turmeric, super seeds, and pure honey.
            </p>
            <Link
              to="/shop"
              className="tap-target inline-flex items-center gap-2 rounded-full bg-forest text-ivory font-bold text-sm px-7 py-3"
            >
              Browse Spices <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Items Table */}
            <div className="lg:col-span-7 space-y-3">
              {items.map((item) => (
                <div
                  key={item.key}
                  className="flex gap-4 p-4 rounded-[14px] bg-white border border-forest/10 shadow-card"
                >
                  <Link
                    to={`/product/${item.slug}`}
                    className="w-20 h-24 rounded-[10px] overflow-hidden bg-ivory shrink-0 border border-forest/10"
                  >
                    {item.image ? (
                      <img
                        src={item.image}
                        alt={item.alt || item.name}
                        width={80}
                        height={96}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-xs text-ink-subtle">
                        Beej
                      </div>
                    )}
                  </Link>

                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <Link
                          to={`/product/${item.slug}`}
                          className="font-serif font-semibold text-base sm:text-lg text-forest hover:text-terracotta"
                        >
                          {item.name}
                        </Link>
                        <p className="text-xs text-ink-muted">
                          Pack: {item.size} · Unit price: {formatINR(item.price)}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeItem(item.key)}
                        aria-label={`Remove ${item.name}`}
                        className="text-ink-subtle hover:text-terracotta p-1"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="mt-3 flex items-center justify-between">
                      <div className="inline-flex items-center rounded-full border border-forest/15 bg-ivory">
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.key, -1)}
                          aria-label="Decrease quantity"
                          className="w-9 h-9 inline-flex items-center justify-center"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="w-8 text-center text-sm font-bold">{item.quantity}</span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.key, 1)}
                          aria-label="Increase quantity"
                          className="w-9 h-9 inline-flex items-center justify-center"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <span className="font-serif font-bold text-lg text-forest">
                        {formatINR(item.price * item.quantity)}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Summary & Calculators */}
            <div className="lg:col-span-5 space-y-4">
              {/* PIN Code Checker */}
              <div className="rounded-[14px] bg-white border border-forest/10 p-5 space-y-3 shadow-card">
                <h2 className="font-serif font-semibold text-lg text-forest flex items-center gap-2">
                  <Truck className="w-4 h-4" /> Delivery & Shipping Estimator
                </h2>
                <form onSubmit={handlePin} className="flex gap-2">
                  <input
                    type="text"
                    maxLength={6}
                    inputMode="numeric"
                    value={pinInput}
                    onChange={(e) => setPinInput(e.target.value)}
                    placeholder="Enter 6-digit PIN (e.g. 122001)"
                    className="flex-1 rounded-full bg-ivory border border-forest/15 px-4 py-2 text-sm focus:outline-none focus:border-forest"
                  />
                  <button
                    type="submit"
                    className="px-5 py-2 rounded-full bg-forest text-ivory text-xs font-bold hover:bg-forest-deep"
                  >
                    Check
                  </button>
                </form>
                {pinResult && (
                  <div className={`text-xs rounded-lg p-2.5 ${pinResult.serviceable ? 'bg-sage-soft/70 text-forest' : 'bg-terracotta/10 text-terracotta'}`}>
                    <p className="font-semibold">{pinResult.message}</p>
                    {pinResult.serviceable && (
                      <p className="mt-0.5">
                        Estimated window: {pinResult.estimatedDays} · Shipping:{' '}
                        {pinResult.isFreeShipping ? 'FREE' : formatINR(pinResult.shippingCharge)}
                      </p>
                    )}
                  </div>
                )}
              </div>

              {/* Coupon & Totals */}
              <div className="rounded-[14px] bg-white border border-forest/10 p-5 space-y-4 shadow-card">
                <form onSubmit={handleCoupon} className="flex gap-2">
                  <div className="relative flex-1">
                    <Tag className="w-4 h-4 text-ink-subtle absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={couponInput}
                      onChange={(e) => setCouponInput(e.target.value)}
                      placeholder="Coupon code (BEEJ10 / FARMFRESH)"
                      className="w-full rounded-full bg-ivory border border-forest/15 pl-10 pr-3 py-2 text-xs font-semibold uppercase focus:outline-none focus:border-forest"
                    />
                  </div>
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-full border border-forest text-forest text-xs font-bold hover:bg-ivory-warm"
                  >
                    Apply
                  </button>
                </form>

                {couponCode && couponEval.message && (
                  <p className={`text-xs font-medium ${couponEval.valid ? 'text-forest' : 'text-terracotta'}`}>
                    {couponEval.message}
                  </p>
                )}

                <div className="space-y-2 text-sm border-t border-forest/10 pt-3">
                  <div className="flex justify-between text-ink-muted">
                    <span>Subtotal</span>
                    <span>{formatINR(subtotal)}</span>
                  </div>
                  {discountAmount > 0 && (
                    <div className="flex justify-between text-forest font-semibold">
                      <span>Coupon Discount ({couponEval.code})</span>
                      <span>-{formatINR(discountAmount)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-ink-muted">
                    <span>Shipping</span>
                    <span>{shippingCharge === 0 ? 'FREE' : formatINR(shippingCharge)}</span>
                  </div>
                  <div className="flex justify-between text-xs text-ink-subtle">
                    <span>Included GST ({gst.rate}% — CGST {formatINR(gst.cgst)} + SGST {formatINR(gst.sgst)})</span>
                    <span>{formatINR(gst.gstTotal)}</span>
                  </div>
                  <div className="flex justify-between font-serif font-bold text-xl text-forest pt-2 border-t border-forest/12">
                    <span>Total</span>
                    <span>{formatINR(grandTotal)}</span>
                  </div>
                </div>

                <Link
                  to="/checkout"
                  onClick={() =>
                    trackEvent('begin_checkout', { currency: 'INR', value: grandTotal })
                  }
                  className="tap-target w-full inline-flex items-center justify-center gap-2 rounded-full bg-forest text-ivory font-bold text-sm py-3.5 px-6 hover:bg-forest-deep transition-colors"
                >
                  <span>Proceed to Checkout</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
