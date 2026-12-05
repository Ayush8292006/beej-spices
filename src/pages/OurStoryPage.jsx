import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ShieldCheck } from 'lucide-react';
import storiesData from '../data/storiesAndReviews.json';
import { siteConfig } from '../config/site.config';
import { usePageSeo, buildBreadcrumbSchema } from '../utils/seo';
import { MediaFrame } from '../components/MediaFrame';

export function OurStoryPage() {
  usePageSeo({
    title: 'Our Story',
    description:
      'Jaisa Beej, Waisa Bhavishya. Learn how Beej Spices partners with Indian farmers and processes spices gently at Arandkhera Village, Kota.',
    path: '/our-story',
    jsonLd: buildBreadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: 'Our Story', path: '/our-story' },
    ]),
  });

  return (
    <main className="bg-ivory texture-paper min-h-screen">
      <section className="relative bg-forest text-ivory overflow-hidden">
        <video
          src="/videos/beej-story.mp4"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-forest-deep/90 via-forest-deep/75 to-forest-deep/50"
        />
        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 space-y-4">
          <p className="eyebrow text-gold">Our Story</p>
          <h1 className="heading-hero font-serif text-ivory">
            {siteConfig.brand.tagline}
          </h1>
          <p className="text-base sm:text-lg text-ivory/90 max-w-2xl leading-relaxed">
            As the seed, so the future. We connect Indian farming families directly to modern kitchens—protecting natural aroma, farmer dignity, and soil health.
          </p>
        </div>
      </section>

      <section className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5">
            <MediaFrame
              src={storiesData.founderStory.image}
              alt="Founder and farmer story"
              placeholderLabel={storiesData.founderStory.founderNote}
              aspect="aspect-[3/4]"
              rounded="rounded-[16px]"
            />
          </div>
          <div className="lg:col-span-7 space-y-4">
            <p className="eyebrow text-soil">{storiesData.founderStory.eyebrow}</p>
            <h2 className="heading-xl font-serif text-forest">
              {storiesData.founderStory.headline}
            </h2>
            <p className="text-base text-ink-muted leading-relaxed">
              {storiesData.founderStory.body}
            </p>
            <p className="text-base text-ink-muted leading-relaxed">
              At our own processing plant in Arandkhera Village, Kota (Rajasthan), spices are cleaned, graded, and minimally milled in small batches—creating local rural employment while keeping volatile oils intact.
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <Link
                to="/traceability"
                className="tap-target inline-flex items-center gap-2 rounded-full bg-forest text-ivory font-bold text-sm px-6 py-3"
              >
                Explore Traceability <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/shop"
                className="tap-target inline-flex items-center gap-2 rounded-full border border-forest text-forest font-bold text-sm px-6 py-3"
              >
                Shop Spices
              </Link>
            </div>
          </div>
        </div>

        {/* Commitment Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {storiesData.commitments.map((c) => (
            <div key={c.id} className="rounded-[14px] bg-white border border-forest/10 p-5 shadow-card">
              <div className="flex items-center gap-2 font-serif font-semibold text-lg text-forest mb-2">
                <ShieldCheck className="w-5 h-5 text-sage" />
                <span>{c.title}</span>
              </div>
              <p className="text-sm text-ink-muted leading-relaxed">{c.line}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
