import React, { useEffect, useState } from 'react';
import { Mail, Phone, MapPin, Instagram, Send, CheckCircle2 } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { RevealHeading } from '../components/RevealText';
import { PromiseSection } from '../components/sections/MarqueeAndPromise';
import {
  EmpoweringFarmersSection,
  KotaFacilitySection,
} from '../components/sections/FarmersAndKotaSection';
import {
  WhereToBuySection,
  ForBusinessSection,
} from '../components/sections/WhereToBuyAndBusinessSection';
import {
  StatsBandSection,
  NewsletterSection,
} from '../components/sections/StatsReviewsGuideNewsletter';

function PageHeroBanner({ eyebrow, title, subtitle, hindi }) {
  return (
    <section className="pt-32 sm:pt-36 pb-14 sm:pb-16 bg-soil text-cream texture-jute relative overflow-hidden">
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl">
        <p className="eyebrow-label text-turmeric mb-2">{eyebrow}</p>
        <RevealHeading
          lines={[title]}
          as="h1"
          className="heading-hero font-serif font-bold text-cream"
        />
        {hindi && (
          <p className="font-devanagari text-xl sm:text-2xl text-turmeric mt-3">
            {hindi}
          </p>
        )}
        <p className="mt-4 text-base sm:text-lg text-cream/80 leading-relaxed max-w-2xl">
          {subtitle}
        </p>
      </div>
    </section>
  );
}

export function OurStoryPage() {
  useEffect(() => {
    document.title = 'Our Story — BEEJ SPICES | Jaisa Beej, Waisa Bhavishya';
  }, []);

  return (
    <main>
      <PageHeroBanner
        eyebrow="OUR STORY"
        title="Jaisa Beej, Waisa Bhavishya."
        hindi={siteConfig.brand.taglineHindi}
        subtitle="As the seed, so the future. We partner near-directly with Indian farmers and process every spice at our own facility in Arandkhera Village, Kota—bringing export-grade purity to everyday Indian kitchens."
      />
      <PromiseSection />
      <EmpoweringFarmersSection />
      <KotaFacilitySection />
      <StatsBandSection />
      <NewsletterSection />
    </main>
  );
}

export function BusinessPage() {
  useEffect(() => {
    document.title = 'For Business (HoReCa & Bulk) — BEEJ SPICES';
  }, []);

  return (
    <main>
      <PageHeroBanner
        eyebrow="FOR BUSINESS • B2B"
        title="Traceable spices for kitchens that serve hundreds daily."
        subtitle="Consistent aroma, honest purity, and direct supply from our Kota processing facility for HoReCa, cloud kitchens, bulk buyers, and regional distributors."
      />
      <ForBusinessSection />
      <KotaFacilitySection />
      <NewsletterSection />
    </main>
  );
}

export function StoresPage() {
  useEffect(() => {
    document.title = 'Store Locator — BEEJ SPICES | Sector 31 Gurugram & Retail';
  }, []);

  return (
    <main>
      <PageHeroBanner
        eyebrow="STORE LOCATOR"
        title="Visit our Flagship Store on NH-48, Gurugram."
        subtitle="Stop by Sector 31 on the Delhi–Jaipur Highway (about 20–25 min from IGI Airport, with ample parking), or find Beej Spices across Gurugram, Manesar, Rewari, Kota, Blinkit, Amazon, and Flipkart."
      />
      <WhereToBuySection />
      <NewsletterSection />
    </main>
  );
}

