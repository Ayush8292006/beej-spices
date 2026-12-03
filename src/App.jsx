import React, { useEffect, useState, useRef } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import { CartProvider, useCart } from './context/CartContext';
import { OpeningLoader } from './components/OpeningLoader';
import { Navbar } from './components/Navbar';
import { Footer, WhatsAppFloat, MobileBottomBar } from './components/Footer';
import { CartDrawer } from './components/CartDrawer';
import { BusinessEnquiryModal } from './components/BusinessEnquiryModal';
import { CursorFollower } from './components/CursorFollower';

import { HomePage } from './pages/HomePage';
import { ShopPage } from './pages/ShopPage';
import { ProductPage } from './pages/ProductPage';
import {
  OurStoryPage,
  BusinessPage,
  StoresPage,
  ContactPage,
} from './pages/SecondaryPages';

gsap.registerPlugin(ScrollTrigger);

function ToastBanner() {
  const { toast } = useCart();
  return (
    <AnimatePresence>
      {toast && (
        <motion.div
          initial={{ y: 24, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 16, opacity: 0 }}
          className="fixed bottom-20 md:bottom-6 left-1/2 -translate-x-1/2 z-[85] px-5 py-3 rounded-full bg-soil text-cream text-xs sm:text-sm font-semibold shadow-warm-lg border border-turmeric/40 whitespace-nowrap"
          role="status"
        >
          {toast}
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function AppShell() {
  const location = useLocation();
  const shouldReduceMotion = useReducedMotion();
  const [introDone, setIntroDone] = useState(false);
  const [routeWiping, setRouteWiping] = useState(false);
  const prevPathRef = useRef(location.pathname);

  // Smooth scrolling via Lenis synced with GSAP ScrollTrigger
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.5,
    });

    lenis.on('scroll', ScrollTrigger.update);

    const raf = (time) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(raf);
      lenis.destroy();
    };
  }, []);

  // Chilli Red circular wipe on page transitions + scroll reset
  useEffect(() => {
    if (prevPathRef.current !== location.pathname) {
      prevPathRef.current = location.pathname;
      if (!shouldReduceMotion) {
        setRouteWiping(true);
        const mid = setTimeout(() => {
          window.scrollTo(0, 0);
          ScrollTrigger.refresh();
        }, 260);
        const end = setTimeout(() => {
          setRouteWiping(false);
        }, 560);
        return () => {
          clearTimeout(mid);
          clearTimeout(end);
        };
      } else {
        window.scrollTo(0, 0);
        ScrollTrigger.refresh();
      }
    }
  }, [location.pathname, shouldReduceMotion]);

  return (
    <div className="min-h-screen flex flex-col bg-cream text-soil">
      <OpeningLoader onComplete={() => setIntroDone(true)} />
      <CursorFollower />
      <Navbar introDone={introDone} />

      {/* Route Transition Chilli Red Circular Wipe */}
      <AnimatePresence>
        {routeWiping && (
          <motion.div
            key="route-chilli-wipe"
            aria-hidden="true"
            initial={{ clipPath: 'circle(0% at 50% 50%)' }}
            animate={{ clipPath: 'circle(150% at 50% 50%)' }}
            exit={{ clipPath: 'circle(0% at 50% 50%)' }}
            transition={{ duration: 0.34, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-[85] bg-chilli pointer-events-none"
          />
        )}
      </AnimatePresence>

      <div className="flex-1">
        <Routes location={location}>
          <Route path="/" element={<HomePage introDone={introDone} />} />
          <Route path="/shop" element={<ShopPage />} />
          <Route path="/product/:slug" element={<ProductPage />} />
          <Route path="/our-story" element={<OurStoryPage />} />
          <Route path="/business" element={<BusinessPage />} />
          <Route path="/stores" element={<StoresPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<HomePage introDone={introDone} />} />
        </Routes>
      </div>

      <Footer />
      <CartDrawer />
      <BusinessEnquiryModal />
      <WhatsAppFloat />
      <MobileBottomBar />
      <ToastBanner />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <CartProvider>
        <AppShell />
      </CartProvider>
    </BrowserRouter>
  );
}
