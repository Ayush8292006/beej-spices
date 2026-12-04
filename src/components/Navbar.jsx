import React, { useState, useEffect, useRef, useMemo } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  Search,
  User,
  ShoppingBag,
  Menu,
  X,
  ChevronDown,
  ArrowRight,
  Globe,
} from 'lucide-react';
import { siteConfig } from '../config/site.config';
import { BrandLogo } from './BrandLogo';
import { useCart } from '../context/CartContext';
import partnershipsData from '../data/partnerships.json';
import productsData from '../data/products.json';
import { getPublishedProducts, getDefaultVariant, formatINR } from '../utils/ecommerce';

export function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const { totalCount, setIsCartOpen, lang, setLang } = useCart();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [partnerMenuOpen, setPartnerMenuOpen] = useState(false);
  const [mobilePartnerOpen, setMobilePartnerOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const dropdownRef = useRef(null);
  const searchInputRef = useRef(null);

  const publishedProducts = useMemo(() => getPublishedProducts(productsData), []);

  const searchSuggestions = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return publishedProducts.slice(0, 4);
    return publishedProducts
      .filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.origin.toLowerCase().includes(q)
      )
      .slice(0, 6);
  }, [searchQuery, publishedProducts]);

  useEffect(() => {
    setMobileOpen(false);
    setPartnerMenuOpen(false);
    setSearchOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'Escape') {
        setPartnerMenuOpen(false);
        setSearchOpen(false);
        setMobileOpen(false);
      }
    };
    const handleOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setPartnerMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKey);
    document.addEventListener('mousedown', handleOutside);
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.removeEventListener('mousedown', handleOutside);
    };
  }, []);

  useEffect(() => {
    if (searchOpen) {
      setTimeout(() => searchInputRef.current?.focus(), 50);
    }
  }, [searchOpen]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const q = searchQuery.trim();
    setSearchOpen(false);
    navigate(q ? `/shop?q=${encodeURIComponent(q)}` : '/shop');
  };

  return (
    <header className="sticky top-0 z-50 bg-ivory/95 backdrop-blur-md border-b border-forest/12">
      {/* Top Announcement Bar */}
      <div className="bg-forest text-ivory text-center px-4 py-2 text-[11px] sm:text-xs font-medium tracking-[0.12em] uppercase">
        {lang === 'hi'
          ? 'भारतीय खेतों से दुनिया भर की रसोइयों तक'
          : siteConfig.announcement}
      </div>

      {/* Main Slim Navigation Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-[70px] flex items-center justify-between gap-3">
        {/* Left: Official Brand Logo */}
        <Link
          to="/"
          aria-label="Beej Spices Home"
          className="shrink-0 rounded-lg focus-visible:outline-gold"
        >
          <BrandLogo size="md" />
        </Link>

        {/* Center: Desktop Nav Links */}
        <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-5 xl:gap-6">
          {siteConfig.navLinks.map((link) => {
            if (link.hasDropdown) {
              const isPartnerActive = location.pathname.startsWith('/partner');
              return (
                <div
                  key={link.label}
                  ref={dropdownRef}
                  className="relative"
                  onMouseEnter={() => setPartnerMenuOpen(true)}
                  onMouseLeave={() => setPartnerMenuOpen(false)}
                >
                  <button
                    type="button"
                    aria-expanded={partnerMenuOpen}
                    aria-haspopup="true"
                    onClick={() => setPartnerMenuOpen((v) => !v)}
                    className={`tap-target inline-flex items-center gap-1 text-sm font-medium transition-colors py-2 ${
                      isPartnerActive
                        ? 'text-forest font-semibold'
                        : 'text-ink-muted hover:text-forest'
                    }`}
                  >
                    <span>{link.label}</span>
                    <ChevronDown
                      className={`w-4 h-4 transition-transform duration-150 ${
                        partnerMenuOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  {/* Desktop Mega-Menu */}
                  {partnerMenuOpen && (
                    <div className="absolute left-1/2 -translate-x-1/2 top-full pt-2 w-[620px] z-50">
                      <div className="rounded-[16px] bg-ivory border border-forest/15 shadow-card-hover p-5">
                        <div className="flex items-center justify-between pb-3 mb-3 border-b border-forest/10">
                          <div>
                            <p className="eyebrow text-gold-dark">Grow With Beej</p>
                            <p className="text-sm font-serif font-semibold text-forest">
                              7 Partnership & Manufacturing Models
                            </p>
                          </div>
                          <Link
                            to="/partner/retail-partnership"
                            className="text-xs font-bold text-forest hover:text-terracotta inline-flex items-center gap-1"
                          >
                            Compare models <ArrowRight className="w-3.5 h-3.5" />
                          </Link>
                        </div>
                        <div className="grid grid-cols-2 gap-2">
                          {partnershipsData.map((p) => (
                            <Link
                              key={p.id}
                              to={`/partner/${p.slug}`}
                              className="group rounded-[12px] p-3 hover:bg-ivory-warm transition-colors border border-transparent hover:border-forest/10"
                            >
                              <div className="flex items-center justify-between">
                                <span className="text-xs font-bold text-gold-dark">
                                  {p.number}
                                </span>
                                <ArrowRight className="w-3.5 h-3.5 text-forest/40 group-hover:text-forest transition-colors" />
                              </div>
                              <p className="font-serif font-semibold text-sm text-forest mt-0.5">
                                {p.title}
                              </p>
                              <p className="text-xs text-ink-muted line-clamp-1 mt-0.5">
                                {p.shortDesc}
                              </p>
                            </Link>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            }

            const active =
              link.to === '/'
                ? location.pathname === '/'
                : location.pathname.startsWith(link.to);

            return (
              <Link
                key={link.label}
                to={link.to}
                className={`text-sm font-medium transition-colors py-2 border-b-2 ${
                  active
                    ? 'text-forest font-semibold border-forest'
                    : 'text-ink-muted hover:text-forest border-transparent'
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Right: Language Toggle, Search, Account, Bag, Mobile Menu */}
        <div className="flex items-center gap-1 sm:gap-2">
          {/* Language Toggle Placeholder (EN / हिंदी) */}
          <button
            type="button"
            onClick={() => setLang((l) => (l === 'en' ? 'hi' : 'en'))}
            aria-label={`Switch language, current ${lang === 'en' ? 'English' : 'Hindi'}`}
            title="Language preference (EN / हिंदी)"
            className="hidden sm:inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full border border-forest/15 text-xs font-semibold text-forest hover:bg-ivory-warm transition-colors min-h-[36px]"
          >
            <Globe className="w-3.5 h-3.5 text-gold-dark" aria-hidden="true" />
            <span>{lang === 'en' ? 'EN' : 'हिंदी'}</span>
          </button>

          {/* Search */}
          <button
            type="button"
            onClick={() => setSearchOpen((v) => !v)}
            aria-label="Search spices and products"
            aria-expanded={searchOpen}
            className="tap-target inline-flex items-center justify-center w-11 h-11 rounded-full text-forest hover:bg-ivory-warm transition-colors"
          >
            <Search className="w-5 h-5" aria-hidden="true" />
          </button>

          {/* Account / Orders */}
          <Link
            to="/checkout"
            aria-label="Checkout and account"
            title="Checkout & Orders"
            className="hidden sm:inline-flex tap-target items-center justify-center w-11 h-11 rounded-full text-forest hover:bg-ivory-warm transition-colors"
          >
            <User className="w-5 h-5" aria-hidden="true" />
          </Link>

          {/* Bag Button */}
          <button
            type="button"
            onClick={() => setIsCartOpen(true)}
            aria-label={`Open shopping bag with ${totalCount} items`}
            className="relative tap-target inline-flex items-center justify-center gap-1.5 px-3 h-11 rounded-full bg-forest text-ivory hover:bg-forest-deep transition-colors text-xs font-bold"
          >
            <ShoppingBag className="w-4 h-4" aria-hidden="true" />
            <span className="hidden sm:inline">Bag</span>
            <span className="inline-flex items-center justify-center min-w-[20px] h-5 px-1 rounded-full bg-gold text-forest-deep text-[11px] font-bold">
              {totalCount}
            </span>
          </button>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            className="lg:hidden tap-target inline-flex items-center justify-center w-11 h-11 rounded-full border border-forest/15 text-forest hover:bg-ivory-warm transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Expandable Search Bar with Instant Suggestions */}
      {searchOpen && (
        <div className="border-t border-forest/10 bg-ivory px-4 py-4 shadow-card">
          <div className="max-w-3xl mx-auto">
            <form onSubmit={handleSearchSubmit} className="flex gap-2">
              <div className="relative flex-1">
                <Search
                  className="w-4 h-4 text-ink-subtle absolute left-3.5 top-1/2 -translate-y-1/2"
                  aria-hidden="true"
                />
                <input
                  ref={searchInputRef}
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search turmeric, cumin, coriander, chia seeds, honey…"
                  className="w-full rounded-full bg-white border border-forest/20 pl-10 pr-4 py-2.5 text-sm text-ink focus:outline-none focus:border-forest"
                />
              </div>
              <button
                type="submit"
                className="tap-target px-5 rounded-full bg-forest text-ivory text-sm font-bold hover:bg-forest-deep transition-colors"
              >
                Search
              </button>
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                aria-label="Close search"
                className="tap-target w-11 h-11 rounded-full border border-forest/15 flex items-center justify-center text-ink-muted hover:text-forest"
              >
                <X className="w-4 h-4" />
              </button>
            </form>

            {searchSuggestions.length > 0 && (
              <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2">
                {searchSuggestions.map((item) => {
                  const def = getDefaultVariant(item);
                  return (
                    <Link
                      key={item.id}
                      to={`/product/${item.slug}`}
                      onClick={() => setSearchOpen(false)}
                      className="flex items-center gap-3 p-2 rounded-[12px] bg-white border border-forest/10 hover:border-forest/30 transition-colors"
                    >
                      {item.image ? (
                        <img
                          src={item.image}
                          alt={item.name}
                          width={44}
                          height={44}
                          className="w-11 h-11 rounded-lg object-cover shrink-0 bg-ivory"
                        />
                      ) : (
                        <div className="w-11 h-11 rounded-lg bg-ivory-warm shrink-0" />
                      )}
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-semibold text-forest truncate">
                          {item.name}
                        </p>
                        <p className="text-xs text-ink-muted">
                          {item.category} · {formatINR(def.price)}
                        </p>
                      </div>
                    </Link>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-forest/10 bg-ivory max-h-[calc(100vh-108px)] overflow-y-auto px-4 py-5 space-y-2">
          <div className="flex items-center justify-between pb-3 mb-2 border-b border-forest/10">
            <span className="text-xs font-bold uppercase tracking-wider text-ink-muted">
              Navigation
            </span>
            <button
              type="button"
              onClick={() => setLang((l) => (l === 'en' ? 'hi' : 'en'))}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-forest/15 text-xs font-semibold text-forest"
            >
              <Globe className="w-3.5 h-3.5 text-gold-dark" />
              {lang === 'en' ? 'EN / हिंदी' : 'हिंदी / EN'}
            </button>
          </div>

          <nav aria-label="Mobile navigation" className="space-y-1">
            {siteConfig.navLinks.map((link) => {
              if (link.hasDropdown) {
                return (
                  <div key={link.label} className="border-b border-forest/10 pb-2">
                    <button
                      type="button"
                      aria-expanded={mobilePartnerOpen}
                      onClick={() => setMobilePartnerOpen((v) => !v)}
                      className="tap-target w-full flex items-center justify-between py-2.5 text-base font-serif font-semibold text-forest"
                    >
                      <span>{link.label}</span>
                      <ChevronDown
                        className={`w-5 h-5 transition-transform ${
                          mobilePartnerOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {mobilePartnerOpen && (
                      <div className="pl-3 space-y-1 pt-1">
                        {partnershipsData.map((p) => (
                          <Link
                            key={p.id}
                            to={`/partner/${p.slug}`}
                            className="tap-target flex items-center justify-between py-2 px-3 rounded-lg text-sm text-ink hover:bg-ivory-warm"
                          >
                            <span>
                              {p.number}. {p.title}
                            </span>
                            <ArrowRight className="w-4 h-4 text-forest/50" />
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <Link
                  key={link.label}
                  to={link.to}
                  className="tap-target flex items-center justify-between py-2.5 border-b border-forest/10 text-base font-serif font-semibold text-forest"
                >
                  <span>{link.label}</span>
                  <ArrowRight className="w-4 h-4 text-forest/40" />
                </Link>
              );
            })}
          </nav>

          <div className="pt-3 grid grid-cols-2 gap-2.5">
            <Link
              to="/shop"
              className="tap-target inline-flex items-center justify-center rounded-full bg-forest text-ivory text-sm font-bold py-2.5 px-4"
            >
              Shop Spices
            </Link>
            <Link
              to="/stores"
              className="tap-target inline-flex items-center justify-center rounded-full border border-forest text-forest text-sm font-bold py-2.5 px-4"
            >
              Store Locator
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
