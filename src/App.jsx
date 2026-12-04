import React, { Suspense, lazy, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { CartProvider, useCart } from './context/CartContext';
import { Navbar } from './components/Navbar';
import { Footer, WhatsAppFloat } from './components/Footer';
import { CartDrawer } from './components/CartDrawer';
import { SproutLoader } from './components/SproutLoader';
import { WelcomeSplash } from './components/WelcomeSplash';
import { HomePage } from './pages/HomePage';
import { initAnalyticsDeferred } from './utils/analytics';

// Route-level code splitting for faster mobile LCP
const ShopPage = lazy(() => import('./pages/ShopPage').then((m) => ({ default: m.ShopPage })));
const ProductPage = lazy(() => import('./pages/ProductPage').then((m) => ({ default: m.ProductPage })));
const CartPage = lazy(() => import('./pages/CartPage').then((m) => ({ default: m.CartPage })));
const CheckoutPage = lazy(() => import('./pages/CheckoutPage').then((m) => ({ default: m.CheckoutPage })));
const OrderSuccessPage = lazy(() => import('./pages/OrderSuccessPage').then((m) => ({ default: m.OrderSuccessPage })));
const OurStoryPage = lazy(() => import('./pages/OurStoryPage').then((m) => ({ default: m.OurStoryPage })));
const TraceabilityPage = lazy(() => import('./pages/TraceabilityPage').then((m) => ({ default: m.TraceabilityPage })));
const RecipesPage = lazy(() => import('./pages/RecipesPage').then((m) => ({ default: m.RecipesPage })));
const StoresPage = lazy(() => import('./pages/StoresPage').then((m) => ({ default: m.StoresPage })));
const ContactPage = lazy(() => import('./pages/ContactPage').then((m) => ({ default: m.ContactPage })));
const PartnerLandingPage = lazy(() =>
  import('./pages/PartnerLandingPage').then((m) => ({ default: m.PartnerLandingPage }))
);
const PolicyPage = lazy(() => import('./pages/PolicyPages').then((m) => ({ default: m.PolicyPage })));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage').then((m) => ({ default: m.NotFoundPage })));

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function ToastBanner() {
  const { toast } = useCart();
  if (!toast) return null;
  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-5 left-1/2 -translate-x-1/2 z-[80] px-5 py-2.5 rounded-full bg-forest-deep text-ivory text-xs sm:text-sm font-semibold shadow-card-hover border border-gold/40 whitespace-nowrap"
    >
      {toast}
    </div>
  );
}

function AppShell() {
  useEffect(() => {
    initAnalyticsDeferred();
  }, []);

  // Prevent body scroll while splash is shown
  useEffect(() => {
    let splashSeen = true;
    try {
      splashSeen = !!sessionStorage.getItem('beej_welcome_seen_v1');
    } catch {
      splashSeen = true;
    }

    if (!splashSeen) {
      document.body.style.overflow = 'hidden';
      const observer = setInterval(() => {
        try {
          if (sessionStorage.getItem('beej_welcome_seen_v1')) {
            document.body.style.overflow = '';
            clearInterval(observer);
          }
        } catch {
          document.body.style.overflow = '';
          clearInterval(observer);
        }
      }, 300);
      return () => {
        document.body.style.overflow = '';
        clearInterval(observer);
      };
    }
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-ivory text-ink">
      <WelcomeSplash />
      <ScrollToTop />
      <Navbar />

      <div className="flex-1">
        <Suspense fallback={<SproutLoader />}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/shop" element={<ShopPage />} />
            <Route path="/shop/:category" element={<ShopPage />} />
            <Route path="/product/:slug" element={<ProductPage />} />
            <Route path="/cart" element={<CartPage />} />
            <Route path="/checkout" element={<CheckoutPage />} />
            <Route path="/order-success" element={<OrderSuccessPage />} />
            <Route path="/our-story" element={<OurStoryPage />} />
            <Route path="/traceability" element={<TraceabilityPage />} />
            <Route path="/recipes" element={<RecipesPage />} />
            <Route path="/recipes/:slug" element={<RecipesPage />} />
            <Route path="/stores" element={<StoresPage />} />
            <Route path="/contact" element={<ContactPage />} />

            {/* 7 Partnership Landing Pages */}
            <Route path="/partner/:slug" element={<PartnerLandingPage />} />
            <Route path="/business" element={<Navigate to="/partner/retail-partnership" replace />} />

            {/* Policy Pages */}
            <Route path="/privacy-policy" element={<PolicyPage type="privacy" />} />
            <Route path="/terms" element={<PolicyPage type="terms" />} />
            <Route path="/shipping-policy" element={<PolicyPage type="shipping" />} />
            <Route path="/cancellation-returns" element={<PolicyPage type="returns" />} />

            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Suspense>
      </div>

      <Footer />
      <CartDrawer />
      <WhatsAppFloat />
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