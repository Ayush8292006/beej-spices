import React from 'react';
import { Link } from 'react-router-dom';
import {
  MapPin,
  Navigation,
  ExternalLink,
  Store,
  Building2,
  ChefHat,
  Package,
  Truck,
  ArrowRight,
  Plane,
  Car,
} from 'lucide-react';
import { siteConfig } from '../../data/siteConfig';
import { RevealHeading, FadeUp } from '../RevealText';
import { SwipeCarousel } from '../SwipeCarousel';
import { SpiceCornerArt } from '../SpiceArtwork';
import { useCart } from '../../context/CartContext';

function ChannelTile({ channel }) {
  const isFlagship = channel.id === 'flagship';

  return (
    <article
      className={`h-full rounded-3xl p-6 flex flex-col justify-between border transition-all ${
        isFlagship
          ? 'bg-chilli text-cream border-chilli shadow-warm-lg'
          : 'bg-sand/70 text-soil border-soil/12 hover:border-chilli/40 shadow-warm'
      }`}
    >
      <div>
        <span
          className={`inline-block px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest mb-4 ${
            isFlagship
              ? 'bg-turmeric text-soil'
              : 'bg-soil/10 text-soil'
          }`}
        >
          {channel.badge}
        </span>
        <h3 className="font-serif font-bold text-xl sm:text-2xl">
          {channel.name}
        </h3>
        <p
          className={`text-xs font-semibold mt-1 ${
            isFlagship ? 'text-turmeric' : 'text-chilli'
          }`}
        >
          {channel.subtitle}
        </p>
        <p
          className={`mt-3 text-sm leading-relaxed ${
            isFlagship ? 'text-cream/85' : 'text-soil/75'
          }`}
        >
          {channel.description}
        </p>
      </div>

      <div className="mt-6 pt-3 border-t border-current/10">
        {channel.external ? (
          <a
            href={channel.href}
            target="_blank"
            rel="noreferrer"
            className={`tap-target inline-flex items-center gap-1.5 text-sm font-bold ${
              isFlagship
                ? 'text-turmeric hover:text-cream'
                : 'text-soil hover:text-chilli'
            } transition-colors`}
          >
            {channel.cta}
            <ExternalLink className="w-4 h-4" />
          </a>
        ) : (
          <Link
            to={channel.href}
            className="tap-target inline-flex items-center gap-1.5 text-sm font-bold text-soil hover:text-chilli transition-colors"
          >
            {channel.cta}
            <ArrowRight className="w-4 h-4" />
          </Link>
        )}
      </div>
    </article>
  );
}

