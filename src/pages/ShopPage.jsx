import React, { useState, useMemo, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, SlidersHorizontal, Sparkles } from 'lucide-react';
import {
  productsData,
  productCategories,
  packSizeFilters,
} from '../data/productsData';
import { PackMockup, SpiceCornerArt } from '../components/SpiceArtwork';
import { RevealHeading } from '../components/RevealText';
import { useCart } from '../context/CartContext';

export function ShopPage() {
  const { addToCart } = useCart();
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedSize, setSelectedSize] = useState('All Sizes');
  const [sortBy, setSortBy] = useState('featured');

  useEffect(() => {
    document.title = 'Shop Spices — BEEJ SPICES | Traceable Farm-to-Kitchen Spices';
  }, []);

  const filteredProducts = useMemo(() => {
    let list = productsData.filter((p) => {
      const matchCat = selectedCategory === 'All' || p.category === selectedCategory;
      const matchSize =
        selectedSize === 'All Sizes' || p.packSizes.includes(selectedSize);
      return matchCat && matchSize;
    });

    if (sortBy === 'name-asc') {
      list = [...list].sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortBy === 'name-desc') {
      list = [...list].sort((a, b) => b.name.localeCompare(a.name));
    } else if (sortBy === 'featured') {
      list = [...list].sort((a, b) => Number(b.featured) - Number(a.featured));
    }
    return list;
  }, [selectedCategory, selectedSize, sortBy]);

  return (
    <main className="pt-28 sm:pt-32 pb-20 bg-cream min-h-screen texture-jute relative overflow-hidden">
      <SpiceCornerArt
        type="turmeric"
        color="#2A1A12"
        className="w-48 h-48 absolute top-16 -right-6"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-2xl mb-8 sm:mb-10">
          <p className="eyebrow-label text-chilli mb-2 inline-flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5" />
            TRACEABLE SPICE SHOP
          </p>
          <RevealHeading
            as="h1"
            immediate
            lines={[
              <>Freshly processed in <em className="italic text-chilli font-medium">Kota, Rajasthan.</em></>,
            ]}
            className="heading-xl font-serif font-bold text-soil"
          />
          <p className="mt-3 text-sm sm:text-base text-soil/75">
            No added colours, no artificial flavours, minimal processing. All names, sizes, and ₹XXX prices are editable placeholders in <code className="text-xs bg-sand px-1.5 py-0.5 rounded">productsData.js</code>.
          </p>
        </div>

        {/* Filters Bar (Horizontally scrollable chip rows on mobile) */}
        <div className="space-y-3 mb-8 pb-5 border-b border-soil/10">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
            {/* Category Chips */}
            <div
              className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1"
              role="tablist"
              aria-label="Filter spices by category"
            >
              {productCategories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={selectedCategory === cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`tap-target shrink-0 px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition-all ${
                    selectedCategory === cat
                      ? 'bg-chilli text-cream shadow-sm'
                      : 'bg-sand text-soil hover:bg-sand-dark'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Sort Dropdown */}
            <div className="flex items-center gap-2 shrink-0">
              <SlidersHorizontal className="w-4 h-4 text-soil/60" />
              <label htmlFor="shop-sort" className="text-xs font-semibold text-soil/70">
                Sort:
              </label>
              <select
                id="shop-sort"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="rounded-full bg-sand border border-soil/15 px-3.5 py-2 text-xs sm:text-sm font-semibold text-soil focus:outline-none focus:border-chilli"
              >
                <option value="featured">Featured First</option>
                <option value="name-asc">Name: A to Z</option>
                <option value="name-desc">Name: Z to A</option>
              </select>
            </div>
          </div>

          {/* Pack Size Chips */}
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
            <span className="text-[11px] font-bold uppercase tracking-wider text-soil/55 shrink-0 mr-1">
              Pack Size:
            </span>
            {packSizeFilters.map((size) => (
              <button
                key={size}
                type="button"
                onClick={() => setSelectedSize(size)}
                className={`shrink-0 px-3 py-1.5 rounded-full text-xs font-semibold border transition-colors ${
                  selectedSize === size
                    ? 'bg-soil text-cream border-soil'
                    : 'bg-cream text-soil/80 border-soil/15 hover:border-soil'
                }`}
              >
                {size}
              </button>
            ))}
          </div>
        </div>

        {/* Product Grid: 2-column on mobile, 3 on tablet, 4 on desktop */}
        {filteredProducts.length === 0 ? (
          <div className="py-16 text-center rounded-3xl bg-sand/60 border border-soil/10">
            <p className="font-serif text-2xl font-bold text-soil">
              No spices match that filter
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('All');
                setSelectedSize('All Sizes');
              }}
              className="mt-4 px-5 py-2.5 rounded-full bg-turmeric text-soil font-bold text-sm"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3.5 sm:gap-6">
            {filteredProducts.map((product) => (
              <article
                key={product.id}
                className="group rounded-2xl sm:rounded-3xl bg-sand/65 border border-soil/10 p-3.5 sm:p-5 flex flex-col justify-between hover:border-chilli/35 hover:shadow-warm transition-all"
              >
                <div>
                  <div className="flex items-center justify-between gap-1 text-[10px] font-bold uppercase tracking-wider text-cardamom mb-2">
                    <span className="truncate">{product.category}</span>
                    <span className="text-soil/50 shrink-0">{product.defaultSize}</span>
                  </div>

                  <Link
                    to={`/product/${product.slug}`}
                    className="flex items-center justify-center py-3 sm:py-4"
                  >
                    <div className="transition-transform duration-300 group-hover:-translate-y-2 group-hover:-rotate-2 active:scale-95">
                      <PackMockup
                        name={product.name}
                        hindiName={product.hindiName}
                        size={product.defaultSize}
                        packBg={product.packBg}
                        packText={product.packText}
                        accentColor={product.accentColor}
                        packType={product.packType}
                        className="w-28 h-36 sm:w-36 sm:h-44"
                      />
                    </div>
                  </Link>

                  <Link
                    to={`/product/${product.slug}`}
                    className="block font-serif font-bold text-base sm:text-lg text-soil hover:text-chilli leading-snug mt-1"
                  >
                    {product.name}
                  </Link>
                  <p className="text-[11px] sm:text-xs text-soil/70 mt-1 line-clamp-2">
                    {product.tasteAndUse}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-soil/10 flex items-center justify-between gap-2">
                  <span className="font-serif font-bold text-base sm:text-lg text-chilli">
                    {product.priceDisplay}
                  </span>
                  <button
                    type="button"
                    onClick={() => addToCart(product, product.defaultSize, 1)}
                    aria-label={`Quick add ${product.name}`}
                    className="tap-target inline-flex items-center justify-center gap-1.5 px-3 sm:px-4 py-2 rounded-full bg-turmeric text-soil font-bold text-xs hover:bg-turmeric-light active:scale-95 transition-all"
                  >
                    <ShoppingBag className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">Add</span>
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
