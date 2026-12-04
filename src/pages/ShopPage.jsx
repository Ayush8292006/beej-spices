import React, { useState, useMemo, useEffect } from 'react';
import { useParams, useSearchParams, useNavigate } from 'react-router-dom';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import categoriesData from '../data/categories.json';
import productsData from '../data/products.json';
import { getPublishedProducts, getDefaultVariant } from '../utils/ecommerce';
import { usePageSeo, buildBreadcrumbSchema } from '../utils/seo';
import { ProductCard } from '../components/ProductCard';

const PACK_FILTERS = ['All Sizes', '25g', '50g', '100g', '200g', '250g', '500g', '1kg'];
const PRICE_FILTERS = [
  { id: 'all', label: 'All Prices' },
  { id: 'under-150', label: 'Under ₹150' },
  { id: '150-300', label: '₹150 – ₹300' },
  { id: 'above-300', label: 'Above ₹300' },
];

export function ShopPage() {
  const { category: routeCategory } = useParams();
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

  const initialCat = routeCategory || 'all';
  const [selectedCategory, setSelectedCategory] = useState(initialCat);
  const [selectedSize, setSelectedSize] = useState('All Sizes');
  const [selectedPrice, setSelectedPrice] = useState('all');
  const [selectedType, setSelectedType] = useState('All Types');
  const [sortBy, setSortBy] = useState('featured');
  const [query, setQuery] = useState(searchParams.get('q') || '');

  useEffect(() => {
    setSelectedCategory(routeCategory || 'all');
  }, [routeCategory]);

  useEffect(() => {
    const q = searchParams.get('q');
    if (q !== null) setQuery(q);
  }, [searchParams]);

  const activeCategoryObj = categoriesData.find((c) => c.slug === selectedCategory);

  usePageSeo({
    title: activeCategoryObj ? `${activeCategoryObj.name} — Shop` : 'Shop Traceable Spices',
    description: activeCategoryObj
      ? activeCategoryObj.description
      : 'Browse whole spices, ground spices, blended masalas, super seeds, natural honey, and healthy snacks from Beej Spices.',
    path: activeCategoryObj ? `/shop/${activeCategoryObj.slug}` : '/shop',
    jsonLd: buildBreadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: 'Shop', path: '/shop' },
      ...(activeCategoryObj
        ? [{ name: activeCategoryObj.name, path: `/shop/${activeCategoryObj.slug}` }]
        : []),
    ]),
  });

  const publishedProducts = useMemo(() => getPublishedProducts(productsData), []);

  const availableTypes = useMemo(() => {
    const set = new Set(publishedProducts.map((p) => p.type).filter(Boolean));
    return ['All Types', ...Array.from(set)];
  }, [publishedProducts]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();

    let list = publishedProducts.filter((p) => {
      if (selectedCategory !== 'all' && p.categorySlug !== selectedCategory) return false;
      if (selectedType !== 'All Types' && p.type !== selectedType) return false;
      if (
        selectedSize !== 'All Sizes' &&
        !p.variants?.some((v) => v.size.toLowerCase().includes(selectedSize.toLowerCase()))
      ) {
        return false;
      }

      const basePrice = getDefaultVariant(p).price;
      if (selectedPrice === 'under-150' && basePrice >= 150) return false;
      if (selectedPrice === '150-300' && (basePrice < 150 || basePrice > 300)) return false;
      if (selectedPrice === 'above-300' && basePrice <= 300) return false;

      if (q) {
        const hay = `${p.name} ${p.category} ${p.origin} ${p.shortNote} ${p.type}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (sortBy === 'price-asc') {
      list = [...list].sort(
        (a, b) => getDefaultVariant(a).price - getDefaultVariant(b).price
      );
    } else if (sortBy === 'price-desc') {
      list = [...list].sort(
        (a, b) => getDefaultVariant(b).price - getDefaultVariant(a).price
      );
    } else if (sortBy === 'name-asc') {
      list = [...list].sort((a, b) => a.name.localeCompare(b.name));
    } else {
      list = [...list].sort(
        (a, b) => Number(b.featured || b.bestseller) - Number(a.featured || a.bestseller)
      );
    }

    return list;
  }, [
    publishedProducts,
    selectedCategory,
    selectedType,
    selectedSize,
    selectedPrice,
    query,
    sortBy,
  ]);

  const handleCategoryChange = (slug) => {
    setSelectedCategory(slug);
    navigate(slug === 'all' ? '/shop' : `/shop/${slug}`);
  };

  const resetAll = () => {
    setSelectedCategory('all');
    setSelectedSize('All Sizes');
    setSelectedPrice('all');
    setSelectedType('All Types');
    setQuery('');
    setSearchParams({});
    navigate('/shop');
  };

  return (
    <main className="bg-ivory texture-paper min-h-screen py-10 sm:py-14">
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-2xl mb-8">
          <p className="eyebrow text-soil mb-1.5">Beej Kitchen Store</p>
          <h1 className="heading-xl font-serif text-forest">
            {activeCategoryObj ? activeCategoryObj.name : 'Shop traceable spices & naturals'}
          </h1>
          <p className="mt-2 text-sm sm:text-base text-ink-muted">
            {activeCategoryObj
              ? activeCategoryObj.description
              : 'Every product is linked to our farmer-first sourcing and processed gently with zero artificial colours.'}
          </p>
        </div>

        {/* Category Pills */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-3 mb-4">
          <button
            type="button"
            onClick={() => handleCategoryChange('all')}
            className={`tap-target shrink-0 px-4 py-2 rounded-full text-xs sm:text-sm font-semibold border transition-colors ${
              selectedCategory === 'all'
                ? 'bg-forest text-ivory border-forest'
                : 'bg-white text-ink border-forest/15 hover:border-forest/40'
            }`}
          >
            All ({publishedProducts.length})
          </button>
          {categoriesData.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => handleCategoryChange(cat.slug)}
              className={`tap-target shrink-0 px-4 py-2 rounded-full text-xs sm:text-sm font-semibold border transition-colors ${
                selectedCategory === cat.slug
                  ? 'bg-forest text-ivory border-forest'
                  : 'bg-white text-ink border-forest/15 hover:border-forest/40'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Search + Filter Controls */}
        <div className="rounded-[14px] bg-white border border-forest/10 p-4 mb-8 space-y-3 shadow-card">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
            {/* Search Input */}
            <div className="md:col-span-5 relative">
              <Search className="w-4 h-4 text-ink-subtle absolute left-3.5 top-1/2 -translate-y-1/2" aria-hidden="true" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by spice, seed, or region…"
                aria-label="Filter products by keyword"
                className="w-full rounded-full bg-ivory border border-forest/15 pl-10 pr-8 py-2 text-sm focus:outline-none focus:border-forest"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-ink-subtle hover:text-forest"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Price Filter */}
            <div className="md:col-span-2">
              <select
                aria-label="Filter by price"
                value={selectedPrice}
                onChange={(e) => setSelectedPrice(e.target.value)}
                className="w-full rounded-full bg-ivory border border-forest/15 px-3.5 py-2 text-xs sm:text-sm font-medium text-ink focus:outline-none focus:border-forest"
              >
                {PRICE_FILTERS.map((pf) => (
                  <option key={pf.id} value={pf.id}>
                    {pf.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Type Filter */}
            <div className="md:col-span-2">
              <select
                aria-label="Filter by product type"
                value={selectedType}
                onChange={(e) => setSelectedType(e.target.value)}
                className="w-full rounded-full bg-ivory border border-forest/15 px-3.5 py-2 text-xs sm:text-sm font-medium text-ink focus:outline-none focus:border-forest"
              >
                {availableTypes.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>

            {/* Sort */}
            <div className="md:col-span-3 flex items-center gap-2">
              <SlidersHorizontal className="w-4 h-4 text-ink-subtle shrink-0" aria-hidden="true" />
              <select
                aria-label="Sort products"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="w-full rounded-full bg-ivory border border-forest/15 px-3.5 py-2 text-xs sm:text-sm font-medium text-ink focus:outline-none focus:border-forest"
              >
                <option value="featured">Sort: Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="name-asc">Name: A to Z</option>
              </select>
            </div>
          </div>

          {/* Pack Size Chips */}
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pt-1">
            <span className="text-[11px] font-bold uppercase tracking-wider text-ink-subtle shrink-0">
              Pack Size:
            </span>
            {PACK_FILTERS.map((sz) => (
              <button
                key={sz}
                type="button"
                onClick={() => setSelectedSize(sz)}
                className={`shrink-0 px-3 py-1 rounded-full text-xs font-semibold border transition-colors ${
                  selectedSize === sz
                    ? 'bg-forest text-ivory border-forest'
                    : 'bg-ivory text-ink border-forest/15 hover:border-forest/40'
                }`}
              >
                {sz}
              </button>
            ))}
          </div>
        </div>

        {/* Results Count */}
        <div className="flex items-center justify-between mb-5 text-xs text-ink-muted">
          <span>
            Showing <strong className="text-forest">{filtered.length}</strong> products
          </span>
          {(selectedCategory !== 'all' ||
            selectedSize !== 'All Sizes' ||
            selectedPrice !== 'all' ||
            selectedType !== 'All Types' ||
            query) && (
            <button
              type="button"
              onClick={resetAll}
              className="font-bold text-terracotta hover:underline"
            >
              Reset all filters
            </button>
          )}
        </div>

        {/* Product Grid */}
        {filtered.length === 0 ? (
          <div className="rounded-[16px] bg-white border border-forest/10 p-12 text-center space-y-3">
            <p className="font-serif text-2xl text-forest">
              No products match those filters
            </p>
            <p className="text-sm text-ink-muted">
              Try clearing your search or choosing another pack size or category.
            </p>
            <button
              type="button"
              onClick={resetAll}
              className="tap-target mt-2 px-6 py-2.5 rounded-full bg-forest text-ivory font-bold text-sm"
            >
              View All Products
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {filtered.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
