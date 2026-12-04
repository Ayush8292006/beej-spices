import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Package, Truck, Home, ArrowRight } from 'lucide-react';
import { formatINR } from '../utils/ecommerce';
import { usePageSeo } from '../utils/seo';

export function OrderSuccessPage() {
  usePageSeo({
    title: 'Order Confirmed',
    description: 'Your Beej Spices order summary and tracking timeline.',
    path: '/order-success',
  });

  let order = null;
  try {
    const raw = sessionStorage.getItem('beej_last_order');
    order = raw ? JSON.parse(raw) : null;
  } catch {
    order = null;
  }

  const timeline = [
    { label: 'Order Placed', status: 'done', note: 'Received at Beej Spices', icon: CheckCircle2 },
    { label: 'Packed at Kota Facility', status: 'active', note: 'Fresh batch quality check & seal', icon: Package },
    { label: 'Dispatched', status: 'pending', note: 'Courier handover & tracking link', icon: Truck },
    { label: 'Delivered', status: 'pending', note: order?.estimatedDate ? `Est. ${order.estimatedDate}` : 'At your kitchen door', icon: Home },
  ];

  return (
    <main className="bg-ivory texture-paper min-h-screen py-12 sm:py-16">
      <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-[16px] bg-white border border-forest/15 p-6 sm:p-10 shadow-card space-y-6">
          <div className="text-center space-y-2">
            <div className="w-14 h-14 rounded-full bg-sage-soft text-forest flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <p className="eyebrow text-sage">Demo Order Preview</p>
            <h1 className="heading-lg font-serif text-forest">
              Thank you{order?.customer?.fullName ? `, ${order.customer.fullName}` : ''}!
            </h1>
            <p className="text-sm text-ink-muted">
              {order
                ? `Order Reference ${order.orderId} • Payment mode: ${order.paymentMethod.toUpperCase()}`
                : 'Your order preview has been recorded.'}
            </p>
          </div>

          {/* Tracking Timeline UI */}
          <div className="pt-4 border-t border-forest/10">
            <h2 className="font-serif font-semibold text-lg text-forest mb-4">
              Order Tracking Timeline
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
              {timeline.map(({ label, status, note, icon: Icon }) => (
                <div
                  key={label}
                  className={`rounded-[12px] p-3.5 border ${
                    status === 'done'
                      ? 'bg-sage-soft/70 border-forest/30'
                      : status === 'active'
                        ? 'bg-ivory border-gold'
                        : 'bg-ivory/50 border-forest/10 opacity-75'
                  }`}
                >
                  <Icon className="w-5 h-5 text-forest mb-2" />
                  <p className="text-xs font-bold text-forest">{label}</p>
                  <p className="text-[11px] text-ink-muted mt-0.5">{note}</p>
                </div>
              ))}
            </div>
          </div>

          {order && (
            <div className="rounded-[12px] bg-ivory p-4 text-sm space-y-1.5 border border-forest/10">
              <div className="flex justify-between">
                <span className="text-ink-muted">Deliver to</span>
                <span className="font-semibold text-ink">
                  {order.customer.city}, {order.customer.pin}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-ink-muted">Total Payable</span>
                <span className="font-serif font-bold text-forest">
                  {formatINR(order.total)}
                </span>
              </div>
            </div>
          )}

          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <Link
              to="/shop"
              className="tap-target inline-flex items-center gap-2 rounded-full bg-forest text-ivory font-bold text-sm px-6 py-3"
            >
              Continue Shopping <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/traceability"
              className="tap-target inline-flex items-center gap-2 rounded-full border border-forest text-forest font-bold text-sm px-6 py-3"
            >
              Trace Your Pack
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