export function ContactPage() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });

  useEffect(() => {
    document.title = 'Contact Us — BEEJ SPICES';
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <main className="bg-cream min-h-screen">
      <PageHeroBanner
        eyebrow="CONTACT BEEJ SPICES"
        title="We would love to hear from you."
        subtitle="Questions about our spices, store timings, bulk orders, or farmer partnerships? Reach out on WhatsApp, email, or send us a note below."
      />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          {/* Contact Details */}
          <div className="lg:col-span-5 space-y-5">
            <div className="rounded-3xl bg-sand/75 border border-soil/10 p-6 space-y-4">
              <h2 className="font-serif font-bold text-2xl text-soil">Direct Channels</h2>
              <a
                href={`mailto:${siteConfig.contact.email}`}
                className="flex items-center gap-3 text-sm font-semibold text-soil hover:text-chilli"
              >
                <span className="w-10 h-10 rounded-full bg-cream flex items-center justify-center text-chilli shrink-0">
                  <Mail className="w-5 h-5" />
                </span>
                {siteConfig.contact.email}
              </a>
              <a
                href={siteConfig.contact.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 text-sm font-semibold text-soil hover:text-chilli"
              >
                <span className="w-10 h-10 rounded-full bg-cream flex items-center justify-center text-cardamom shrink-0">
                  <Phone className="w-5 h-5" />
                </span>
                WhatsApp: {siteConfig.contact.whatsappDisplay}
              </a>
              <a
                href={siteConfig.contact.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 text-sm font-semibold text-soil hover:text-chilli"
              >
                <span className="w-10 h-10 rounded-full bg-cream flex items-center justify-center text-chilli shrink-0">
                  <Instagram className="w-5 h-5" />
                </span>
                Instagram: {siteConfig.contact.instagramHandle}
              </a>
            </div>

            <div className="rounded-3xl bg-soil text-cream p-6 space-y-4">
              <h3 className="font-serif font-bold text-xl text-turmeric">Our Locations</h3>
              <div className="flex items-start gap-3 text-sm text-cream/85">
                <MapPin className="w-5 h-5 text-turmeric shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-cream">Flagship Store</p>
                  <p>Sector 31, NH-48 (Delhi–Jaipur Highway), Gurugram, Haryana</p>
                </div>
              </div>
              <div className="flex items-start gap-3 text-sm text-cream/85">
                <MapPin className="w-5 h-5 text-cardamom-light shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-cream">Processing Facility</p>
                  <p>Arandkhera Village, Kota, Rajasthan</p>
                </div>
              </div>
            </div>
          </div>

          {/* Message Form */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl bg-sand/60 border border-soil/10 p-6 sm:p-8">
              <h2 className="font-serif font-bold text-2xl sm:text-3xl text-soil mb-5">
                Send Us a Note
              </h2>
              {sent ? (
                <div className="py-10 text-center space-y-3">
                  <CheckCircle2 className="w-12 h-12 text-cardamom mx-auto" />
                  <h3 className="font-serif font-bold text-2xl text-soil">
                    Message received!
                  </h3>
                  <p className="text-sm text-soil/75">
                    Thank you for writing to Beej Spices. We&apos;ll reply soon.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-soil/70 mb-1">
                        Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="Your full name"
                        className="w-full rounded-xl bg-cream border border-soil/15 px-4 py-3 text-sm focus:outline-none focus:border-chilli"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-soil/70 mb-1">
                        Phone / WhatsApp
                      </label>
                      <input
                        type="tel"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        placeholder="+91 XXXXX XXXXX"
                        className="w-full rounded-xl bg-cream border border-soil/15 px-4 py-3 text-sm focus:outline-none focus:border-chilli"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-soil/70 mb-1">
                      Email *
                    </label>
                    <input
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="you@example.com"
                      className="w-full rounded-xl bg-cream border border-soil/15 px-4 py-3 text-sm focus:outline-none focus:border-chilli"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-soil/70 mb-1">
                      Message *
                    </label>
                    <textarea
                      rows={4}
                      required
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="How can we help?"
                      className="w-full rounded-xl bg-cream border border-soil/15 px-4 py-3 text-sm focus:outline-none focus:border-chilli resize-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="tap-target inline-flex items-center justify-center gap-2 rounded-full bg-turmeric text-soil font-bold text-sm px-7 py-3.5 hover:bg-turmeric-light transition-colors"
                  >
                    <Send className="w-4 h-4" />
                    Send Message
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
