import React from 'react';
import { motion } from 'framer-motion';
import { Sprout, Check, MapPin, ShieldCheck, Users } from 'lucide-react';
import { siteConfig } from '../../data/siteConfig';
import { images } from '../../data/images';
import { SmartImage } from '../SmartImage';
import { RevealHeading, FadeUp } from '../RevealText';
import { SwipeCarousel } from '../SwipeCarousel';
import { SpiceCornerArt } from '../SpiceArtwork';

export function EmpoweringFarmersSection() {
  return (
    <section
      id="farmers"
      className="relative bg-cardamom text-cream py-16 sm:py-24 overflow-hidden texture-jute"
    >
      <SpiceCornerArt
        type="cardamom"
        color="#FBF3E4"
        className="w-52 h-52 absolute -top-6 -right-6"
      />
      <SpiceCornerArt
        type="coriander"
        color="#E9A21B"
        className="w-44 h-44 absolute -bottom-8 -left-4"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left: Heading + Image + Tagline Quote Card */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="eyebrow-label text-turmeric mb-2 inline-flex items-center gap-1.5">
                <Sprout className="w-3.5 h-3.5" />
                EMPOWERING FARMERS
              </p>
              <RevealHeading
                lines={[
                  <>Better farming starts</>,
                  <>when farmers <em className="italic text-turmeric font-medium">thrive first.</em></>,
                ]}
                className="heading-xl font-serif font-bold text-cream"
              />
              <p className="mt-4 text-sm sm:text-base text-cream/85 leading-relaxed">
                We work near-directly with farming families—building long-term trust through practical training, fair buyback, and timely payments.
              </p>
            </div>

            <motion.div
              initial={{ clipPath: 'inset(8% 0% 8% 0% round 24px)', opacity: 0.7 }}
              whileInView={{ clipPath: 'inset(0% 0% 0% 0% round 24px)', opacity: 1 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden rounded-3xl border border-cream/20 shadow-warm-lg"
            >
              <SmartImage
                src={images.farmerPortrait.url}
                alt={images.farmerPortrait.alt}
                aspectClass="aspect-[4/3]"
              />
            </motion.div>

            {/* Quote-Style Card: Jaisa Beej, Waisa Bhavishya */}
            <FadeUp>
              <blockquote className="rounded-3xl bg-soil/90 border border-turmeric/40 p-6 shadow-warm">
                <p className="font-devanagari text-2xl sm:text-3xl text-turmeric leading-snug">
                  “{siteConfig.brand.taglineHindi}”
                </p>
                <p className="font-serif italic text-lg sm:text-xl text-cream mt-2">
                  {siteConfig.brand.tagline}
                </p>
                <footer className="text-xs uppercase tracking-widest text-cream/65 mt-3">
                  {siteConfig.brand.taglineMeaning} — Our founding belief
                </footer>
              </blockquote>
            </FadeUp>
          </div>

          {/* Right: 5 Farmer Support Points */}
          <div className="lg:col-span-7">
            {/* Mobile: Swipe Carousel */}
            <div className="md:hidden">
              <SwipeCarousel
                itemCount={siteConfig.farmerPoints.length}
                dotColor="light"
                ariaLabel="How Beej Spices supports farmers"
              >
                {siteConfig.farmerPoints.map((pt, idx) => (
                  <div key={pt.id} className="snap-card">
                    <div className="h-full rounded-3xl bg-cream/10 backdrop-blur-xs border border-cream/20 p-6 flex flex-col justify-between">
                      <div>
                        <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-turmeric text-soil font-bold text-sm mb-4">
                          0{idx + 1}
                        </span>
                        <h3 className="font-serif font-bold text-xl text-cream">
                          {pt.title}
                        </h3>
                        <p className="mt-2.5 text-sm text-cream/80 leading-relaxed">
                          {pt.description}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </SwipeCarousel>
            </div>

            {/* Tablet & Desktop: Clean Stacked Feature Cards */}
            <div className="hidden md:grid md:grid-cols-1 gap-4">
              {siteConfig.farmerPoints.map((pt, idx) => (
                <FadeUp key={pt.id} delay={idx * 0.07}>
                  <div className="rounded-2xl bg-cream/10 hover:bg-cream/15 border border-cream/15 p-5 sm:p-6 transition-colors flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-turmeric text-soil flex items-center justify-center shrink-0 mt-0.5 font-bold">
                      <Check className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-serif font-bold text-xl text-cream">
                        {pt.title}
                      </h3>
                      <p className="mt-1.5 text-sm sm:text-base text-cream/80 leading-relaxed">
                        {pt.description}
                      </p>
                    </div>
                  </div>
                </FadeUp>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

const KOTA_ICONS = [Users, Sprout, ShieldCheck];
const KOTA_GALLERY = [
  { key: 'kotaGallery1', caption: 'Careful sorting of whole harvest lots' },
  { key: 'kotaGallery2', caption: 'Natural colour & aroma preserved through minimal processing' },
  { key: 'kotaGallery3', caption: 'Hands-on attention to freshness and quality' },
];

export function KotaFacilitySection() {
  const { kotaFacility } = siteConfig;

  return (
    <section
      id="kota-facility"
      className="relative bg-soil text-cream py-16 sm:py-24 overflow-hidden texture-jute border-t border-cream/10"
    >
      <SpiceCornerArt
        type="turmeric"
        color="#E9A21B"
        className="w-48 h-48 absolute -bottom-6 -right-6"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end mb-10 sm:mb-14">
          <div className="lg:col-span-7">
            <p className="eyebrow-label text-turmeric mb-2 inline-flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5" />
              {kotaFacility.eyebrow}
            </p>
            <RevealHeading
              lines={[
                <>Rooted in <em className="italic text-turmeric font-medium">Arandkhera Village,</em></>,
                <>Kota, Rajasthan.</>,
              ]}
              className="heading-xl font-serif font-bold text-cream"
            />
          </div>
          <FadeUp delay={0.12} className="lg:col-span-5">
            <p className="text-sm sm:text-base text-cream/80 leading-relaxed">
              {kotaFacility.subtitle}
            </p>
          </FadeUp>
        </div>

        {/* Highlights Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-10 sm:mb-12">
          {kotaFacility.highlights.map((hl, idx) => {
            const Icon = KOTA_ICONS[idx] || ShieldCheck;
            return (
              <FadeUp key={hl.title} delay={idx * 0.08}>
                <div className="h-full rounded-2xl bg-soil-light/80 border border-cream/10 p-6">
                  <div className="w-10 h-10 rounded-full bg-turmeric/15 text-turmeric flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-serif font-bold text-xl text-cream">
                    {hl.title}
                  </h3>
                  <p className="mt-2 text-sm text-cream/75 leading-relaxed">
                    {hl.description}
                  </p>
                </div>
              </FadeUp>
            );
          })}
        </div>

        {/* Gallery: Mobile Swipe Carousel */}
        <div className="md:hidden">
          <SwipeCarousel
            itemCount={KOTA_GALLERY.length}
            dotColor="light"
            ariaLabel="Arandkhera Kota facility gallery"
          >
            {KOTA_GALLERY.map((item) => {
              const img = images[item.key];
              return (
                <figure key={item.key} className="snap-card">
                  <div className="rounded-3xl overflow-hidden border border-cream/15">
                    <SmartImage src={img.url} alt={img.alt} aspectClass="aspect-[4/3]" />
                  </div>
                  <figcaption className="mt-2.5 text-xs text-cream/70">
                    {item.caption}
                  </figcaption>
                </figure>
              );
            })}
          </SwipeCarousel>
        </div>

        {/* Gallery: Tablet & Desktop 3-Col */}
        <div className="hidden md:grid md:grid-cols-3 gap-6">
          {KOTA_GALLERY.map((item, idx) => {
            const img = images[item.key];
            return (
              <FadeUp key={item.key} delay={idx * 0.1}>
                <figure className="group">
                  <div className="rounded-3xl overflow-hidden border border-cream/15">
                    <SmartImage
                      src={img.url}
                      alt={img.alt}
                      aspectClass="aspect-[4/3]"
                      imgClassName="group-hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                  <figcaption className="mt-3 text-xs sm:text-sm text-cream/75">
                    {item.caption}
                  </figcaption>
                </figure>
              </FadeUp>
            );
          })}
        </div>
      </div>
    </section>
  );
}
