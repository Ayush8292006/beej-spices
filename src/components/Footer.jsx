import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Mail, Phone, MapPin, MessageCircle, Send, CheckCircle2 } from 'lucide-react';
import { siteConfig } from '../config/site.config';
import { BrandLogo } from './BrandLogo';
import { submitLead } from '../utils/apiStub';

export function Footer() {
  const [email, setEmail] = useState('');
  const [hp, setHp] = useState('');
  const [status, setStatus] = useState({ state: 'idle', msg: '' });

  const handleSubscribe = async (e) => {
    e.preventDefault();
    setStatus({ state: 'loading', msg: '' });
    try {
      await submitLead({
        source: 'footer_newsletter',
        businessType: 'Newsletter',
        name: 'Newsletter Subscriber',
        email,
        website_hp: hp,
        message: 'Subscribed to Beej Spices newsletter.',
      });
      setStatus({ state: 'done', msg: 'Thank you for joining the Beej kitchen list.' });
      setEmail('');
    } catch (err) {
      setStatus({ state: 'error', msg: err.message || 'Please enter a valid email.' });
    }
  };

  return (
    <footer className="bg-forest-deep text-ivory border-t border-gold/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-ivory/15">
          {/* Brand Column (Light container for official logo on dark green) */}
          <div className="lg:col-span-4 space-y-4">
            <Link to="/" className="inline-block focus-visible:outline-gold rounded-xl">
              <BrandLogo onDark size="md" />
            </Link>
            <p className="font-serif text-lg text-gold-light">
              {siteConfig.brand.tagline}
            </p>
            <p className="text-sm text-ivory/80 leading-relaxed max-w-sm">
              Traceable Indian spices, super seeds, pure honey, and wholesome snacks sourced near-directly from farmers and thoughtfully processed in Arandkhera, Kota.
            </p>

            {/* Social Icons */}
            <div className="flex items-center gap-3 pt-1">
              <a
                href={siteConfig.contact.instagramUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="Beej Spices on Instagram"
                className="tap-target inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-ivory/10 hover:bg-gold hover:text-forest-deep text-ivory text-xs font-semibold transition-colors"
              >
                <Instagram className="w-4 h-4" aria-hidden="true" />
                <span>{siteConfig.contact.instagramHandle}</span>
              </a>
              <a
                href={siteConfig.contact.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="Beej Spices on WhatsApp"
                className="tap-target inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-ivory/10 hover:bg-gold hover:text-forest-deep text-ivory text-xs font-semibold transition-colors"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Shop Column */}
          <div className="lg:col-span-2">
            <h3 className="eyebrow text-gold mb-4">Shop</h3>
            <ul className="space-y-2.5 text-sm text-ivory/80">
              <li><Link to="/shop" className="hover:text-gold-light transition-colors">All Products</Link></li>
              <li><Link to="/shop/whole-spices" className="hover:text-gold-light transition-colors">Whole Spices</Link></li>
              <li><Link to="/shop/ground-spices" className="hover:text-gold-light transition-colors">Ground Spices</Link></li>
              <li><Link to="/shop/super-seeds" className="hover:text-gold-light transition-colors">Super Seeds</Link></li>
              <li><Link to="/shop/honey-naturals" className="hover:text-gold-light transition-colors">Honey & Naturals</Link></li>
              <li><Link to="/shop/healthy-snacks" className="hover:text-gold-light transition-colors">Healthy Snacks</Link></li>
            </ul>
          </div>

          {/* Business Column */}
          <div className="lg:col-span-2">
            <h3 className="eyebrow text-gold mb-4">Business</h3>
            <ul className="space-y-2.5 text-sm text-ivory/80">
              <li><Link to="/partner/retail-partnership" className="hover:text-gold-light transition-colors">Retail Partnership</Link></li>
              <li><Link to="/partner/mini-store" className="hover:text-gold-light transition-colors">Mini Store</Link></li>
              <li><Link to="/partner/exclusive-franchise" className="hover:text-gold-light transition-colors">Exclusive Franchise</Link></li>
              <li><Link to="/partner/distributorship" className="hover:text-gold-light transition-colors">Distributorship</Link></li>
              <li><Link to="/partner/private-label-manufacturing" className="hover:text-gold-light transition-colors">Private Labelling</Link></li>
              <li><Link to="/partner/international-partnership" className="hover:text-gold-light transition-colors">International</Link></li>
            </ul>
          </div>

          {/* Support + Newsletter */}
          <div className="lg:col-span-4 space-y-5">
            <div>
              <h3 className="eyebrow text-gold mb-3">Support</h3>
              <ul className="space-y-2 text-sm text-ivory/80">
                <li><Link to="/our-story" className="hover:text-gold-light transition-colors">Our Story</Link></li>
                <li><Link to="/traceability" className="hover:text-gold-light transition-colors">Traceability</Link></li>
                <li><Link to="/recipes" className="hover:text-gold-light transition-colors">Recipes & Storage</Link></li>
                <li><Link to="/stores" className="hover:text-gold-light transition-colors">Store Locator (Gurugram NH-48)</Link></li>
                <li><Link to="/contact" className="hover:text-gold-light transition-colors">Contact Us</Link></li>
              </ul>
            </div>

            {/* Newsletter */}
            <div className="pt-2">
              <p className="text-xs font-bold uppercase tracking-wider text-gold mb-2">
                Harvest Notes & Seasonal Offers
              </p>
              {status.state === 'done' ? (
                <div className="flex items-center gap-2 text-xs text-gold-light bg-ivory/10 px-3.5 py-2.5 rounded-xl">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>{status.msg}</span>
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="flex gap-2">
                  {/* Honeypot anti-spam field */}
                  <input
                    type="text"
                    name="website_hp"
                    value={hp}
                    onChange={(e) => setHp(e.target.value)}
                    tabIndex={-1}
                    autoComplete="off"
                    className="sr-only"
                    aria-hidden="true"
                  />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    aria-label="Email for newsletter"
                    className="flex-1 min-w-0 rounded-full bg-ivory/10 border border-ivory/20 px-4 py-2.5 text-xs sm:text-sm text-ivory placeholder:text-ivory/50 focus:outline-none focus:border-gold"
                  />
                  <button
                    type="submit"
                    disabled={status.state === 'loading'}
                    aria-label="Subscribe to newsletter"
                    className="tap-target inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full bg-gold text-forest-deep font-bold text-xs hover:bg-gold-light transition-colors shrink-0"
                  >
                    <Send className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Join</span>
                  </button>
                </form>
              )}
              {status.state === 'error' && (
                <p className="text-xs text-gold-light mt-1.5">{status.msg}</p>
              )}
            </div>
          </div>
        </div>

        {/* Food Labelling & Compliance Disclosure Row */}
        <div className="py-5 border-b border-ivory/10 flex flex-col lg:flex-row lg:items-center justify-between gap-3 text-xs text-ivory/70">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5">
            <span>
              <strong className="text-ivory/90">FSSAI Lic. No.:</strong> {siteConfig.compliance.fssaiNumber}
            </span>
            <span className="inline-flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-gold" aria-hidden="true" />
              {siteConfig.compliance.marketedBy}
            </span>
            <span className="inline-flex items-center gap-1">
              <Mail className="w-3.5 h-3.5 text-gold" aria-hidden="true" />
              {siteConfig.contact.email}
            </span>
            <span className="inline-flex items-center gap-1">
              <Phone className="w-3.5 h-3.5 text-gold" aria-hidden="true" />
              {siteConfig.contact.whatsappDisplay}
            </span>
          </div>
        </div>

        {/* Policy Links & Copyright */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-ivory/65">
          <p>{siteConfig.brand.copyright}. All rights reserved.</p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link to="/privacy-policy" className="hover:text-gold-light transition-colors">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-gold-light transition-colors">Terms of Use</Link>
            <Link to="/shipping-policy" className="hover:text-gold-light transition-colors">Shipping Policy</Link>
            <Link to="/cancellation-returns" className="hover:text-gold-light transition-colors">Cancellation & Returns</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

export function WhatsAppFloat() {
  return (
    <a
      href={siteConfig.contact.whatsappUrl}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat with Beej Spices on WhatsApp"
      className="fixed bottom-5 right-5 z-40 tap-target inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-forest text-ivory font-semibold text-xs sm:text-sm shadow-card-hover hover:bg-forest-deep border border-gold/40 transition-colors"
    >
      <MessageCircle className="w-4 h-4 text-gold" aria-hidden="true" />
      <span className="hidden sm:inline">WhatsApp Us</span>
    </a>
  );
}
