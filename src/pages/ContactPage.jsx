import React, { useState } from 'react';
import { Mail, Phone, MapPin, Instagram, Send, CheckCircle2, MessageCircle } from 'lucide-react';
import { siteConfig } from '../config/site.config';
import { usePageSeo, buildBreadcrumbSchema } from '../utils/seo';
import { submitLead } from '../utils/apiStub';

export function ContactPage() {
  usePageSeo({
    title: 'Contact Us',
    description: 'Get in touch with Beej Spices for customer support, store locations, or business enquiries.',
    path: '/contact',
    jsonLd: buildBreadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: 'Contact', path: '/contact' },
    ]),
  });

  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    cityCountry: '',
    message: '',
    website_hp: '',
  });
  const [status, setStatus] = useState({ state: 'idle', msg: '' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ state: 'loading', msg: '' });
    try {
      await submitLead({
        ...form,
        source: 'contact_page',
        businessType: 'General Enquiry',
      });
      setStatus({ state: 'done', msg: 'Thank you for writing to Beej Spices. We will reply shortly.' });
      setForm({ name: '', phone: '', email: '', cityCountry: '', message: '', website_hp: '' });
    } catch (err) {
      setStatus({ state: 'error', msg: err.message || 'Please check your input.' });
    }
  };

  return (
    <main className="bg-ivory texture-paper min-h-screen py-10 sm:py-14">
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10">
          <p className="eyebrow text-soil mb-1.5">Contact Beej Spices</p>
          <h1 className="heading-xl font-serif text-forest">
            We would love to hear from you.
          </h1>
          <p className="mt-2 text-sm sm:text-base text-ink-muted">
            Questions about orders, store timings, bulk supply, or partnerships? Reach us directly or send a message below.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 space-y-5">
            <div className="rounded-[16px] bg-white border border-forest/10 p-6 shadow-card space-y-4">
              <h2 className="font-serif font-semibold text-xl text-forest">Direct Channels</h2>
              <a href={`mailto:${siteConfig.contact.email}`} className="flex items-center gap-3 text-sm font-medium text-ink hover:text-forest">
                <Mail className="w-4 h-4 text-forest shrink-0" />
                <span>{siteConfig.contact.email}</span>
              </a>
              <a href={siteConfig.contact.whatsappUrl} target="_blank" rel="noreferrer" className="flex items-center gap-3 text-sm font-medium text-ink hover:text-forest">
                <Phone className="w-4 h-4 text-forest shrink-0" />
                <span>WhatsApp: {siteConfig.contact.whatsappDisplay}</span>
              </a>
              <a href={siteConfig.contact.instagramUrl} target="_blank" rel="noreferrer" className="flex items-center gap-3 text-sm font-medium text-ink hover:text-forest">
                <Instagram className="w-4 h-4 text-forest shrink-0" />
                <span>{siteConfig.contact.instagramHandle}</span>
              </a>
              <a
                href={siteConfig.contact.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="tap-target w-full mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-forest text-ivory text-xs font-bold py-3 px-4 hover:bg-forest-deep"
              >
                <MessageCircle className="w-4 h-4 text-gold" />
                <span>Message on WhatsApp</span>
              </a>
            </div>

            {/* Map Placeholder */}
            <div className="rounded-[16px] bg-forest text-ivory p-6 space-y-4">
              <h3 className="font-serif font-semibold text-xl text-gold">Locations & Map</h3>
              <div className="space-y-3 text-sm text-ivory/85">
                <p className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-gold shrink-0 mt-1" />
                  <span><strong>Flagship Store:</strong> {siteConfig.contact.flagshipAddress}</span>
                </p>
                <p className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-gold shrink-0 mt-1" />
                  <span><strong>Processing Facility:</strong> {siteConfig.contact.processingAddress}</span>
                </p>
              </div>
              <div className="rounded-[12px] bg-ivory/10 border border-ivory/15 p-6 text-center text-xs text-ivory/80">
                Interactive map embed placeholder — add verified Google Maps Embed API key before launch.
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 rounded-[16px] bg-white border border-forest/10 p-6 sm:p-8 shadow-card">
            <h2 className="font-serif font-semibold text-2xl text-forest mb-5">Send a Note</h2>
            {status.state === 'done' ? (
              <div className="py-10 text-center space-y-3">
                <CheckCircle2 className="w-10 h-10 text-forest mx-auto" />
                <p className="font-serif text-xl text-forest">Message Received</p>
                <p className="text-sm text-ink-muted">{status.msg}</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <input
                  type="text"
                  name="website_hp"
                  value={form.website_hp}
                  onChange={(e) => setForm({ ...form, website_hp: e.target.value })}
                  tabIndex={-1}
                  autoComplete="off"
                  className="sr-only"
                  aria-hidden="true"
                />
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-ink-muted mb-1">Name *</label>
                    <input
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="w-full rounded-xl bg-ivory border border-forest/15 px-3.5 py-2.5 text-sm focus:outline-none focus:border-forest"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-ink-muted mb-1">Phone / WhatsApp</label>
                    <input
                      type="tel"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      className="w-full rounded-xl bg-ivory border border-forest/15 px-3.5 py-2.5 text-sm focus:outline-none focus:border-forest"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-ink-muted mb-1">Email *</label>
                    <input
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="w-full rounded-xl bg-ivory border border-forest/15 px-3.5 py-2.5 text-sm focus:outline-none focus:border-forest"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-ink-muted mb-1">City / Country</label>
                    <input
                      type="text"
                      value={form.cityCountry}
                      onChange={(e) => setForm({ ...form, cityCountry: e.target.value })}
                      className="w-full rounded-xl bg-ivory border border-forest/15 px-3.5 py-2.5 text-sm focus:outline-none focus:border-forest"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-ink-muted mb-1">Message *</label>
                  <textarea
                    rows={4}
                    required
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="w-full rounded-xl bg-ivory border border-forest/15 px-3.5 py-2.5 text-sm focus:outline-none focus:border-forest resize-none"
                  />
                </div>
                {status.state === 'error' && (
                  <p className="text-xs font-semibold text-terracotta">{status.msg}</p>
                )}
                <button
                  type="submit"
                  disabled={status.state === 'loading'}
                  className="tap-target inline-flex items-center gap-2 rounded-full bg-forest text-ivory font-bold text-sm px-7 py-3.5 hover:bg-forest-deep"
                >
                  <Send className="w-4 h-4" />
                  <span>{status.state === 'loading' ? 'Sending…' : 'Send Message'}</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
