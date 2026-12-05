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
      <section className="bg-forest text-ivory py-14 sm:py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <p className="eyebrow text-gold">Our Story</p>
          <h1 className="heading-hero font-serif text-ivory">
            {siteConfig.brand.tagline}
          </h1>
          <p className="text-base sm:text-lg text-ivory/85 max-w-2xl leading-relaxed">
            As the seed, so the future. We connect Indian farming families directly to modern kitchens—protecting natural aroma, farmer dignity, and soil health.
          </p>
        </div>
      </section>

      {/* Clear Full-Width Story Video (No Text Overlay) */}
      <section className="bg-ivory pt-10 sm:pt-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="aspect-video w-full rounded-[16px] overflow-hidden border border-forest/15 shadow-card bg-forest-deep">
            <iframe
              src="https://www.youtube-nocookie.com/embed/v6n4C3n5m_s?rel=0&modestbranding=1"
              title="Indian Spices Harvest & Farm-to-Kitchen Journey"
              loading="lazy"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="w-full h-full border-0"
            />
          </div>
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
