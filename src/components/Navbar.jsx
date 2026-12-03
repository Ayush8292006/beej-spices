import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ShoppingBag, ArrowUpRight, MapPin } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { BrandWordmark } from './BrandMark';
import { useCart } from '../context/CartContext';

export function Navbar({ introDone = true }) {
  const location = useLocation();
  const navigate = useNavigate();
  const { totalCount, setIsCartOpen } = useCart();

  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeHash, setActiveHash] = useState('');

  const isHome = location.pathname === '/';
  const hasDarkHero =
    isHome ||
    location.pathname === '/our-story' ||
    location.pathname === '/business' ||
    location.pathname === '/stores' ||
    location.pathname === '/contact';
  const isTransparent = hasDarkHero && !scrolled && !mobileMenuOpen;

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);

      // Track Farm to Kitchen active section on home
      if (location.pathname === '/') {
        const ftk = document.getElementById('farm-to-kitchen');
        if (ftk) {
          const rect = ftk.getBoundingClientRect();
          if (rect.top <= 160 && rect.bottom >= 160) {
            setActiveHash('#farm-to-kitchen');
          } else {
            setActiveHash('');
          }
        }
      }
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [location.pathname]);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.classList.add('scroll-locked');
    } else {
      document.body.classList.remove('scroll-locked');
    }
    return () => document.body.classList.remove('scroll-locked');
  }, [mobileMenuOpen]);

  const handleNavClick = (e, to) => {
    if (to === '/#farm-to-kitchen') {
      e.preventDefault();
      setMobileMenuOpen(false);
      if (location.pathname === '/') {
        document.getElementById('farm-to-kitchen')?.scrollIntoView({ behavior: 'smooth' });
      } else {
        navigate('/#farm-to-kitchen');
      }
    }
  };

  const isActiveLink = (to) => {
    if (to === '/#farm-to-kitchen') {
      return location.pathname === '/' && activeHash === '#farm-to-kitchen';
    }
    return location.pathname === to;
  };

  return (
    <header className="fixed top-0 inset-x-0 z-50">
      {/* Announcement Bar: Turmeric Gold on Soil Dark */}
      <div className="bg-soil text-turmeric border-b border-turmeric/20">
        <div className="max-w-7xl mx-auto px-4 py-2 text-center text-[11px] sm:text-xs font-medium tracking-wide truncate">
          {siteConfig.announcement}
        </div>
      </div>

      {/* Main Navbar */}
      <motion.nav
        initial={isHome ? { y: -24, opacity: 0 } : false}
        animate={introDone ? { y: 0, opacity: 1 } : { y: -24, opacity: 0 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        aria-label="Primary Navigation"
        className={`transition-all duration-300 ${
          isTransparent
            ? 'bg-gradient-to-b from-soil/70 via-soil/35 to-transparent text-cream'
            : 'bg-cream/95 backdrop-blur-md text-soil border-b border-soil/10 shadow-sm'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-[74px] flex items-center justify-between gap-4">
          {/* Logo Wordmark */}
          <Link
            to="/"
            aria-label="Beej Spices Home"
            className="focus:outline-none focus-visible:ring-2 focus-visible:ring-turmeric rounded-lg"
          >
            <BrandWordmark variant={isTransparent ? 'light' : 'dark'} size="md" />
          </Link>

          {/* Desktop Links */}
          <ul className="hidden lg:flex items-center gap-6 xl:gap-7">
            {siteConfig.navLinks.map((link) => {
              const active = isActiveLink(link.to);
              return (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    onClick={(e) => handleNavClick(e, link.to)}
                    className={`relative py-2 text-sm font-medium transition-colors ${
                      isTransparent
                        ? 'text-cream/90 hover:text-turmeric'
                        : 'text-soil/85 hover:text-chilli'
                    }`}
                  >
                    {link.label}
                    <span
                      className={`absolute left-0 right-0 -bottom-0.5 h-[2px] rounded-full transition-transform duration-300 origin-left ${
                        isTransparent ? 'bg-turmeric' : 'bg-chilli'
                      } ${active ? 'scale-x-100' : 'scale-x-0'}`}
                    />
                  </Link>
                </li>
              );
            })}
          </ul>

          {/* Right Actions */}
          <div className="flex items-center gap-2 sm:gap-3">
            <Link
              to="/shop"
              className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 rounded-full bg-turmeric text-soil font-bold text-sm tracking-wide hover:bg-turmeric-light active:scale-95 transition-all shadow-sm tap-target"
            >
              Shop Now
            </Link>

            <button
              type="button"
              onClick={() => setIsCartOpen(true)}
              aria-label={`Open shopping bag, ${totalCount} items`}
              className={`relative tap-target inline-flex items-center justify-center w-11 h-11 rounded-full transition-colors ${
                isTransparent
                  ? 'bg-cream/15 text-cream hover:bg-cream/25'
                  : 'bg-sand text-soil hover:bg-sand-dark'
              }`}
            >
              <ShoppingBag className="w-5 h-5" />
              {totalCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 min-w-[20px] h-5 px-1 rounded-full bg-chilli text-cream text-[11px] font-bold flex items-center justify-center">
                  {totalCount}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              className={`lg:hidden tap-target inline-flex items-center justify-center w-11 h-11 rounded-full transition-colors ${
                isTransparent
                  ? 'bg-cream/15 text-cream hover:bg-cream/25'
                  : 'bg-soil text-cream hover:bg-soil-light'
              }`}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Full-Screen Chilli Red Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            key="mobile-chilli-menu"
            initial={{ clipPath: 'circle(0% at 92% 4%)' }}
            animate={{ clipPath: 'circle(150% at 92% 4%)' }}
            exit={{ clipPath: 'circle(0% at 92% 4%)' }}
            transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-[60] bg-chilli text-cream flex flex-col justify-between p-6 overflow-y-auto texture-jute"
          >
            <div className="relative z-10 flex items-center justify-between">
              <Link to="/" onClick={() => setMobileMenuOpen(false)}>
                <BrandWordmark variant="chilli" size="md" />
              </Link>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close navigation menu"
                className="tap-target inline-flex items-center justify-center w-11 h-11 rounded-full bg-soil/25 text-cream hover:bg-soil/40 transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <nav className="relative z-10 my-8" aria-label="Mobile Navigation">
              <ul className="space-y-3">
                {siteConfig.navLinks.map((link, idx) => (
                  <motion.li
                    key={link.label}
                    initial={{ x: -24, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: 0.12 + idx * 0.05, duration: 0.4 }}
                  >
                    <Link
                      to={link.to}
                      onClick={(e) => handleNavClick(e, link.to)}
                      className="flex items-center justify-between py-2.5 border-b border-cream/15 font-serif text-3xl sm:text-4xl font-semibold text-cream hover:text-turmeric transition-colors"
                    >
                      <span>{link.label}</span>
                      <ArrowUpRight className="w-6 h-6 text-turmeric" />
                    </Link>
                  </motion.li>
                ))}
              </ul>
            </nav>

            <div className="relative z-10 space-y-4 pt-4 border-t border-cream/20">
              <p className="font-devanagari text-lg text-turmeric">
                {siteConfig.brand.taglineHindi} — <span className="font-sans text-sm text-cream/90 italic">{siteConfig.brand.tagline}</span>
              </p>
              <div className="grid grid-cols-2 gap-3">
                <Link
                  to="/shop"
                  onClick={() => setMobileMenuOpen(false)}
                  className="tap-target inline-flex items-center justify-center rounded-full bg-turmeric text-soil font-bold text-sm py-3 px-4"
                >
                  Shop Spices
                </Link>
                <Link
                  to="/stores"
                  onClick={() => setMobileMenuOpen(false)}
                  className="tap-target inline-flex items-center justify-center gap-1.5 rounded-full bg-soil text-cream font-semibold text-sm py-3 px-4"
                >
                  <MapPin className="w-4 h-4 text-turmeric" />
                  Gurugram Store
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
