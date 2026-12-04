import { siteConfig } from '../config/site.config';

let initialized = false;

export function initAnalyticsDeferred() {
  if (initialized || typeof window === 'undefined') return;
  initialized = true;

  const { ga4MeasurementId, metaPixelId } = siteConfig.analytics;

  // Load GA4 deferred ONLY when ID is configured
  if (ga4MeasurementId) {
    const gtagScript = document.createElement('script');
    gtagScript.async = true;
    gtagScript.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(ga4MeasurementId)}`;
    document.head.appendChild(gtagScript);

    window.dataLayer = window.dataLayer || [];
    window.gtag = function gtag() {
      window.dataLayer.push(arguments);
    };
    window.gtag('js', new Date());
    window.gtag('config', ga4MeasurementId, { anonymize_ip: true });
  }

  // Load Meta Pixel deferred ONLY when ID is configured
  if (metaPixelId) {
    (function (f, b, e, v, n, t, s) {
      if (f.fbq) return;
      n = f.fbq = function () {
        n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments);
      };
      if (!f._fbq) f._fbq = n;
      n.push = n;
      n.loaded = true;
      n.version = '2.0';
      n.queue = [];
      t = b.createElement(e);
      t.async = true;
      t.src = v;
      s = b.getElementsByTagName(e)[0];
      s.parentNode.insertBefore(t, s);
    })(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');
    window.fbq('init', metaPixelId);
    window.fbq('track', 'PageView');
  }
}

/**
 * Standard conversion event hook:
 * Supported events: 'add_to_cart' | 'begin_checkout' | 'purchase' | 'generate_lead'
 */
export function trackEvent(eventName, payload = {}) {
  if (typeof window === 'undefined') return;

  if (typeof window.gtag === 'function') {
    window.gtag('event', eventName, payload);
  }

  if (typeof window.fbq === 'function') {
    const fbMap = {
      add_to_cart: 'AddToCart',
      begin_checkout: 'InitiateCheckout',
      purchase: 'Purchase',
      generate_lead: 'Lead',
    };
    window.fbq('track', fbMap[eventName] || eventName, payload);
  }
}
