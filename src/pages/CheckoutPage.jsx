import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { ShieldCheck, CreditCard, Smartphone, Landmark, Banknote, ArrowLeft } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { siteConfig } from '../config/site.config';
import {
  formatINR,
  checkPinServiceability,
  checkCodEligibility,
  calculateGstBreakup,
} from '../utils/ecommerce';
import { usePageSeo } from '../utils/seo';
import { trackEvent } from '../utils/analytics';

const PAYMENT_METHODS = [
  { id: 'upi', label: 'UPI (GPay, PhonePe, Paytm)', icon: Smartphone },
  { id: 'card', label: 'Credit / Debit Card', icon: CreditCard },
  { id: 'netbanking', label: 'Netbanking', icon: Landmark },
  { id: 'cod', label: 'Cash on Delivery (COD)', icon: Banknote },
];

export function CheckoutPage() {
  usePageSeo({
    title: 'Checkout',
    description: 'Complete your Beej Spices order.',
    path: '/checkout',
  });

  const navigate = useNavigate();
  const {
    items,
    subtotal,
    discountAmount,
    discountedSubtotal,
    pinCode,
    setPinCode,
    clearCart,
  } = useCart();

  const [address, setAddress] = useState({
    fullName: '',
    phone: '',
    email: '',
    line1: '',
    city: '',
    state: '',
    pin: pinCode || '',
  });
  const [paymentMethod, setPaymentMethod] = useState('upi');
  const [error, setError] = useState('');

  const pinEval = address.pin
    ? checkPinServiceability(address.pin, discountedSubtotal)
    : null;

  const shippingCharge =
    items.length === 0
      ? 0
      : pinEval?.serviceable
        ? pinEval.shippingCharge
        : discountedSubtotal >= siteConfig.ecommerce.freeShippingThreshold
          ? 0
          : siteConfig.ecommerce.shippingZones[0].standardCharge;

  const codCheck = checkCodEligibility(discountedSubtotal, pinEval);
  const codFee = paymentMethod === 'cod' && codCheck.eligible ? codCheck.fee : 0;
  const finalTotal = discountedSubtotal + shippingCharge + codFee;
  const gst = calculateGstBreakup(discountedSubtotal);

  if (items.length === 0) {
    return (
      <main className="bg-ivory min-h-[70vh] flex flex-col items-center justify-center px-4 text-center">
        <h1 className="heading-lg font-serif text-forest">Your bag is empty</h1>
        <p className="text-sm text-ink-muted mt-2">
          Add spices to your bag before checking out.
        </p>
        <Link
          to="/shop"
          className="mt-5 tap-target px-6 py-3 rounded-full bg-forest text-ivory font-bold text-sm"
        >
          Back to Shop
        </Link>
      </main>
    );
  }

  /**
   * TODO (Production Integration):
   * 1. Create order record on backend -> obtain Razorpay / Cashfree order_id.
   * 2. Open real Payment Gateway checkout SDK for UPI / Card / Netbanking.
   * 3. Verify webhook signature server-side & generate GST tax invoice PDF.
   * 4. Dispatch confirmation via Email + WhatsApp API.
   * Currently records a demo order preview in sessionStorage without processing live funds.
   */
  const handlePlaceOrder = (e) => {
    e.preventDefault();
    setError('');

    if (!address.fullName.trim() || !/^\d{10}$/.test(address.phone.replace(/\D/g, '').slice(-10))) {
      setError('Please enter your full name and a valid 10-digit mobile number.');
      return;
    }

    const pinRes = checkPinServiceability(address.pin, discountedSubtotal);
    if (!pinRes.valid || !pinRes.serviceable) {
      setError(pinRes.message || 'Please enter a valid serviceable 6-digit PIN code.');
      return;
    }

    if (paymentMethod === 'cod' && !codCheck.eligible) {
      setError(codCheck.reason);
      return;
    }

    setPinCode(pinRes.pin);

    const demoOrder = {
      orderId: `BJ-${Date.now().toString().slice(-6)}`,
      placedAt: new Date().toISOString(),
      status: 'Confirmed (Demo Preview — Payment Integration Pending)',
      paymentMethod,
      customer: { ...address, pin: pinRes.pin },
      items,
      subtotal,
      discountAmount,
      shippingCharge,
      codFee,
      gst,
      total: finalTotal,
      estimatedDate: pinRes.estimatedDate,
    };

    try {
      sessionStorage.setItem('beej_last_order', JSON.stringify(demoOrder));
    } catch {
      // ignore
    }

    trackEvent('purchase', {
      transaction_id: demoOrder.orderId,
      currency: 'INR',
      value: finalTotal,
    });

    clearCart();
    navigate('/order-success');
  };

  return (
    <main className="bg-ivory texture-paper min-h-screen py-10 sm:py-14">
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link
          to="/cart"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-forest hover:text-terracotta mb-5"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Bag
        </Link>
        <h1 className="heading-xl font-serif text-forest mb-8">Checkout</h1>

        <form onSubmit={handlePlaceOrder} className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Address & Payment */}
          <div className="lg:col-span-7 space-y-6">
            {/* Shipping Address */}
            <section className="rounded-[16px] bg-white border border-forest/10 p-6 space-y-4 shadow-card">
              <h2 className="font-serif font-semibold text-xl text-forest">
                1. Delivery Address
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-ink-muted mb-1">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={address.fullName}
                    onChange={(e) => setAddress({ ...address, fullName: e.target.value })}
                    className="w-full rounded-xl bg-ivory border border-forest/15 px-3.5 py-2.5 text-sm focus:outline-none focus:border-forest"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-ink-muted mb-1">
                    Mobile Number *
                  </label>
                  <input
                    type="tel"
                    required
                    value={address.phone}
                    onChange={(e) => setAddress({ ...address, phone: e.target.value })}
                    placeholder="10-digit mobile number"
                    className="w-full rounded-xl bg-ivory border border-forest/15 px-3.5 py-2.5 text-sm focus:outline-none focus:border-forest"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-ink-muted mb-1">
                    Email *
                  </label>
                  <input
                    type="email"
                    required
                    value={address.email}
                    onChange={(e) => setAddress({ ...address, email: e.target.value })}
                    className="w-full rounded-xl bg-ivory border border-forest/15 px-3.5 py-2.5 text-sm focus:outline-none focus:border-forest"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-ink-muted mb-1">
                    PIN Code *
                  </label>
                  <input
                    type="text"
                    required
                    maxLength={6}
                    inputMode="numeric"
                    value={address.pin}
                    onChange={(e) => setAddress({ ...address, pin: e.target.value.replace(/\D/g, '') })}
                    placeholder="e.g. 122001"
                    className="w-full rounded-xl bg-ivory border border-forest/15 px-3.5 py-2.5 text-sm focus:outline-none focus:border-forest"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-ink-muted mb-1">
                  House / Street / Landmark *
                </label>
                <input
                  type="text"
                  required
                  value={address.line1}
                  onChange={(e) => setAddress({ ...address, line1: e.target.value })}
                  className="w-full rounded-xl bg-ivory border border-forest/15 px-3.5 py-2.5 text-sm focus:outline-none focus:border-forest"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-ink-muted mb-1">
                    City *
                  </label>
                  <input
                    type="text"
                    required
                    value={address.city}
                    onChange={(e) => setAddress({ ...address, city: e.target.value })}
                    className="w-full rounded-xl bg-ivory border border-forest/15 px-3.5 py-2.5 text-sm focus:outline-none focus:border-forest"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-ink-muted mb-1">
                    State *
                  </label>
                  <input
                    type="text"
                    required
                    value={address.state}
                    onChange={(e) => setAddress({ ...address, state: e.target.value })}
                    className="w-full rounded-xl bg-ivory border border-forest/15 px-3.5 py-2.5 text-sm focus:outline-none focus:border-forest"
                  />
                </div>
              </div>

              {pinEval && (
                <p className={`text-xs font-medium ${pinEval.serviceable ? 'text-forest' : 'text-terracotta'}`}>
                  {pinEval.message}
                </p>
              )}
            </section>

            {/* Payment Options UI */}
            <section className="rounded-[16px] bg-white border border-forest/10 p-6 space-y-4 shadow-card">
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-serif font-semibold text-xl text-forest">
                  2. Payment Method (Gateway Integration Ready)
                </h2>
                <span className="text-[11px] font-semibold text-soil bg-ivory-warm px-2.5 py-1 rounded-full">
                  Demo UI
                </span>
              </div>

              <div className="space-y-2.5">
                {PAYMENT_METHODS.map(({ id, label, icon: Icon }) => {
                  const disabled = id === 'cod' && !codCheck.eligible;
                  return (
                    <label
                      key={id}
                      className={`flex items-center justify-between gap-3 p-3.5 rounded-[12px] border cursor-pointer transition-colors ${
                        disabled
                          ? 'bg-ivory/60 border-forest/10 opacity-60 cursor-not-allowed'
                          : paymentMethod === id
                            ? 'bg-sage-soft/50 border-forest'
                            : 'bg-ivory border-forest/15 hover:border-forest/40'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <input
                          type="radio"
                          name="paymentMethod"
                          value={id}
                          disabled={disabled}
                          checked={paymentMethod === id}
                          onChange={() => setPaymentMethod(id)}
                          className="accent-forest w-4 h-4"
                        />
                        <Icon className="w-4 h-4 text-forest" />
                        <span className="text-sm font-semibold text-ink">{label}</span>
                      </div>
                      {id === 'cod' && (
                        <span className="text-xs text-ink-muted">{codCheck.reason}</span>
                      )}
                    </label>
                  );
                })}
              </div>

              <p className="text-xs text-ink-subtle">
                {/* TODO: Wire Razorpay / Cashfree gateway & GST invoice webhook */}
                Payment gateway, GST invoicing, and WhatsApp/email dispatch are marked as integration hooks—submitting creates a local demo order preview.
              </p>
            </section>
          </div>

          {/* Right: Order Summary */}
          <aside className="lg:col-span-5 rounded-[16px] bg-white border border-forest/10 p-6 space-y-4 shadow-card">
            <h2 className="font-serif font-semibold text-xl text-forest">Order Summary</h2>

            <ul className="divide-y divide-forest/10 max-h-64 overflow-y-auto pr-1">
              {items.map((item) => (
                <li key={item.key} className="py-2.5 flex items-center justify-between gap-3 text-sm">
                  <div>
                    <p className="font-semibold text-forest">{item.name}</p>
                    <p className="text-xs text-ink-muted">
                      {item.size} × {item.quantity}
                    </p>
                  </div>
                  <span className="font-semibold text-ink">
                    {formatINR(item.price * item.quantity)}
                  </span>
                </li>
              ))}
            </ul>

            <div className="space-y-2 text-sm border-t border-forest/10 pt-3">
              <div className="flex justify-between text-ink-muted">
                <span>Subtotal</span>
                <span>{formatINR(subtotal)}</span>
              </div>
              {discountAmount > 0 && (
                <div className="flex justify-between text-forest font-semibold">
                  <span>Discount</span>
                  <span>-{formatINR(discountAmount)}</span>
                </div>
              )}
              <div className="flex justify-between text-ink-muted">
                <span>Shipping</span>
                <span>{shippingCharge === 0 ? 'FREE' : formatINR(shippingCharge)}</span>
              </div>
              {codFee > 0 && (
                <div className="flex justify-between text-ink-muted">
                  <span>COD Handling Fee</span>
                  <span>{formatINR(codFee)}</span>
                </div>
              )}
              <div className="flex justify-between text-xs text-ink-subtle">
                <span>Included GST ({gst.rate}% — CGST {formatINR(gst.cgst)} + SGST {formatINR(gst.sgst)})</span>
                <span>{formatINR(gst.gstTotal)}</span>
              </div>
              <div className="flex justify-between font-serif font-bold text-xl text-forest pt-2 border-t border-forest/12">
                <span>Payable Total</span>
                <span>{formatINR(finalTotal)}</span>
              </div>
            </div>

            {error && (
              <p role="alert" className="text-xs font-semibold text-terracotta bg-terracotta/10 p-3 rounded-xl">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="tap-target w-full rounded-full bg-forest text-ivory font-bold text-sm py-3.5 px-6 hover:bg-forest-deep transition-colors flex items-center justify-center gap-2"
            >
              <ShieldCheck className="w-4 h-4 text-gold" />
              <span>Place Demo Order ({formatINR(finalTotal)})</span>
            </button>
          </aside>
        </form>
      </div>
    </main>
  );
}