export function WhereToBuySection() {
  const { flagship, channels, retailCities } = siteConfig.whereToBuy;

  return (
    <section
      id="where-to-buy"
      className="relative bg-cream text-soil py-16 sm:py-24 overflow-hidden texture-jute"
    >
      <SpiceCornerArt
        type="chilli"
        color="#2A1A12"
        className="w-44 h-44 absolute -top-4 -right-6"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 sm:mb-12">
          <div>
            <p className="eyebrow-label text-chilli mb-2">WHERE TO BUY</p>
            <RevealHeading
              lines={[
                <>Online in minutes, or <em className="italic text-chilli font-medium">stop by our store.</em></>,
              ]}
              className="heading-xl font-serif font-bold text-soil"
            />
          </div>
          <div className="flex flex-wrap gap-2">
            {retailCities.map((city) => (
              <span
                key={city}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-sand border border-soil/10 text-xs font-semibold text-soil"
              >
                <Store className="w-3.5 h-3.5 text-chilli" />
                {city}
              </span>
            ))}
          </div>
        </div>

        {/* Channels: Mobile Swipe Carousel */}
        <div className="md:hidden mb-10">
          <SwipeCarousel
            itemCount={channels.length}
            ariaLabel="Where to buy Beej Spices"
          >
            {channels.map((ch) => (
              <div key={ch.id} className="snap-card">
                <ChannelTile channel={ch} />
              </div>
            ))}
          </SwipeCarousel>
        </div>

        {/* Channels: Tablet & Desktop Grid */}
        <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-5 gap-4 mb-12">
          {channels.map((ch, idx) => (
            <FadeUp key={ch.id} delay={idx * 0.06}>
              <ChannelTile channel={ch} />
            </FadeUp>
          ))}
        </div>

        {/* Interactive Flagship Store Location Card + Map */}
        <FadeUp>
          <div className="rounded-3xl bg-soil text-cream overflow-hidden border border-soil shadow-warm-lg grid grid-cols-1 lg:grid-cols-12">
            <div className="lg:col-span-5 p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-6">
              <div className="space-y-4">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-turmeric text-soil text-[11px] font-bold uppercase tracking-widest">
                  <MapPin className="w-3.5 h-3.5" />
                  FLAGSHIP STORE
                </span>
                <h3 className="font-serif font-bold text-2xl sm:text-3xl text-cream">
                  {flagship.name}
                </h3>
                <p className="text-sm sm:text-base text-cream/85 leading-relaxed">
                  {flagship.address}
                </p>
                <ul className="space-y-2.5 pt-1 text-sm text-cream/85">
                  <li className="flex items-start gap-2.5">
                    <Navigation className="w-4 h-4 text-turmeric shrink-0 mt-0.5" />
                    <span>{flagship.highlights[0]}</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Car className="w-4 h-4 text-turmeric shrink-0 mt-0.5" />
                    <span>{flagship.highlights[1]}</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Plane className="w-4 h-4 text-turmeric shrink-0 mt-0.5" />
                    <span>{flagship.highlights[2]}</span>
                  </li>
                </ul>
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href={flagship.directionsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="tap-target inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-turmeric text-soil font-bold text-sm hover:bg-turmeric-light transition-colors"
                >
                  <Navigation className="w-4 h-4" />
                  Get Directions
                </a>
                <Link
                  to="/stores"
                  className="tap-target inline-flex items-center justify-center px-5 py-3 rounded-full border border-cream/25 text-cream font-semibold text-sm hover:border-turmeric hover:text-turmeric transition-colors"
                >
                  All Store Locations
                </Link>
              </div>
            </div>

            {/* Embedded Google Map Placeholder */}
            <div className="lg:col-span-7 min-h-[260px] sm:min-h-[320px] bg-soil-light relative">
              <iframe
                title="Beej Spices Flagship Store — Sector 31, NH-48, Gurugram"
                src={flagship.mapEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full min-h-[260px] sm:min-h-[320px] border-0 opacity-90"
              />
            </div>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}

const BIZ_ICONS = {
  horeca: ChefHat,
  'cloud-kitchens': Building2,
  'bulk-buyers': Package,
  distributors: Truck,
};

export function ForBusinessSection() {
  const { openQuoteModal } = useCart();

  return (
    <section
      id="for-business"
      className="relative bg-sand text-soil py-16 sm:py-24 overflow-hidden texture-jute border-y border-soil/10"
    >
      <SpiceCornerArt
        type="coriander"
        color="#2A1A12"
        className="w-44 h-44 absolute -bottom-6 -left-6"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div className="max-w-2xl">
            <p className="eyebrow-label text-chilli mb-2">FOR BUSINESS • B2B SUPPLY</p>
            <RevealHeading
              lines={[
                <>Built for kitchens that cook at <em className="italic text-chilli font-medium">scale without compromise.</em></>,
              ]}
              className="heading-xl font-serif font-bold text-soil"
            />
          </div>
          <button
            type="button"
            onClick={() => openQuoteModal('HoReCa')}
            className="tap-target self-start md:self-end inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-turmeric text-soil font-bold text-sm sm:text-base hover:bg-turmeric-light active:scale-95 transition-all shadow-warm"
          >
            Request a Quote <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Mobile: Swipe Carousel */}
        <div className="md:hidden">
          <SwipeCarousel
            itemCount={siteConfig.businessCategories.length}
            ariaLabel="Beej Spices business categories"
          >
            {siteConfig.businessCategories.map((cat) => {
              const Icon = BIZ_ICONS[cat.id] || Package;
              return (
                <div key={cat.id} className="snap-card">
                  <div className="h-full rounded-3xl bg-cream border border-soil/12 p-6 flex flex-col justify-between shadow-warm">
                    <div>
                      <div className="w-11 h-11 rounded-2xl bg-chilli/10 text-chilli flex items-center justify-center mb-4">
                        <Icon className="w-5 h-5" />
                      </div>
                      <h3 className="font-serif font-bold text-xl text-soil">
                        {cat.title}
                      </h3>
                      <p className="text-xs font-semibold text-cardamom mt-0.5">
                        {cat.subtitle}
                      </p>
                      <p className="mt-3 text-sm text-soil/75 leading-relaxed">
                        {cat.description}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => openQuoteModal(cat.title)}
                      className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-chilli hover:text-soil transition-colors"
                    >
                      Enquire for {cat.title} <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </SwipeCarousel>
        </div>

        {/* Tablet & Desktop: 2 to 4 Column Grid */}
        <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-4 gap-5">
          {siteConfig.businessCategories.map((cat, idx) => {
            const Icon = BIZ_ICONS[cat.id] || Package;
            return (
              <FadeUp key={cat.id} delay={idx * 0.08}>
                <div className="h-full rounded-3xl bg-cream border border-soil/12 p-6 flex flex-col justify-between shadow-warm hover:-translate-y-1 transition-transform">
                  <div>
                    <div className="w-11 h-11 rounded-2xl bg-chilli/10 text-chilli flex items-center justify-center mb-4">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="font-serif font-bold text-xl text-soil">
                      {cat.title}
                    </h3>
                    <p className="text-xs font-semibold text-cardamom mt-0.5">
                      {cat.subtitle}
                    </p>
                    <p className="mt-3 text-sm text-soil/75 leading-relaxed">
                      {cat.description}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => openQuoteModal(cat.title)}
                    className="mt-6 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-chilli hover:text-soil transition-colors"
                  >
                    Request a Quote <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </FadeUp>
            );
          })}
        </div>
      </div>
    </section>
  );
}
