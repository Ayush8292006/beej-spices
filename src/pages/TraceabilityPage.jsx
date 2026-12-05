import React, { useState } from 'react';
import { Search, CheckCircle2 } from 'lucide-react';
import traceabilityData from '../data/traceability.json';
import { usePageSeo, buildBreadcrumbSchema } from '../utils/seo';
import { BotanicalIcon } from '../components/BotanicalIcons';
import { MediaFrame } from '../components/MediaFrame';

export function TraceabilityPage() {
  usePageSeo({
    title: 'Farm-to-Kitchen Traceability',
    description:
      'Explore Beej Spices 5-step traceable journey from farmer training and IPM cultivation to Arandkhera, Kota processing and batch lookup.',
    path: '/traceability',
    jsonLd: buildBreadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: 'Traceability', path: '/traceability' },
    ]),
  });

  const [code, setCode] = useState('BJ-KOTA-2604');
  const [result, setResult] = useState(traceabilityData.demoBatches[0]);
  const [notFound, setNotFound] = useState(false);

  const handleLookup = (e) => {
    e.preventDefault();
    const match = traceabilityData.demoBatches.find(
      (b) => b.batchCode === code.trim().toUpperCase()
    );
    if (match) {
      setResult(match);
      setNotFound(false);
    } else {
      setResult(null);
      setNotFound(true);
    }
  };

  return (
    <main className="bg-ivory texture-paper min-h-screen">
      <section className="relative bg-forest text-ivory overflow-hidden">
        {/* Full-width background product image */}
        <picture className="absolute inset-0 w-full h-full">
          <source srcSet="/optimized/1-39-51-pm.webp" type="image/webp" />
          <img
            src="/WhatsApp Image 2026-12-04 at 1.39.51 PM.jpeg"
            alt="Beej Traceable Spices on natural jute cloth"
            width={1254}
            height={1254}
            loading="eager"
            fetchPriority="high"
            className="w-full h-full object-cover object-center"
          />
        </picture>
        {/* Dark forest gradient overlay for WCAG AA text contrast */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-forest-deep/90 via-forest-deep/75 to-forest-deep/50"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <div className="max-w-2xl space-y-3">
            <p className="eyebrow text-gold">Know Your Food</p>
            <h1 className="heading-hero font-serif text-ivory">
              From farm to kitchen, clearly traced.
            </h1>
            <p className="text-sm sm:text-base text-ivory/90 leading-relaxed">
              Every eligible Beej pack carries a batch code linking harvest region, grower group, and Kota plant quality checks.
            </p>
          </div>
        </div>
      </section>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          {traceabilityData.steps.map((st) => (
            <div key={st.step} className="rounded-[14px] bg-white border border-forest/10 p-5 shadow-card">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-bold text-gold-dark">STEP {st.step}</span>
                <BotanicalIcon name={st.icon} className="w-5 h-5 text-forest" />
              </div>
              <h2 className="font-serif font-semibold text-lg text-forest">{st.title}</h2>
              <p className="text-xs font-semibold text-sage mt-0.5">{st.subtitle}</p>
              <p className="text-xs text-ink-muted mt-2 leading-relaxed">{st.description}</p>
            </div>
          ))}
        </div>

        <section className="rounded-[16px] bg-white border border-forest/15 p-6 sm:p-8 shadow-card max-w-4xl mx-auto space-y-5">
          <div>
            <p className="eyebrow text-terracotta">Batch Lookup (Demo)</p>
            <h2 className="font-serif font-semibold text-2xl text-forest mt-1">
              Trace your pack
            </h2>
          </div>

          <form onSubmit={handleLookup} className="flex flex-col sm:flex-row gap-2.5">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-ink-subtle absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={code}
                onChange={(e) => setCode(e.target.value)}
                placeholder="Enter batch code e.g. BJ-KOTA-2604"
                className="w-full rounded-full bg-ivory border border-forest/20 pl-10 pr-4 py-2.5 text-sm uppercase focus:outline-none focus:border-forest"
              />
            </div>
            <button type="submit" className="tap-target px-6 py-2.5 rounded-full bg-forest text-ivory font-bold text-sm">
              Verify Batch
            </button>
          </form>

          <div className="flex flex-wrap gap-2">
            {traceabilityData.demoBatches.map((b) => (
              <button
                key={b.batchCode}
                type="button"
                onClick={() => {
                  setCode(b.batchCode);
                  setResult(b);
                  setNotFound(false);
                }}
                className="px-3 py-1 rounded-full bg-ivory-warm text-xs font-semibold text-forest hover:bg-gold/25"
              >
                {b.batchCode}
              </button>
            ))}
          </div>

          {result && (
            <div className="rounded-[14px] bg-ivory border border-forest/15 p-5 space-y-2 text-sm">
              <p className="inline-flex items-center gap-1.5 font-bold text-forest">
                <CheckCircle2 className="w-4 h-4" />
                {result.batchCode} — {result.product}
              </p>
              <p className="text-ink-muted"><strong className="text-ink">Region:</strong> {result.region}</p>
              <p className="text-ink-muted"><strong className="text-ink">Harvest:</strong> {result.harvestWindow}</p>
              <p className="text-ink-muted"><strong className="text-ink">Farmer Collective:</strong> {result.farmerGroup}</p>
              <p className="text-ink-muted"><strong className="text-ink">Processed At:</strong> {result.processedAt}</p>
              <p className="text-ink-muted"><strong className="text-ink">Quality Checks:</strong> {result.qualityNotes}</p>
            </div>
          )}
          {notFound && (
            <p className="text-sm text-terracotta">
              Batch code not found in demo registry. Select a sample code above.
            </p>
          )}
        </section>
      </div>
    </main>
  );
}
