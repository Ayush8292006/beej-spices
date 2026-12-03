// ============================================================================
// BEEJ SPICES — Centralized Image Registry
// Swap any URL here to replace stock photography with real Beej Spices photos.
// Every image uses object-fit: cover, lazy loading, blur-up, and a Masala Sand
// seed-icon fallback if a URL ever fails to load.
// ============================================================================

export const images = {
  // Hero & Atmosphere
  heroSpices: {
    url: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=1800&q=85',
    alt: 'Vibrant bowls of Indian spices including turmeric, red chilli, coriander, and whole spices',
  },

  // Farm-to-Kitchen 6-Step Pinned Story
  storyTraining: {
    url: 'https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=1400&q=80',
    alt: 'Sunlit agricultural farmland where farmers prepare soil with sustainable practices',
  },
  storyCultivation: {
    url: 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?auto=format&fit=crop&w=1400&q=80',
    alt: 'Lush green spice and crop rows thriving under careful cultivation',
  },
  storyBuyback: {
    url: 'https://images.unsplash.com/photo-1592982537447-7440770cbfc9?auto=format&fit=crop&w=1400&q=80',
    alt: 'Freshly harvested agricultural produce gathered directly from the farm',
  },
  storyKotaPlant: {
    url: 'https://images.unsplash.com/photo-1532336414038-cf19250c5757?auto=format&fit=crop&w=1400&q=80',
    alt: 'Cleanly sorted whole spices and aromatic powders prepared with care',
  },
  storyPacked: {
    url: 'https://images.unsplash.com/photo-1509358271058-acd22cc93898?auto=format&fit=crop&w=1400&q=80',
    alt: 'Assorted ground and whole Indian spices arranged cleanly for packing',
  },
  storyKitchen: {
    url: 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=1400&q=80',
    alt: 'Warm Indian home kitchen cooking with fresh aromatic spices',
  },

  // Empowering Farmers section
  farmerPortrait: {
    url: 'https://images.unsplash.com/photo-1589923188900-85dae523342b?auto=format&fit=crop&w=1400&q=80',
    alt: 'Farmer inspecting healthy green crops in a sunlit Indian field',
  },

  // Kota Processing Facility Gallery
  kotaGallery1: {
    url: 'https://images.unsplash.com/photo-1532336414038-cf19250c5757?auto=format&fit=crop&w=1200&q=80',
    alt: 'Whole dried spices being sorted for freshness and purity',
  },
  kotaGallery2: {
    url: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=1200&q=80',
    alt: 'Vibrant ground turmeric, red chilli, and coriander bowls freshly prepared',
  },
  kotaGallery3: {
    url: 'https://images.unsplash.com/photo-1509358271058-acd22cc93898?auto=format&fit=crop&w=1200&q=80',
    alt: 'Assorted whole aromatic spices ready for minimal processing',
  },

  // Where to Buy / Retail Shelf
  retailShelf: {
    url: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1400&q=80',
    alt: 'Clean retail store shelves stocked with fresh food staples and spices',
  },

  // Product detail / Spice photography
  spiceTurmeric: {
    url: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=1200&q=80',
    alt: 'Deep golden turmeric powder and vibrant Indian spices in bowls',
  },
  spiceChilli: {
    url: 'https://images.unsplash.com/photo-1583119022894-919a68a3d0e3?auto=format&fit=crop&w=1200&q=80',
    alt: 'Sun-dried vibrant red chillies and ground chilli powder',
  },
  spiceCoriander: {
    url: 'https://images.unsplash.com/photo-1615485500704-8e990f9900f7?auto=format&fit=crop&w=1200&q=80',
    alt: 'Aromatic coriander seeds and freshly milled coriander powder',
  },
  spiceCumin: {
    url: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=1200&q=80',
    alt: 'Earthy whole cumin seeds in a traditional spice bowl',
  },
  spiceGaramMasala: {
    url: 'https://images.unsplash.com/photo-1532336414038-cf19250c5757?auto=format&fit=crop&w=1200&q=80',
    alt: 'Warm whole spices blended for aromatic Garam Masala',
  },
  spiceBlackPepper: {
    url: 'https://images.unsplash.com/photo-1509358271058-acd22cc93898?auto=format&fit=crop&w=1200&q=80',
    alt: 'Bold sun-dried whole black peppercorns',
  },
  spiceCardamom: {
    url: 'https://images.unsplash.com/photo-1509358271058-acd22cc93898?auto=format&fit=crop&w=1200&q=80',
    alt: 'Fragrant green cardamom pods and whole spices',
  },
  spiceCombo: {
    url: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=1200&q=80',
    alt: 'Indian masala dabba essentials spice collection',
  },

  // Spice Guide / Recipes Teaser
  guideTadka: {
    url: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=1000&q=80',
    alt: 'Aromatic Indian curry tempered with whole spices',
  },
  guideStorage: {
    url: 'https://images.unsplash.com/photo-1509358271058-acd22cc93898?auto=format&fit=crop&w=1000&q=80',
    alt: 'Traditional Indian masala dabba spice tin filled with fresh spices',
  },
  guideRecipe: {
    url: 'https://images.unsplash.com/photo-1505253758473-96b7015fcd40?auto=format&fit=crop&w=1000&q=80',
    alt: 'Whole spices toasted for refreshing homemade masala blend',
  },
};
