// ============================================================================
// BEEJ SPICES — Editable Site Configuration
// Update contact info, store details, stats placeholders, reviews, and links
// here without touching any component code.
// ============================================================================

export const siteConfig = {
  brand: {
    name: 'BEEJ SPICES',
    wordmarkTop: 'BEEJ',
    wordmarkBottom: 'SPICES',
    tagline: 'Jaisa Beej, Waisa Bhavishya.',
    taglineHindi: 'जैसा बीज, वैसा भविष्य',
    taglineMeaning: 'As the seed, so the future.',
    domain: 'beejse.com',
    url: 'https://beejse.com',
    copyright: '© 2026 Beej Spices',
  },

  announcement:
    'Farm-fresh, traceable spices • Available on Blinkit, Amazon & Flipkart • Visit our flagship store, Sector 31, Gurugram',

  contact: {
    email: 'ps@beejse.com',
    whatsappDisplay: '+91 85719 04939',
    whatsappRaw: '918571904939',
    whatsappUrl:
      'https://wa.me/918571904939?text=Namaste%20Beej%20Spices!%20I%20would%20like%20to%20know%20more%20about%20your%20spices.',
    instagramHandle: '@beejspice',
    instagramUrl: 'https://instagram.com/beejspice',
  },

  // Placeholder free-delivery threshold for cart drawer (editable)
  cart: {
    freeDeliveryThresholdLabel: '₹XXX', // Editable placeholder
    freeDeliveryItemTarget: 3, // Used for progress bar visual until final INR prices are set
  },

  navLinks: [
    { label: 'Shop Spices', to: '/shop' },
    { label: 'Our Story', to: '/our-story' },
    { label: 'Farm to Kitchen', to: '/#farm-to-kitchen' },
    { label: 'For Business', to: '/business' },
    { label: 'Store Locator', to: '/stores' },
    { label: 'Contact', to: '/contact' },
  ],

  marqueeItems: [
    'Turmeric',
    'Red Chilli',
    'Coriander',
    'Cumin',
    'Cardamom',
    'Black Pepper',
    'Garam Masala',
    'Whole Spices',
  ],

  promises: [
    {
      id: 'traceable',
      tag: '01 • ORIGIN',
      title: 'Traceable From Farm to Shelf',
      description:
        'We work near-directly with farming families so every batch can be traced back to where it was grown and harvested.',
      accent: 'bg-cream text-soil border-soil/15',
      badgeBg: 'bg-cardamom text-cream',
    },
    {
      id: 'pure',
      tag: '02 • HONEST',
      title: 'No Artificial Colours or Flavours',
      description:
        'Just the spice, nothing else. Zero synthetic dyes, zero added flavours, and minimal processing that keeps natural oils intact.',
      accent: 'bg-sand text-soil border-soil/15',
      badgeBg: 'bg-chilli text-cream',
    },
    {
      id: 'export-grade',
      tag: '03 • QUALITY',
      title: 'Export-Grade Quality for India',
      description:
        'The finest harvests should not only leave the country. We bring export-grade whole and ground spices straight to Indian kitchens.',
      accent: 'bg-cream text-soil border-soil/15',
      badgeBg: 'bg-turmeric text-soil',
    },
    {
      id: 'fair-premium',
      tag: '04 • FARMERS FIRST',
      title: 'Fair Premium for Farmers',
      description:
        'Direct buyback at premium prices—often paid even before the stock is picked up—so good farming pays for itself.',
      accent: 'bg-sand text-soil border-soil/15',
      badgeBg: 'bg-soil text-cream',
    },
  ],

  farmToKitchenSteps: [
    {
      step: '01',
      label: 'STEP 01',
      title: 'Farmer Training',
      shortTitle: 'Training',
      description:
        'It starts before a single seed hits the soil. Our field team works with farmers, sharing hands-on training in IPM and organic practices.',
      detail: 'Field sessions, soil-first habits, and practical guidance through the season.',
      imageKey: 'storyTraining',
    },
    {
      step: '02',
      label: 'STEP 02',
      title: 'Pesticide-Free Cultivation',
      shortTitle: 'Cultivation',
      description:
        'Guided by IPM and organic practices, farmers prepare their own bio-fertilisers and natural pesticides to nurture healthy, aromatic spice crops.',
      detail: 'Cleaner soil, stronger roots, and naturally vibrant aroma.',
      imageKey: 'storyCultivation',
    },
    {
      step: '03',
      label: 'STEP 03',
      title: 'Direct Buyback at a Premium Price',
      shortTitle: 'Direct Buyback',
      description:
        'At harvest, we buy directly from partner farmers at a fair premium—with packing material supplied and payments often made before stock is picked up.',
      detail: 'No endless middlemen. Real value stays in the village.',
      imageKey: 'storyBuyback',
    },
    {
      step: '04',
      label: 'STEP 04',
      title: 'Processing at the Kota Plant',
      shortTitle: 'Kota Plant',
      description:
        'Every lot travels to our own facility in Arandkhera Village, Kota (Rajasthan), where it is cleaned, sorted, and minimally processed with care.',
      detail: 'Strict freshness and quality control, while creating rural employment.',
      imageKey: 'storyKotaPlant',
    },
    {
      step: '05',
      label: 'STEP 05',
      title: 'Packed as Beej Spices',
      shortTitle: 'Packed Fresh',
      description:
        'Sealed cleanly to lock in natural colour and essential oils—never any added colours, artificial flavours, or unnecessary fillers.',
      detail: 'Traceable batches packed for home kitchens and professional chefs alike.',
      imageKey: 'storyPacked',
    },
    {
      step: '06',
      label: 'STEP 06',
      title: 'On Your Kitchen Shelf',
      shortTitle: 'Your Kitchen',
      description:
        'From your daily tadka to slow-simmered Sunday curries—the aroma you notice the moment you open a Beej pack tells the whole story.',
      detail: 'Available at our stores, on Blinkit, Amazon, Flipkart, and direct.',
      imageKey: 'storyKitchen',
    },
  ],

  farmerPoints: [
    {
      id: 'ipm-training',
      title: 'Trained in IPM & Organic Practices',
      description:
        'Practical, season-long guidance in Integrated Pest Management and organic practices tailored to local crops.',
    },
    {
      id: 'bio-inputs',
      title: 'Bio-Fertilisers & Natural Pesticides',
      description:
        'Farmers learn to prepare their own bio-fertilisers and natural pest controls, lowering input costs and protecting soil health.',
    },
    {
      id: 'packing-tech',
      title: 'Packing Material & Technical Support',
      description:
        'We provide clean packing material at harvest along with steady on-ground technical support.',
    },
    {
      id: 'govt-schemes',
      title: 'Access to Government Subsidies & Schemes',
      description:
        'We help farming families navigate and access relevant agricultural subsidies and welfare schemes.',
    },
    {
      id: 'upfront-payment',
      title: 'Payments Often Made Before Pickup',
      description:
        'Direct buyback at premium prices, with payments frequently settled even before the harvest stock is picked up.',
    },
  ],

  kotaFacility: {
    eyebrow: 'OUR PROCESSING FACILITY',
    title: 'Rooted in Arandkhera Village, Kota.',
    subtitle:
      'Instead of outsourcing grinding and packing to anonymous third-party plants, we process our spices at our own facility in Arandkhera Village, Kota (Rajasthan).',
    highlights: [
      {
        title: 'Rural Employment',
        description:
          'Operating right in Arandkhera brings steady, dignified local work closer to the farming communities we source from.',
      },
      {
        title: 'Minimal Processing',
        description:
          'Spices are cleaned, sorted, and handled gently to preserve their natural colour, aroma, and oils—without shortcuts.',
      },
      {
        title: 'Freshness & Quality Control',
        description:
          'Running our own roof means we see every incoming harvest lot and every finished pouch before it heads to your kitchen.',
      },
    ],
  },

  whereToBuy: {
    flagship: {
      name: 'Beej Spices Flagship Store',
      address: 'Sector 31, NH-48 (Delhi–Jaipur Highway), Gurugram, Haryana',
      highlights: [
        'Right on the Delhi–Jaipur Highway (NH-48)',
        'Ample parking — an easy, convenient stopover',
        'About 20 to 25 minutes from IGI Airport',
      ],
      hours: 'Open Daily • Placeholder timings (editable)',
      directionsUrl:
        'https://www.google.com/maps/search/?api=1&query=Sector+31+NH-48+Gurugram+Haryana',
      mapEmbedUrl:
        'https://www.google.com/maps?q=Sector+31+Gurugram+Haryana&output=embed',
    },
    retailCities: ['Gurugram', 'Manesar', 'Rewari', 'Kota'],
    channels: [
      {
        id: 'flagship',
        name: 'Flagship Store',
        badge: 'VISIT US',
        subtitle: 'Sector 31, NH-48, Gurugram',
        description: 'Smell the freshness, explore whole & ground spices, and pick up gift packs with ample highway parking.',
        cta: 'Get Directions',
        href: 'https://www.google.com/maps/search/?api=1&query=Sector+31+NH-48+Gurugram+Haryana',
        external: true,
      },
      {
        id: 'retail',
        name: 'Retail Stores',
        badge: '4 CITIES',
        subtitle: 'Gurugram • Manesar • Rewari • Kota',
        description: 'Find Beej Spices on neighbourhood retail shelves across NCR and Rajasthan.',
        cta: 'Find a Store',
        href: '/stores',
        external: false,
      },
      {
        id: 'blinkit',
        name: 'Blinkit',
        badge: 'QUICK COMMERCE',
        subtitle: 'Delivered in minutes',
        description: 'Running low on haldi or mirch mid-cooking? Order Beej Spices on Blinkit.',
        cta: 'Shop on Blinkit',
        href: 'https://blinkit.com',
        external: true,
      },
      {
        id: 'amazon',
        name: 'Amazon',
        badge: 'E-COMMERCE',
        subtitle: 'Pan-India delivery',
        description: 'Order individual packs, kitchen staples, and curated masala combos on Amazon.',
        cta: 'Shop on Amazon',
        href: 'https://www.amazon.in',
        external: true,
      },
      {
        id: 'flipkart',
        name: 'Flipkart',
        badge: 'E-COMMERCE',
        subtitle: 'Pan-India delivery',
        description: 'Stock up on farm-fresh Beej Spices with doorstep delivery via Flipkart.',
        cta: 'Shop on Flipkart',
        href: 'https://www.flipkart.com',
        external: true,
      },
    ],
  },

  businessCategories: [
    {
      id: 'horeca',
      title: 'HoReCa',
      subtitle: 'Hotels, Restaurants & Caterers',
      description:
        'Consistent aroma, colour, and batch-to-batch reliability for kitchens that refuse to compromise on flavour.',
    },
    {
      id: 'cloud-kitchens',
      title: 'Cloud Kitchens',
      subtitle: 'High-Volume Delivery Brands',
      description:
        'Clean, potent spices with zero fillers so your signature gravies and biryanis taste identical across every order.',
    },
    {
      id: 'bulk-buyers',
      title: 'Bulk Buyers',
      subtitle: 'Institutional & Food Makers',
      description:
        'Direct-from-Kota supply in bulk pack formats with clear traceability from harvest to dispatch.',
    },
    {
      id: 'distributors',
      title: 'Distributors & Retail',
      subtitle: 'Regional Trade Partners',
      description:
        'Partner with a fast-growing farm-to-kitchen spice brand built for repeat household loyalty.',
    },
  ],

  // Editable placeholder stats — replace target values when client confirms final figures
  stats: [
    {
      id: 'farmers',
      value: 500,
      suffix: '+',
      label: 'Farmers Trained',
      placeholderNote: 'Editable placeholder',
    },
    {
      id: 'spices',
      value: 18,
      suffix: '+',
      label: 'Traceable Spices',
      placeholderNote: 'Editable placeholder',
    },
    {
      id: 'stores',
      value: 25,
      suffix: '+',
      label: 'Retail Touchpoints',
      placeholderNote: 'Editable placeholder',
    },
    {
      id: 'cities',
      value: 4,
      suffix: '',
      label: 'Core Retail Cities',
      placeholderNote: 'Gurugram, Manesar, Rewari, Kota',
    },
  ],

  // Editable placeholder reviews — marked clearly for client replacement
  reviews: [
    {
      id: 'rev-1',
      name: 'Meera Nair',
      location: 'Gurugram',
      spice: 'Turmeric Powder',
      quote:
        'The moment you open the pouch, the earthy haldi aroma fills the kitchen. Even half a spoon gives our dal a rich, natural golden colour.',
      isPlaceholder: true,
    },
    {
      id: 'rev-2',
      name: 'Rajesh Sharma',
      location: 'Kota',
      spice: 'Red Chilli & Coriander',
      quote:
        'Clean, vibrant, and honest. It reminds me of the spices my grandmother used to have freshly ground at home—no harshness, only real flavour.',
      isPlaceholder: true,
    },
    {
      id: 'rev-3',
      name: 'Ananya Verma',
      location: 'South Delhi',
      spice: 'Garam Masala',
      quote:
        'Stopped by the Sector 31 store on our drive back from Jaipur and picked up the whole range. Now we reorder on Blinkit whenever we run low.',
      isPlaceholder: true,
    },
  ],

  spiceGuide: [
    {
      id: 'guide-1',
      category: 'MASALA TIP',
      title: 'Bloom Whole Spices in Warm Ghee, Not Smoking Oil',
      excerpt:
        'Let cumin, cardamom, and peppercorns crackle gently on medium-low heat so their aromatic oils infuse the tadka without turning bitter.',
      readTime: '2 min tip',
      imageKey: 'guideTadka',
    },
    {
      id: 'guide-2',
      category: 'STORAGE TIP',
      title: 'Keep Your Masala Dabba Away From Steam & Sunlight',
      excerpt:
        'Store refill pouches airtight in a cool, dark cupboard and decant smaller portions into your daily spice tin for peak aroma.',
      readTime: '2 min tip',
      imageKey: 'guideStorage',
    },
    {
      id: 'guide-3',
      category: 'RECIPE IDEA',
      title: '5-Minute Roasted Jeera & Coriander Chaas Masala',
      excerpt:
        'Dry-toast whole cumin and coriander seeds until fragrant, crush coarsely in a mortar, and stir into chilled buttermilk with black salt.',
      readTime: '3 min idea',
      imageKey: 'guideRecipe',
    },
  ],
};
