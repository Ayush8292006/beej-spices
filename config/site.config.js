// ============================================================================
// BEEJ SPICES — Central Site, E-Commerce & Analytics Configuration
// Edit COD rules, shipping slabs by PIN zone, GST rate, coupons, analytics IDs,
// and contact/compliance placeholders here without modifying UI components.
// ============================================================================

export const siteConfig = {
  brand: {
    name: 'BEEJ SPICES',
    shortName: 'BEEJ',
    subBrand: 'Traceable Spices',
    tagline: 'Jaisa Beej, Waisa Bhavishya.',
    taglineHindi: 'जैसा बीज, वैसा भविष्य',
    taglineMeaning: 'As the seed, so the future.',
    domain: 'beejse.com',
    url: 'https://beejse.com',
    logoPath: '/brand/beej-logo.webp',
    logoFallbackPath: '/brand/beej-logo.jpg',
    copyright: '© 2026 Beej Spices (Beej Enterprises)',
  },

  announcement: 'From Indian farms to kitchens worldwide',

  contact: {
    email: 'ps@beejse.com',
    whatsappDisplay: '+91 85719 04939',
    whatsappRaw: '918571904939',
    whatsappUrl:
      'https://wa.me/918571904939?text=Namaste%20Beej%20Spices!%20I%20would%20like%20to%20enquire%20about%20your%20spices%20and%20partnerships.',
    instagramHandle: '@beejspice',
    instagramUrl: 'https://instagram.com/beejspice',
    flagshipAddress: 'Sector 31, NH-48 (Delhi–Jaipur Highway), Gurugram, Haryana 122001',
    processingAddress: 'Arandkhera Village, Kota, Rajasthan 325001',
  },

  // Food Labelling & Regulatory Disclosures (Client to replace placeholders before launch)
  compliance: {
    fssaiNumber: '1082XXXXXXXXXX (Editable placeholder — confirm full 14-digit FSSAI)',
    marketedBy: 'Beej Enterprises, Sector 31, NH-48, Gurugram, Haryana',
    packedAt: 'Arandkhera Village, Kota, Rajasthan',
    countryOfOrigin: 'India',
    customerCareEmail: 'ps@beejse.com',
    customerCarePhone: '+91 85719 04939',
  },

  // E-Commerce Checkout, GST, COD & Shipping Rules
  ecommerce: {
    currencySymbol: '₹',
    currencyCode: 'INR',
    gstRatePercent: 5, // Standard GST rate for packaged spices in India (confirm per HSN with CA)
    pricesIncludeGst: true, // When true, GST breakup is extracted from MRP for invoice display
    freeShippingThreshold: 499,
    cod: {
      enabled: true,
      fee: 40,
      minOrderAmount: 299,
      maxOrderAmount: 3500,
      excludedPinPrefixes: ['79', '19'], // Example remote zones where prepaid is required
      ruleSummary: 'COD available on orders ₹299 – ₹3,500 across serviceable PINs (₹40 handling fee).',
    },
    shippingZones: [
      {
        id: 'ncr-raj',
        name: 'Delhi NCR, Haryana & Rajasthan',
        pinPrefixes: ['11', '12', '13', '30', '31', '32', '33', '34'],
        standardCharge: 49,
        estimatedDays: '2–3 business days',
      },
      {
        id: 'metro-north-west',
        name: 'North, West & Metro Cities',
        pinPrefixes: ['14', '15', '16', '20', '22', '38', '39', '40', '41', '45', '46', '50', '56', '60', '70'],
        standardCharge: 69,
        estimatedDays: '3–5 business days',
      },
      {
        id: 'rest-of-india',
        name: 'Rest of India',
        pinPrefixes: [], // Default fallback for valid 6-digit Indian PINs
        standardCharge: 89,
        estimatedDays: '5–7 business days',
      },
    ],
    unserviceablePins: ['000000'], // Editable list of blocked PINs
    discountCodes: [
      {
        code: 'BEEJ10',
        type: 'percent',
        value: 10,
        minSubtotal: 300,
        maxDiscount: 250,
        description: '10% off on orders ₹300 and above (up to ₹250)',
        active: true,
      },
      {
        code: 'FARMFRESH',
        type: 'flat',
        value: 75,
        minSubtotal: 699,
        maxDiscount: 75,
        description: 'Flat ₹75 off on orders ₹699 and above',
        active: true,
      },
    ],
  },

  // Analytics & Verification Placeholders
  // Scripts load deferred ONLY when non-empty IDs are configured via env or here.
  analytics: {
    ga4MeasurementId: import.meta.env?.VITE_GA4_ID || '',
    metaPixelId: import.meta.env?.VITE_META_PIXEL_ID || '',
    googleSiteVerification: import.meta.env?.VITE_GSC_VERIFICATION || '',
    merchantCenterFeedUrl: '/merchant-feed.xml', // TODO: generate server/build Merchant Center feed
  },

  // Lead API Endpoint Stub
  api: {
    leadEndpoint: '/api/lead', // TODO: Connect serverless function for Email + WhatsApp CRM alerts
  },

  // Navigation Links
  navLinks: [
    { label: 'Home', to: '/' },
    { label: 'Shop', to: '/shop' },
    { label: 'Our Story', to: '/our-story' },
    { label: 'Traceability', to: '/traceability' },
    { label: 'Partner With Us', to: '/partner/retail-partnership', hasDropdown: true },
    { label: 'Recipes', to: '/recipes' },
    { label: 'Contact', to: '/contact' },
  ],
};

export default siteConfig;
