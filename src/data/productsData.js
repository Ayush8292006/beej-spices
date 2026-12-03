// ============================================================================
// BEEJ SPICES — Editable Product Catalogue (Placeholders)
// All names, pack sizes, and prices (₹XXX) are editable placeholders until
// final SKUs and MRPs are supplied by Beej Spices.
// ============================================================================

export const productCategories = ['All', 'Powders', 'Whole Spices', 'Blends', 'Combos'];

export const packSizeFilters = ['All Sizes', '50g', '100g', '200g', '500g', 'Combo Pack'];

export const productsData = [
  {
    id: 'turmeric-powder',
    slug: 'turmeric-powder',
    name: 'Turmeric Powder',
    hindiName: 'हल्दी पाउडर',
    category: 'Powders',
    featured: true,
    packType: 'pouch',
    accentColor: '#E9A21B',
    packBg: '#D98E0E',
    packText: '#2A1A12',
    particleColors: ['#E9A21B', '#F4BA47', '#C9870D'],
    packSizes: ['100g', '200g', '500g'],
    defaultSize: '200g',
    priceDisplay: '₹XXX', // Editable placeholder
    isPlaceholder: true,
    tasteAndUse: 'Deep golden colour, earthy warmth. Everyday dals, sabzis & haldi doodh.',
    origin: 'Grown by partner farmers near Kota, minimally processed at Arandkhera.',
    description:
      'Sun-cured turmeric roots milled gently at our Arandkhera, Kota facility. Naturally vibrant with zero added colours, bringing an honest earthy aroma to daily home cooking.',
    howToUse:
      'Add a quarter to half teaspoon to warm oil or simmering dal. Also ideal for warm evening haldi doodh with a pinch of cracked black pepper.',
    storage:
      'Keep sealed in its zip-lock pouch or transfer to an airtight jar away from direct sunlight and stove steam.',
    blinkitUrl: 'https://blinkit.com',
    imageKey: 'spiceTurmeric',
    reviews: [
      {
        author: 'Kavita M.',
        city: 'Gurugram',
        text: 'Rich natural colour and unmistakable fresh haldi scent. Placeholder review.',
      },
      {
        author: 'Sandeep R.',
        city: 'Kota',
        text: 'Clean, smooth grind without any artificial aftertaste. Placeholder review.',
      },
    ],
  },
  {
    id: 'red-chilli-powder',
    slug: 'red-chilli-powder',
    name: 'Red Chilli Powder',
    hindiName: 'लाल मिर्च पाउडर',
    category: 'Powders',
    featured: true,
    packType: 'pouch',
    accentColor: '#B3261E',
    packBg: '#B3261E',
    packText: '#FBF3E4',
    particleColors: ['#B3261E', '#D9433B', '#E9A21B'],
    packSizes: ['100g', '200g', '500g'],
    defaultSize: '200g',
    priceDisplay: '₹XXX', // Editable placeholder
    isPlaceholder: true,
    tasteAndUse: 'Balanced heat with rich natural crimson hue. Tadkas, curries & marinades.',
    origin: 'Sourced near-directly from farmers, cleaned and milled at Arandkhera, Kota.',
    description:
      'Carefully selected whole red chillies cleaned and ground with minimal processing—never dyed, never diluted. Delivers clean warmth and natural red richness to every gravy.',
    howToUse:
      'Stir into tomato-onion bases on medium heat or finish hot ghee tadkas off the flame for vibrant colour.',
    storage:
      'Store airtight in a cool, dry place. Always use a completely dry spoon.',
    blinkitUrl: 'https://blinkit.com',
    imageKey: 'spiceChilli',
    reviews: [
      {
        author: 'Priya S.',
        city: 'Rewari',
        text: 'Natural colour without overpowering sharpness. Placeholder review.',
      },
    ],
  },
  {
    id: 'coriander-powder',
    slug: 'coriander-powder',
    name: 'Coriander Powder',
    hindiName: 'धनिया पाउडर',
    category: 'Powders',
    featured: true,
    packType: 'pouch',
    accentColor: '#2F5D3A',
    packBg: '#2F5D3A',
    packText: '#FBF3E4',
    particleColors: ['#2F5D3A', '#6D8B58', '#E9A21B'],
    packSizes: ['100g', '200g', '500g'],
    defaultSize: '200g',
    priceDisplay: '₹XXX', // Editable placeholder
    isPlaceholder: true,
    tasteAndUse: 'Fresh citrusy, nutty notes. Essential base for dry sabzis & gravies.',
    origin: 'Grown by farmers near Kota, processed at our Arandkhera facility.',
    description:
      'Rajasthan is famed for its aromatic coriander. Our whole seeds are cleaned and gently milled in small batches so the bright, slightly sweet aroma reaches your pan intact.',
    howToUse:
      'Use generously in bhindi, aloo-gobhi, and homestyle curries to build body and fresh aroma.',
    storage:
      'Keep tightly closed in a dark cabinet to preserve volatile essential oils.',
    blinkitUrl: 'https://blinkit.com',
    imageKey: 'spiceCoriander',
    reviews: [
      {
        author: 'Nitin G.',
        city: 'Manesar',
        text: 'Smells freshly ground every time we open the jar. Placeholder review.',
      },
    ],
  },
  {
    id: 'cumin-seeds',
    slug: 'cumin-seeds',
    name: 'Cumin Seeds',
    hindiName: 'साबुत जीरा',
    category: 'Whole Spices',
    featured: true,
    packType: 'jar',
    accentColor: '#8A5A2B',
    packBg: '#5C3B1E',
    packText: '#FBF3E4',
    particleColors: ['#8A5A2B', '#C9870D', '#E9A21B'],
    packSizes: ['100g', '200g', '500g'],
    defaultSize: '100g',
    priceDisplay: '₹XXX', // Editable placeholder
    isPlaceholder: true,
    tasteAndUse: 'Bold, smoky-warm crackle. Everyday jeera rice, tadka & raita.',
    origin: 'Traceable whole seeds sourced from partner farmers, cleaned at Arandkhera, Kota.',
    description:
      'Plump, uniform whole cumin seeds sorted cleanly at our Kota plant—free from dust and stalks. Crackles immediately in hot ghee with a warm, unmistakable aroma.',
    howToUse:
      'Temper in hot ghee or oil at the start of cooking, or dry-roast and crush for raitas and chaas.',
    storage:
      'Store in a cool, dry jar away from moisture.',
    blinkitUrl: 'https://blinkit.com',
    imageKey: 'spiceCumin',
    reviews: [
      {
        author: 'Deepa K.',
        city: 'Gurugram',
        text: 'Super clean seeds—no sorting needed before cooking. Placeholder review.',
      },
    ],
  },
  {
    id: 'garam-masala',
    slug: 'garam-masala',
    name: 'Garam Masala',
    hindiName: 'गरम मसाला',
    category: 'Blends',
    featured: true,
    packType: 'pouch',
    accentColor: '#B3261E',
    packBg: '#2A1A12',
    packText: '#FBF3E4',
    particleColors: ['#E9A21B', '#B3261E', '#2F5D3A'],
    packSizes: ['50g', '100g', '200g'],
    defaultSize: '100g',
    priceDisplay: '₹XXX', // Editable placeholder
    isPlaceholder: true,
    tasteAndUse: 'Aromatic finishing blend of whole spices. Curries, pulaos & kebabs.',
    origin: 'Crafted from traceable whole spices, blended and packed at Arandkhera, Kota.',
    description:
      'A warm, balanced homestyle blend made purely from aromatic whole spices—no fillers, no artificial flavouring. A small pinch at the end lifts any dish.',
    howToUse:
      'Sprinkle a pinch in the final 2 minutes of simmering so the delicate aromatics stay bright.',
    storage:
      'Seal tightly right after use; store away from heat.',
    blinkitUrl: 'https://blinkit.com',
    imageKey: 'spiceGaramMasala',
    reviews: [
      {
        author: 'Rohan V.',
        city: 'Gurugram',
        text: 'Warm and fragrant without overpowering the dish. Placeholder review.',
      },
    ],
  },
  {
    id: 'black-pepper',
    slug: 'black-pepper',
    name: 'Black Pepper',
    hindiName: 'काली मिर्च',
    category: 'Whole Spices',
    featured: true,
    packType: 'jar',
    accentColor: '#2A1A12',
    packBg: '#2A1A12',
    packText: '#E9A21B',
    particleColors: ['#2A1A12', '#5C4133', '#E9A21B'],
    packSizes: ['50g', '100g', '200g'],
    defaultSize: '100g',
    priceDisplay: '₹XXX', // Editable placeholder
    isPlaceholder: true,
    tasteAndUse: 'Sharp, citrus-pine bite. Freshly cracked over soups, eggs & kadha.',
    origin: 'Export-grade whole peppercorns, cleaned and packed at our Arandkhera, Kota facility.',
    description:
      'Dense, sun-dried whole black peppercorns bursting with natural piperine warmth. Ideal for pepper mills, mortar crushing, and slow-simmered broths.',
    howToUse:
      'Crush freshly just before serving for maximum punch, or simmer whole in biryanis and chai.',
    storage:
      'Keep in an airtight glass or tin container away from humidity.',
    blinkitUrl: 'https://blinkit.com',
    imageKey: 'spiceBlackPepper',
    reviews: [
      {
        author: 'Shruti B.',
        city: 'Delhi NCR',
        text: 'Bold peppercorns with real heat—even a light grind goes a long way. Placeholder review.',
      },
    ],
  },
  {
    id: 'green-cardamom',
    slug: 'green-cardamom',
    name: 'Green Cardamom',
    hindiName: 'हरी इलायची',
    category: 'Whole Spices',
    featured: false,
    packType: 'jar',
    accentColor: '#2F5D3A',
    packBg: '#2F5D3A',
    packText: '#FBF3E4',
    particleColors: ['#2F5D3A', '#5E936A', '#E9A21B'],
    packSizes: ['50g', '100g'],
    defaultSize: '50g',
    priceDisplay: '₹XXX', // Editable placeholder
    isPlaceholder: true,
    tasteAndUse: 'Sweet, floral aroma. Masala chai, kheer, biryanis & festive mithai.',
    origin: 'Carefully graded aromatic pods, packed fresh at Arandkhera, Kota.',
    description:
      'Naturally green, plump cardamom pods packed with fragrant dark seeds inside. No artificial colouring—just pure, sweet-spiced aroma.',
    howToUse:
      'Lightly bruise 1–2 pods before steeping in chai or folding into rice and desserts.',
    storage:
      'Store in an airtight container away from direct light to keep pods green and fragrant.',
    blinkitUrl: 'https://blinkit.com',
    imageKey: 'spiceCardamom',
    reviews: [
      {
        author: 'Aarti D.',
        city: 'Gurugram',
        text: 'Two pods transform morning chai. Placeholder review.',
      },
    ],
  },
  {
    id: 'masala-dabba-essentials',
    slug: 'masala-dabba-essentials',
    name: 'Masala Dabba Essentials',
    hindiName: 'मसाला डिब्बा कॉम्बो',
    category: 'Combos',
    featured: false,
    packType: 'pouch',
    accentColor: '#E9A21B',
    packBg: '#B3261E',
    packText: '#FBF3E4',
    particleColors: ['#E9A21B', '#B3261E', '#2F5D3A'],
    packSizes: ['Combo Pack'],
    defaultSize: 'Combo Pack',
    priceDisplay: '₹XXX', // Editable placeholder
    isPlaceholder: true,
    tasteAndUse: 'Haldi, Mirch, Dhania, Jeera & Garam Masala—your daily kitchen starter set.',
    origin: 'Traceable farm-to-kitchen bundle processed at Arandkhera Village, Kota.',
    description:
      'Everything needed to refill an Indian masala dabba in one thoughtful bundle. Great for first-time Beej kitchens and warm housewarming gifts.',
    howToUse:
      'Decant small portions into your daily masala dabba and store the remaining sealed pouches in a cool cupboard.',
    storage:
      'Keep sealed pouches in a dry, shaded pantry.',
    blinkitUrl: 'https://blinkit.com',
    imageKey: 'spiceCombo',
    reviews: [
      {
        author: 'Vikram J.',
        city: 'Kota',
        text: 'Best way to switch your whole spice box to Beej in one go. Placeholder review.',
      },
    ],
  },
];

export const getProductBySlug = (slug) =>
  productsData.find((p) => p.slug === slug);
