import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  CheckCircle2,
  ChevronDown,
  Send,
  MessageCircle,
  ArrowRight,
  Building2,
} from 'lucide-react';
import partnershipsData from '../data/partnerships.json';
import { siteConfig } from '../config/site.config';
import { usePageSeo, buildBreadcrumbSchema } from '../utils/seo';
import { submitLead } from '../utils/apiStub';
import { MediaFrame } from '../components/MediaFrame';

export function PartnerLandingPage() {
  const { slug } = useParams();
  const partner =
    partnershipsData.find((p) => p.slug === slug) || partnershipsData[0];

  const [openFaq, setOpenFaq] = useState(0);
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    cityCountry: '',
    businessType: partner.title,
    message: '',
    website_hp: '',
  });
  const [status, setStatus] = useState({ state: 'idle', msg: '' });

  useEffect(() => {
    setForm((prev) => ({ ...prev, businessType: partner.title }));
    setStatus({ state: 'idle', msg: '' });
    setOpenFaq(0);
    window.scrollTo(0, 0);
  }, [partner]);

  usePageSeo({
    title: `${partner.title} — Partner With Beej Spices`,
    description: partner.heroSubtext,
    path: `/partner/${partner.slug}`,
    jsonLd: buildBreadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: 'Partner With Us', path: '/partner/retail-partnership' },
      { name: partner.title, path: `/partner/${partner.slug}` },
    ]),
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ state: 'loading', msg: '' });
    try {
      await submitLead({
        ...form,
        source: `partner_${partner.slug}`,
      });
      setStatus({
        state: 'done',
        msg: 'Thank you. Our partnerships desk will connect with you shortly.',
      });
    } catch (err) {
      setStatus({ state: 'error', msg: err.message || 'Please check your details.' });
    }
  };

  return (
    <main className="bg-ivory texture-paper min-h-screen">
      {/* Model Switcher Bar */}
      <div className="bg-white border-b border-forest/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center gap-2 overflow-x-auto no-scrollbar">
          <span className="text-[11px] font-bold uppercase tracking-wider text-ink-subtle shrink-0 mr-1">
            Models:
          </span>
          {partnershipsData.map((p) => (
            <Link
              key={p.id}
              to={`/partner/${p.slug}`}
              className={`shrink-0 px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-colors ${
                p.slug === partner.slug
                  ? 'bg-forest text-ivory border-forest'
                  : 'bg-ivory text-ink border-forest/15 hover:border-forest/40'
              }`}
            >
              {p.number}. {p.title}
            </Link>
          ))}
        </div>
      </div>

      {/* Hero */}
      <section className="bg-forest text-ivory py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <p className="eyebrow text-gold">{partner.heroEyebrow}</p>
            <h1 className="heading-hero font-serif text-ivory">
              {partner.heroHeadline}
            </h1>
            <p className="text-sm sm:text-base text-ivory/85 max-w-2xl leading-relaxed">
              {partner.heroSubtext}
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href="#partner-enquiry"
                className="tap-target inline-flex items-center gap-2 rounded-full bg-gold text-forest-deep font-bold text-sm px-6 py-3 hover:bg-gold-light transition-colors"
              >
                <span>Submit Enquiry</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href={siteConfig.contact.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="tap-target inline-flex items-center gap-2 rounded-full border border-ivory/30 text-ivory font-semibold text-sm px-6 py-3 hover:bg-ivory/10 transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-gold" />
                <span>WhatsApp Desk</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <MediaFrame
              src={partner.image}
              alt={partner.title}
              placeholderLabel={partner.imageLabel || 'Image coming soon'}
              aspect="aspect-[16/10]"
              rounded="rounded-[16px]"
              className="bg-ivory text-forest"
            />
          </div>
        </div>
      </section>

      {/* Main Content + Sticky Enquiry Form */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-7 space-y-10">
          {/* Who it is for */}
          <section className="rounded-[16px] bg-white border border-forest/10 p-6 shadow-card">
            <h2 className="font-serif font-semibold text-2xl text-forest mb-4">
              Who this is for
            </h2>
            <ul className="space-y-2.5">
              {partner.whoItIsFor.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-ink-muted">
                  <CheckCircle2 className="w-4 h-4 text-forest shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Benefits */}
          <section className="rounded-[16px] bg-white border border-forest/10 p-6 shadow-card">
            <h2 className="font-serif font-semibold text-2xl text-forest mb-4">
              Partner benefits
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {partner.benefits.map((b) => (
                <div key={b} className="rounded-[12px] bg-ivory p-4 border border-forest/10 text-xs sm:text-sm text-ink">
                  {b}
                </div>
              ))}
            </div>
          </section>

          {/* How it works */}
          <section>
            <h2 className="font-serif font-semibold text-2xl text-forest mb-4">
              How it works
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {partner.howItWorks.map((st) => (
                <div key={st.step} className="rounded-[14px] bg-white border border-forest/10 p-5 shadow-card">
                  <span className="text-xs font-bold text-gold-dark">STEP {st.step}</span>
                  <h3 className="font-serif font-semibold text-lg text-forest mt-1">
                    {st.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-ink-muted mt-1 leading-relaxed">
                    {st.desc}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Requirements & Investment Info */}
          <section className="rounded-[16px] bg-sage-soft/60 border border-forest/15 p-6 space-y-3">
            <div className="flex items-center gap-2 text-forest font-serif font-semibold text-xl">
              <Building2 className="w-5 h-5" />
              <h2>Requirements & Investment Overview (Editable)</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs sm:text-sm pt-2">
              <div className="bg-white rounded-[12px] p-4 border border-forest/10">
                <p className="text-[11px] font-bold uppercase text-ink-subtle">Indicative Investment</p>
                <p className="font-semibold text-forest mt-1">{partner.requirements.estimatedInvestment}</p>
              </div>
              <div className="bg-white rounded-[12px] p-4 border border-forest/10">
                <p className="text-[11px] font-bold uppercase text-ink-subtle">Space / Setup</p>
                <p className="font-semibold text-forest mt-1">{partner.requirements.spaceRequired}</p>
              </div>
              <div className="bg-white rounded-[12px] p-4 border border-forest/10">
                <p className="text-[11px] font-bold uppercase text-ink-subtle">Beej Support</p>
                <p className="font-semibold text-forest mt-1">{partner.requirements.supportProvided}</p>
              </div>
            </div>
          </section>

          {/* FAQ Accordion */}
          <section>
            <h2 className="font-serif font-semibold text-2xl text-forest mb-4">
              Frequently asked questions
            </h2>
            <div className="space-y-2.5">
              {partner.faqs.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={faq.q} className="rounded-[14px] bg-white border border-forest/10 overflow-hidden">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                      className="tap-target w-full flex items-center justify-between gap-3 p-4 text-left font-serif font-semibold text-base text-forest"
                    >
                      <span>{faq.q}</span>
                      <ChevronDown className={`w-4 h-4 shrink-0 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                    </button>
                    {isOpen && (
                      <div className="px-4 pb-4 text-sm text-ink-muted leading-relaxed">
                        {faq.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        </div>

        {/* Right: Partnership Enquiry Form */}
        <aside id="partner-enquiry" className="lg:col-span-5 lg:sticky lg:top-28 rounded-[16px] bg-white border border-forest/15 p-6 shadow-card">
          <p className="eyebrow text-terracotta mb-1">Partnership Enquiry</p>
          <h2 className="font-serif font-semibold text-2xl text-forest mb-4">
            Enquire for {partner.title}
          </h2>

          {status.state === 'done' ? (
            <div className="py-8 text-center space-y-3">
              <CheckCircle2 className="w-10 h-10 text-forest mx-auto" />
              <p className="font-serif text-xl text-forest">Enquiry Received</p>
              <p className="text-sm text-ink-muted">{status.msg}</p>
              <button
                type="button"
                onClick={() => setStatus({ state: 'idle', msg: '' })}
                className="text-xs font-bold text-forest underline"
              >
                Submit another enquiry
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-3.5">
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
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-ink-muted mb-1">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full rounded-xl bg-ivory border border-forest/15 px-3.5 py-2.5 text-sm focus:outline-none focus:border-forest"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-ink-muted mb-1">
                    Phone / WhatsApp *
                  </label>
                  <input
                    type="tel"
                    required
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className="w-full rounded-xl bg-ivory border border-forest/15 px-3.5 py-2.5 text-sm focus:outline-none focus:border-forest"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-ink-muted mb-1">
                    Email *
                  </label>
                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full rounded-xl bg-ivory border border-forest/15 px-3.5 py-2.5 text-sm focus:outline-none focus:border-forest"
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-ink-muted mb-1">
                    City / Country *
                  </label>
                  <input
                    type="text"
                    required
                    value={form.cityCountry}
                    onChange={(e) => setForm({ ...form, cityCountry: e.target.value })}
                    placeholder="e.g. Jaipur, India"
                    className="w-full rounded-xl bg-ivory border border-forest/15 px-3.5 py-2.5 text-sm focus:outline-none focus:border-forest"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-ink-muted mb-1">
                    Business Type
                  </label>
                  <select
                    value={form.businessType}
                    onChange={(e) => setForm({ ...form, businessType: e.target.value })}
                    className="w-full rounded-xl bg-ivory border border-forest/15 px-3.5 py-2.5 text-sm focus:outline-none focus:border-forest"
                  >
                    {partnershipsData.map((p) => (
                      <option key={p.id} value={p.title}>
                        {p.title}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-ink-muted mb-1">
                  Message / Requirements
                </label>
                <textarea
                  rows={3}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Share store size, target city, or product volumes..."
                  className="w-full rounded-xl bg-ivory border border-forest/15 px-3.5 py-2.5 text-sm focus:outline-none focus:border-forest resize-none"
                />
              </div>

              {status.state === 'error' && (
                <p className="text-xs font-semibold text-terracotta">{status.msg}</p>
              )}

              <button
                type="submit"
                disabled={status.state === 'loading'}
                className="tap-target w-full rounded-full bg-forest text-ivory font-bold text-sm py-3.5 px-6 hover:bg-forest-deep transition-colors inline-flex items-center justify-center gap-2"
              >
                <Send className="w-4 h-4" />
                <span>{status.state === 'loading' ? 'Sending…' : 'Submit Partnership Enquiry'}</span>
              </button>
            </form>
          )}
        </aside>
      </div>
    </main>
  );
}
