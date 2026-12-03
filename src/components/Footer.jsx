import React from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Mail, Phone, MapPin, Globe, MessageCircle, ShoppingBag } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { BrandWordmark } from './BrandMark';
import { SpiceCornerArt } from './SpiceArtwork';

export function Footer() {
  return (
    <footer className="relative bg-soil text-cream overflow-hidden texture-jute border-t border-turmeric/20">
      {/* Subtle 6% Spice Line-Art Corners */}
      <SpiceCornerArt
        type="chilli"
        color="#FBF3E4"
        className="w-48 h-48 absolute -top-6 -right-6"
      />
      <SpiceCornerArt
        type="coriander"
        color="#E9A21B"
        className="w-44 h-44 absolute -bottom-8 -left-6"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-cream/15">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <BrandWordmark variant="light" size="lg" />
            <p className="font-devanagari text-xl text-turmeric pt-1">
              {siteConfig.brand.taglineHindi}
            </p>
            <p className="text-sm text-cream/75 leading-relaxed max-w-sm">
              {siteConfig.brand.tagline} Traceable, export-grade Indian spices sourced near-directly from farmers and minimally processed at our own facility in Arandkhera Village, Kota (Rajasthan).
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a
                href={siteConfig.contact.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="tap-target inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cream/10 hover:bg-turmeric hover:text-soil text-cream text-xs font-semibold transition-colors"
              >
                <Instagram className="w-4 h-4" />
                {siteConfig.contact.instagramHandle}
              </a>
              <a
                href={siteConfig.brand.url}
                target="_blank"
                rel="noreferrer"
                className="tap-target inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cream/10 hover:bg-turmeric hover:text-soil text-cream text-xs font-semibold transition-colors"
              >
                <Globe className="w-4 h-4" />
                {siteConfig.brand.domain}
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="eyebrow-label text-turmeric mb-4">Quick Links</h3>
            <ul className="space-y-2.5 text-sm text-cream/80">
              <li>
                <Link to="/shop" className="hover:text-turmeric transition-colors">
                  Shop Spices
                </Link>
              </li>
              <li>
                <Link to="/our-story" className="hover:text-turmeric transition-colors">
                  Our Story
                </Link>
              </li>
              <li>
                <Link to="/business" className="hover:text-turmeric transition-colors">
                  For Business (HoReCa)
                </Link>
              </li>
              <li>
                <Link to="/stores" className="hover:text-turmeric transition-colors">
                  Store Locator
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-turmeric transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Where to Buy */}
          <div className="lg:col-span-3">
            <h3 className="eyebrow-label text-turmeric mb-4">Where to Find Us</h3>
            <ul className="space-y-3 text-sm text-cream/80">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-turmeric shrink-0 mt-0.5" />
                <span>
                  <strong className="text-cream">Flagship Store:</strong> Sector 31, NH-48 (Delhi–Jaipur Highway), Gurugram
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-cardamom-light shrink-0 mt-0.5" />
                <span>
                  <strong className="text-cream">Processing Facility:</strong> Arandkhera Village, Kota, Rajasthan
                </span>
              </li>
              <li className="text-xs text-cream/65 pt-1">
                Also on Blinkit, Amazon, Flipkart & retail stores in Gurugram, Manesar, Rewari & Kota.
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3">
            <h3 className="eyebrow-label text-turmeric mb-4">Get in Touch</h3>
            <ul className="space-y-3 text-sm text-cream/85">
              <li>
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="inline-flex items-center gap-2.5 hover:text-turmeric transition-colors"
                >
                  <Mail className="w-4 h-4 text-turmeric" />
                  {siteConfig.contact.email}
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.contact.whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2.5 hover:text-turmeric transition-colors"
                >
                  <Phone className="w-4 h-4 text-turmeric" />
                  WhatsApp: {siteConfig.contact.whatsappDisplay}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-6 md:pr-36 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-cream/60">
          <p>{siteConfig.brand.copyright}. All rights reserved.</p>
          <p>Traceable • Export-Grade • No Added Colours or Artificial Flavours</p>
        </div>
      </div>
    </footer>
  );
}

/**
 * Floating WhatsApp Button (desktop bottom-right; hidden on small phones where
 * WhatsApp is cleanly built into the sticky mobile bottom bar to avoid overlap).
 */
export function WhatsAppFloat() {
  return (
    <a
      href={siteConfig.contact.whatsappUrl}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat with Beej Spices on WhatsApp"
      className="hidden md:inline-flex fixed bottom-6 right-6 z-40 items-center gap-2.5 px-4 py-3 rounded-full bg-cardamom text-cream font-semibold text-sm shadow-warm-lg hover:bg-cardamom-light active:scale-95 transition-all border border-cream/20"
    >
      <MessageCircle className="w-5 h-5 text-turmeric" />
      <span>WhatsApp</span>
    </a>
  );
}

/**
 * Sticky Mobile Bottom Bar (Shop • Stores • WhatsApp)
 * Body has 64px bottom padding on mobile so nothing ever hides behind it.
 */
export function MobileBottomBar() {
  return (
    <nav
      aria-label="Quick Mobile Actions"
      className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-soil/95 backdrop-blur-md text-cream border-t border-turmeric/25 h-16 px-2 grid grid-cols-3 items-center"
    >
      <Link
        to="/shop"
        className="tap-target flex flex-col items-center justify-center gap-0.5 text-cream hover:text-turmeric transition-colors"
      >
        <ShoppingBag className="w-5 h-5 text-turmeric" />
        <span className="text-[11px] font-semibold tracking-wide">Shop</span>
      </Link>
      <Link
        to="/stores"
        className="tap-target flex flex-col items-center justify-center gap-0.5 text-cream hover:text-turmeric transition-colors border-x border-cream/10"
      >
        <MapPin className="w-5 h-5 text-turmeric" />
        <span className="text-[11px] font-semibold tracking-wide">Stores</span>
      </Link>
      <a
        href={siteConfig.contact.whatsappUrl}
        target="_blank"
        rel="noreferrer"
        className="tap-target flex flex-col items-center justify-center gap-0.5 text-cream hover:text-turmeric transition-colors"
      >
        <MessageCircle className="w-5 h-5 text-turmeric" />
        <span className="text-[11px] font-semibold tracking-wide">WhatsApp</span>
      </a>
    </nav>
  );
}
