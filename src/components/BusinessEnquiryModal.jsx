import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle2, Send } from 'lucide-react';
import { useCart } from '../context/CartContext';

const ENQUIRY_TYPES = ['HoReCa', 'Cloud Kitchen', 'Bulk Buyer', 'Distributor / Retail'];

export function BusinessEnquiryModal() {
  const { isQuoteModalOpen, setIsQuoteModalOpen, quoteDefaultType } = useCart();
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: '',
    company: '',
    phone: '',
    email: '',
    type: quoteDefaultType || 'HoReCa',
    quantity: '',
    message: '',
  });

  useEffect(() => {
    setForm((prev) => ({ ...prev, type: quoteDefaultType || 'HoReCa' }));
  }, [quoteDefaultType]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleClose = () => {
    setIsQuoteModalOpen(false);
    setTimeout(() => setSubmitted(false), 300);
  };

  return (
    <AnimatePresence>
      {isQuoteModalOpen && (
        <div className="fixed inset-0 z-[80] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="absolute inset-0 bg-soil/70 backdrop-blur-xs"
          />
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full max-w-lg max-h-[90svh] overflow-y-auto rounded-3xl bg-cream text-soil shadow-2xl border border-soil/10 p-6 sm:p-8"
            role="dialog"
            aria-label="Request a business quote"
          >
            <div className="flex items-start justify-between gap-4 mb-5">
              <div>
                <p className="eyebrow-label text-chilli">FOR BUSINESS</p>
                <h3 className="font-serif font-bold text-2xl sm:text-3xl mt-1">
                  Request a Bulk Quote
                </h3>
              </div>
              <button
                type="button"
                onClick={handleClose}
                aria-label="Close quote form"
                className="tap-target inline-flex items-center justify-center w-10 h-10 rounded-full bg-sand hover:bg-sand-dark transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {submitted ? (
              <div className="py-10 text-center space-y-4">
                <div className="w-14 h-14 rounded-full bg-cardamom/15 text-cardamom flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h4 className="font-serif text-2xl font-bold text-soil">
                  Dhanyavaad, {form.name || 'partner'}!
                </h4>
                <p className="text-sm text-soil/75 max-w-sm mx-auto">
                  We have received your {form.type} enquiry. Our Kota & Gurugram team will reach out shortly with samples and bulk pricing.
                </p>
                <button
                  type="button"
                  onClick={handleClose}
                  className="mt-2 inline-flex items-center justify-center px-6 py-3 rounded-full bg-turmeric text-soil font-bold text-sm tap-target"
                >
                  Back to Beej Spices
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-soil/75 mb-1">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="e.g. Aarav Mehta"
                      className="w-full rounded-xl bg-sand/60 border border-soil/15 px-3.5 py-2.5 text-sm focus:outline-none focus:border-chilli"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-soil/75 mb-1">
                      Company / Kitchen *
                    </label>
                    <input
                      type="text"
                      required
                      value={form.company}
                      onChange={(e) => setForm({ ...form, company: e.target.value })}
                      placeholder="Restaurant / Brand name"
                      className="w-full rounded-xl bg-sand/60 border border-soil/15 px-3.5 py-2.5 text-sm focus:outline-none focus:border-chilli"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-soil/75 mb-1">
                      Phone / WhatsApp *
                    </label>
                    <input
                      type="tel"
                      required
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="+91 XXXXX XXXXX"
                      className="w-full rounded-xl bg-sand/60 border border-soil/15 px-3.5 py-2.5 text-sm focus:outline-none focus:border-chilli"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-soil/75 mb-1">
                      Email *
                    </label>
                    <input
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="you@company.com"
                      className="w-full rounded-xl bg-sand/60 border border-soil/15 px-3.5 py-2.5 text-sm focus:outline-none focus:border-chilli"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-soil/75 mb-1">
                      Enquiry Type *
                    </label>
                    <select
                      value={form.type}
                      onChange={(e) => setForm({ ...form, type: e.target.value })}
                      className="w-full rounded-xl bg-sand/60 border border-soil/15 px-3.5 py-2.5 text-sm focus:outline-none focus:border-chilli"
                    >
                      {ENQUIRY_TYPES.map((t) => (
                        <option key={t} value={t}>
                          {t}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-soil/75 mb-1">
                      Approx. Monthly Quantity
                    </label>
                    <input
                      type="text"
                      value={form.quantity}
                      onChange={(e) => setForm({ ...form, quantity: e.target.value })}
                      placeholder="e.g. 25 kg / 100 kg"
                      className="w-full rounded-xl bg-sand/60 border border-soil/15 px-3.5 py-2.5 text-sm focus:outline-none focus:border-chilli"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-soil/75 mb-1">
                    Spices Needed / Message
                  </label>
                  <textarea
                    rows={3}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Tell us which spices, pack sizes, or delivery city you are looking for..."
                    className="w-full rounded-xl bg-sand/60 border border-soil/15 px-3.5 py-2.5 text-sm focus:outline-none focus:border-chilli resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="tap-target w-full inline-flex items-center justify-center gap-2 rounded-full bg-turmeric text-soil font-bold text-sm py-3.5 px-6 hover:bg-turmeric-light transition-colors"
                >
                  <Send className="w-4 h-4" />
                  Submit Enquiry
                </button>
              </form>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
