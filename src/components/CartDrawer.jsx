import React from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Plus, Minus, Trash2, ShoppingBag, Truck, ArrowRight } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { siteConfig } from '../data/siteConfig';
import { PackMockup } from './SpiceArtwork';

export function CartDrawer() {
  const { items, totalCount, isCartOpen, setIsCartOpen, updateQuantity, removeItem, clearCart } =
    useCart();

  const targetCount = siteConfig.cart.freeDeliveryItemTarget;
  const progress = Math.min(100, Math.round((totalCount / targetCount) * 100));
  const remaining = Math.max(0, targetCount - totalCount);

  const whatsappOrderText = encodeURIComponent(
    `Namaste Beej Spices! I would like to place an order:\n${items
      .map((i) => `- ${i.name} (${i.size}) x ${i.quantity}`)
      .join('\n')}`
  );

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            key="cart-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsCartOpen(false)}
            className="fixed inset-0 z-[70] bg-soil/60 backdrop-blur-xs"
          />

          {/* Drawer */}
          <motion.aside
            key="cart-panel"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 32 }}
            className="fixed top-0 right-0 bottom-0 z-[75] w-full max-w-md bg-cream text-soil shadow-2xl flex flex-col"
            role="dialog"
            aria-label="Shopping bag"
          >
            {/* Header */}
            <div className="px-5 py-4 border-b border-soil/10 flex items-center justify-between bg-sand/50">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="w-5 h-5 text-chilli" />
                <h2 className="font-serif font-bold text-xl">
                  Your Spice Bag <span className="text-soil/60 text-base">({totalCount})</span>
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setIsCartOpen(false)}
                aria-label="Close spice bag"
                className="tap-target inline-flex items-center justify-center w-10 h-10 rounded-full hover:bg-soil/10 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Free Delivery Progress Bar (Placeholder threshold) */}
            <div className="px-5 py-3.5 bg-cardamom/10 border-b border-cardamom/15">
              <div className="flex items-center gap-2 text-xs font-semibold text-cardamom">
                <Truck className="w-4 h-4 shrink-0" />
                {remaining === 0 ? (
                  <span>Free delivery unlocked (threshold placeholder: {siteConfig.cart.freeDeliveryThresholdLabel})</span>
                ) : (
                  <span>
                    Add {remaining} more {remaining === 1 ? 'pack' : 'packs'} for free delivery (threshold:{' '}
                    {siteConfig.cart.freeDeliveryThresholdLabel})
                  </span>
                )}
              </div>
              <div className="mt-2 h-2 w-full rounded-full bg-cardamom/15 overflow-hidden">
                <div
                  className="h-full rounded-full bg-cardamom transition-all duration-500"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>

            {/* Items List */}
            <div className="flex-1 overflow-y-auto px-5 py-4 space-y-4">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12">
                  <div className="w-16 h-16 rounded-full bg-sand flex items-center justify-center mb-4">
                    <ShoppingBag className="w-7 h-7 text-soil/50" />
                  </div>
                  <p className="font-serif text-xl font-semibold text-soil">
                    Your spice bag is empty
                  </p>
                  <p className="text-sm text-soil/70 mt-1.5 max-w-xs">
                    Explore farm-fresh turmeric, red chilli, coriander, cumin, and whole spices straight from Kota.
                  </p>
                  <Link
                    to="/shop"
                    onClick={() => setIsCartOpen(false)}
                    className="mt-6 inline-flex items-center gap-2 px-6 py-3 rounded-full bg-turmeric text-soil font-bold text-sm hover:bg-turmeric-light transition-colors tap-target"
                  >
                    Explore Spices <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              ) : (
                items.map((item) => (
                  <div
                    key={item.key}
                    className="flex gap-3.5 p-3 rounded-2xl bg-sand/60 border border-soil/10"
                  >
                    <div className="w-16 h-20 rounded-xl bg-cream flex items-center justify-center shrink-0 p-1">
                      <PackMockup
                        name={item.name}
                        hindiName={item.hindiName}
                        size={item.size}
                        packBg={item.packBg}
                        packText={item.packText}
                        accentColor={item.accentColor}
                        packType={item.packType}
                        className="w-full h-full"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <Link
                          to={`/product/${item.slug}`}
                          onClick={() => setIsCartOpen(false)}
                          className="font-serif font-semibold text-base text-soil hover:text-chilli truncate"
                        >
                          {item.name}
                        </Link>
                        <button
                          type="button"
                          onClick={() => removeItem(item.key)}
                          aria-label={`Remove ${item.name}`}
                          className="text-soil/45 hover:text-chilli p-1"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                      <p className="text-xs text-soil/65 mt-0.5">
                        Pack: <span className="font-semibold text-soil">{item.size}</span> •{' '}
                        <span className="font-semibold text-chilli">{item.priceDisplay}</span>
                      </p>

                      <div className="mt-3 flex items-center justify-between">
                        <div className="inline-flex items-center rounded-full border border-soil/15 bg-cream">
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.key, -1)}
                            aria-label="Decrease quantity"
                            className="w-8 h-8 inline-flex items-center justify-center hover:text-chilli"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="w-7 text-center text-sm font-bold">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.key, 1)}
                            aria-label="Increase quantity"
                            className="w-8 h-8 inline-flex items-center justify-center hover:text-chilli"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="p-5 border-t border-soil/10 bg-sand/40 space-y-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-soil/75">Estimated Total (Placeholder)</span>
                  <span className="font-serif font-bold text-lg text-soil">₹XXX</span>
                </div>
                <p className="text-[11px] text-soil/60">
                  Prices are editable placeholders in productsData.js. Order directly via WhatsApp or shop on Blinkit, Amazon & Flipkart.
                </p>
                <a
                  href={`https://wa.me/${siteConfig.contact.whatsappRaw}?text=${whatsappOrderText}`}
                  target="_blank"
                  rel="noreferrer"
                  className="tap-target w-full inline-flex items-center justify-center gap-2 rounded-full bg-turmeric text-soil font-bold text-sm py-3.5 px-5 hover:bg-turmeric-light transition-colors"
                >
                  Order via WhatsApp <ArrowRight className="w-4 h-4" />
                </a>
                <button
                  type="button"
                  onClick={clearCart}
                  className="w-full text-xs text-soil/60 hover:text-chilli py-1 transition-colors"
                >
                  Clear bag
                </button>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
