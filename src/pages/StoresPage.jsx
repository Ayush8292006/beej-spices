import React from 'react';
import { MapPin, ExternalLink } from 'lucide-react';
import storiesData from '../data/storiesAndReviews.json';
import { usePageSeo, buildBreadcrumbSchema } from '../utils/seo';
import { MediaFrame } from '../components/MediaFrame';

export function StoresPage() {
  usePageSeo({
    title: 'Store Locator',
    description:
      'Visit Beej Spices Flagship Store on Sector 31, NH-48 Gurugram, or find us across Manesar, Rewari, Kota, Blinkit, Amazon, and Flipkart.',
    path: '/stores',
    jsonLd: buildBreadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: 'Store Locator', path: '/stores' },
    ]),
  });

  return (
    <main className="bg-ivory texture-paper min-h-screen py-10 sm:py-14">
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="max-w-2xl">
          <p className="eyebrow text-soil mb-1.5">Where to Find Us</p>
          <h1 className="heading-xl font-serif text-forest">
            Visit Beej Spices stores & online channels
          </h1>
          <p className="mt-2 text-sm sm:text-base text-ink-muted">
            Experience the aroma in person at our NH-48 Gurugram flagship store or pick up packs in Gurugram, Manesar, Rewari, and Kota.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {storiesData.stores.map((st) => (
            <article key={st.id} className="rounded-[16px] bg-white border border-forest/10 p-6 shadow-card space-y-4">
              <MediaFrame
                src={null}
                alt={st.name}
                placeholderLabel={`${st.name} Photography — Image coming soon`}
                aspect="aspect-[16/9]"
                rounded="rounded-[12px]"
              />
              <span className="inline-block px-3 py-1 rounded-full bg-sage-soft text-[11px] font-bold uppercase tracking-wider text-forest">
                {st.badge}
              </span>
              <h2 className="font-serif font-semibold text-2xl text-forest">{st.name}</h2>
              <p className="text-sm text-ink flex items-start gap-2">
                <MapPin className="w-4 h-4 text-terracotta shrink-0 mt-0.5" />
                <span>{st.address}</span>
              </p>
              <ul className="space-y-1.5 text-xs sm:text-sm text-ink-muted list-disc pl-5">
                {st.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
              <div className="pt-2 flex flex-wrap items-center justify-between gap-3 border-t border-forest/10">
                <span className="text-xs text-ink-subtle">{st.hours}</span>
                <a
                  href={st.mapUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="tap-target inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-forest text-ivory text-xs font-bold hover:bg-forest-deep"
                >
                  <span>Open in Maps</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </article>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-[16px] bg-white border border-forest/10 p-6 shadow-card">
            <h3 className="font-serif font-semibold text-xl text-forest mb-3">
              Retail Presence Cities
            </h3>
            <div className="flex flex-wrap gap-2">
              {storiesData.retailCities.map((city) => (
                <span key={city} className="px-4 py-2 rounded-full bg-ivory border border-forest/15 text-sm font-semibold text-forest">
                  {city}
                </span>
              ))}
            </div>
          </div>

          <div className="rounded-[16px] bg-white border border-forest/10 p-6 shadow-card">
            <h3 className="font-serif font-semibold text-xl text-forest mb-3">
              Quick Commerce & Marketplaces
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {storiesData.onlineChannels.map((ch) => (
                <a
                  key={ch.name}
                  href={ch.href}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-[12px] bg-ivory border border-forest/15 p-3 hover:border-forest transition-colors"
                >
                  <p className="font-serif font-semibold text-base text-forest flex items-center justify-between">
                    {ch.name} <ExternalLink className="w-3.5 h-3.5" />
                  </p>
                  <p className="text-[11px] text-ink-muted mt-1">{ch.note}</p>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
