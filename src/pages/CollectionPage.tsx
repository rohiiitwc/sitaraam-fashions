import React, { useEffect, useMemo, useState } from 'react';
import { useParams, useSearchParams } from 'react-router-dom';
import { SlidersHorizontal, Sparkles } from 'lucide-react';
import { COLLECTIONS, SAREE_CATEGORIES } from '../data/collections';
import { PRODUCTS } from '../data/products';
import type { CollectionSlug, FilterState, SortOption } from '../types';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { ProductCard } from '../components/ProductCard';
import { ProductFilters } from '../components/ProductFilters';

interface CollectionPageProps {
  mode?: 'collection' | 'new-arrivals' | 'best-sellers';
}

const DEFAULT_FILTERS: FilterState = {
  category: 'All',
  priceRange: [0, 7500],
  colors: [],
  sizes: [],
  occasions: [],
  fabrics: [],
  fits: [],
  ageGroups: [],
  borderStyles: [],
  patterns: [],
  sareeCategories: [],
  onlyInStock: false,
  onlyNewArrivals: false,
  onlyBestSellers: false,
};

export const CollectionPage: React.FC<CollectionPageProps> = ({ mode = 'collection' }) => {
  const { slug } = useParams<{ slug: string }>();
  const [searchParams, setSearchParams] = useSearchParams();
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [filters, setFilters] = useState<FilterState>(DEFAULT_FILTERS);

  const collectionSlug = mode === 'collection' && slug && slug in COLLECTIONS ? (slug as CollectionSlug) : undefined;
  const collectionMeta = collectionSlug ? COLLECTIONS[collectionSlug] : undefined;

  // Sync URL ?category= param into filters
  useEffect(() => {
    const catParam = searchParams.get('category');
    setFilters({
      ...DEFAULT_FILTERS,
      category: catParam || 'All',
      onlyNewArrivals: mode === 'new-arrivals',
      onlyBestSellers: mode === 'best-sellers',
    });
  }, [slug, mode, searchParams]);

  // Base products for this view
  const baseProducts = useMemo(() => {
    if (mode === 'new-arrivals') return PRODUCTS.filter((p) => p.isNewArrival);
    if (mode === 'best-sellers') return PRODUCTS.filter((p) => p.isBestSeller);
    if (collectionSlug) return PRODUCTS.filter((p) => p.collection === collectionSlug);
    return PRODUCTS;
  }, [mode, collectionSlug]);

  // Filtered + Sorted products
  const filteredProducts = useMemo(() => {
    const list = baseProducts.filter((p) => {
      if (filters.category !== 'All') {
        const matchesCat =
          p.subcategory.toLowerCase() === filters.category.toLowerCase() ||
          p.collection.toLowerCase() === filters.category.toLowerCase() ||
          (p.sareeCategory && p.sareeCategory.toLowerCase() === filters.category.toLowerCase());
        if (!matchesCat) return false;
      }

      if (p.price > filters.priceRange[1]) return false;

      if (filters.colors.length > 0) {
        const hasColor = p.colors.some((c) => filters.colors.includes(c.name));
        if (!hasColor) return false;
      }

      if (filters.sizes.length > 0) {
        const hasSize = p.sizes?.some((s) => filters.sizes.includes(s));
        if (!hasSize) return false;
      }

      if (filters.occasions.length > 0 && !filters.occasions.includes(p.occasion)) return false;
      if (filters.fabrics.length > 0 && !filters.fabrics.includes(p.fabric)) return false;
      if (filters.fits.length > 0 && (!p.fit || !filters.fits.includes(p.fit))) return false;
      if (filters.ageGroups.length > 0 && (!p.ageGroup || !filters.ageGroups.includes(p.ageGroup))) return false;
      if (filters.borderStyles.length > 0 && (!p.borderStyle || !filters.borderStyles.includes(p.borderStyle))) return false;
      if (filters.patterns.length > 0 && (!p.pattern || !filters.patterns.includes(p.pattern))) return false;
      if (filters.onlyInStock && p.availability === 'Out of Stock (Sample)') return false;
      if (filters.onlyNewArrivals && !p.isNewArrival) return false;
      if (filters.onlyBestSellers && !p.isBestSeller) return false;

      return true;
    });

    const sorted = [...list];
    switch (sortBy) {
      case 'price-asc':
        sorted.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        sorted.sort((a, b) => b.price - a.price);
        break;
      case 'newest':
        sorted.sort((a, b) => Number(Boolean(b.isNewArrival)) - Number(Boolean(a.isNewArrival)));
        break;
      case 'best-selling':
        sorted.sort((a, b) => (b.sampleReviewCount || 0) - (a.sampleReviewCount || 0));
        break;
      default:
        break;
    }
    return sorted;
  }, [baseProducts, filters, sortBy]);

  const handleReset = () => {
    setFilters({
      ...DEFAULT_FILTERS,
      onlyNewArrivals: mode === 'new-arrivals',
      onlyBestSellers: mode === 'best-sellers',
    });
    if (searchParams.has('category')) {
      setSearchParams({});
    }
  };

  const pageTitle =
    mode === 'new-arrivals'
      ? 'New Arrivals – Latest Sample Styles'
      : mode === 'best-sellers'
      ? 'Best Sellers – Popular Sample Selections'
      : collectionMeta?.pageTitle || 'All Collections';

  const pageDesc =
    mode === 'new-arrivals'
      ? 'Explore the newest additions across Men’s, Women’s, Kids’ clothing, and Sarees.'
      : mode === 'best-sellers'
      ? 'Discover our most-loved sample styles across every generation.'
      : collectionMeta?.description || 'Explore our complete family fashion catalog.';

  return (
    <div className="min-h-screen bg-[#FFF9F0]">
      {/* Collection Hero Banner */}
      <section className="relative overflow-hidden bg-[#681B2B] text-[#FFF9F0]">
        {collectionMeta && (
          <img
            src={collectionMeta.heroImage}
            alt={collectionMeta.name}
            className="absolute inset-0 h-full w-full object-cover object-top opacity-30"
          />
        )}
        <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <div className="max-w-3xl">
            {collectionSlug === 'sarees' && (
              <span className="mb-3 inline-flex items-center gap-1.5 rounded-full border border-[#C8A45D] bg-[#C8A45D]/20 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-[#DFC389]">
                <Sparkles className="h-3.5 w-3.5" />
                Signature Sarees Collection
              </span>
            )}
            <h1 className="font-serif text-3xl font-bold sm:text-4xl lg:text-5xl">{pageTitle}</h1>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#EDE2D2]">{pageDesc}</p>
          </div>
        </div>
      </section>

      {/* Dedicated Sarees Category Quick-Jump Cards */}
      {collectionSlug === 'sarees' && (
        <section className="border-b border-[#EDE2D2] bg-[#EDE2D2]/30 py-8">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
              {SAREE_CATEGORIES.map((cat) => {
                const active = filters.category === cat.title;
                return (
                  <button
                    key={cat.title}
                    type="button"
                    onClick={() =>
                      setFilters((prev) => ({
                        ...prev,
                        category: active ? 'All' : cat.title,
                      }))
                    }
                    className={`flex items-center gap-3 rounded-xl border p-3 text-left transition-all ${
                      active
                        ? 'border-[#681B2B] bg-[#681B2B] text-[#FFF9F0] shadow-md'
                        : 'border-[#C8A45D]/40 bg-white text-[#292626] hover:border-[#681B2B]'
                    }`}
                  >
                    <img
                      src={cat.image}
                      alt={cat.title}
                      className="h-14 w-12 rounded-lg object-cover object-top shrink-0"
                    />
                    <div>
                      <p className="font-serif text-base font-bold">{cat.title}</p>
                      <p className={`text-[11px] ${active ? 'text-[#DFC389]' : 'text-[#5C5552]'}`}>
                        {active ? 'Showing category' : 'Filter category'}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* Main Content */}
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[
            {
              label:
                mode === 'new-arrivals'
                  ? 'New Arrivals'
                  : mode === 'best-sellers'
                  ? 'Best Sellers'
                  : collectionMeta?.name || 'Collection',
            },
          ]}
        />

        {/* Toolbar */}
        <div className="mt-2 mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-[#EDE2D2] pb-4">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileFiltersOpen(true)}
              className="inline-flex items-center gap-2 rounded-lg border border-[#C8A45D] bg-white px-4 py-2 text-xs font-semibold text-[#292626] lg:hidden"
            >
              <SlidersHorizontal className="h-4 w-4 text-[#681B2B]" />
              Filters
            </button>
            <p className="text-sm text-[#5C5552]">
              Showing <strong className="text-[#292626]">{filteredProducts.length}</strong>{' '}
              {filteredProducts.length === 1 ? 'sample product' : 'sample products'}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <label htmlFor="sort-select" className="text-xs font-semibold text-[#5C5552]">
              Sort by:
            </label>
            <select
              id="sort-select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="rounded-lg border border-[#C8A45D]/50 bg-white px-3 py-2 text-xs font-medium text-[#292626] focus:border-[#681B2B] focus:outline-none"
            >
              <option value="featured">Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="newest">Newest Arrivals</option>
              <option value="best-selling">Best Selling (Sample)</option>
            </select>
          </div>
        </div>

        {/* Filter Sidebar + Product Grid */}
        <div className="flex gap-8 pb-16">
          <ProductFilters
            collectionSlug={collectionSlug}
            products={baseProducts}
            filters={filters}
            onChange={setFilters}
            onReset={handleReset}
            isMobileOpen={mobileFiltersOpen}
            onCloseMobile={() => setMobileFiltersOpen(false)}
          />

          <div className="flex-1">
            {filteredProducts.length === 0 ? (
              <div className="rounded-2xl border border-[#EDE2D2] bg-white p-12 text-center">
                <p className="font-serif text-2xl font-bold text-[#292626]">
                  No matching products found
                </p>
                <p className="mt-2 text-sm text-[#5C5552]">
                  Try adjusting or clearing your active filters to see more styles.
                </p>
                <button
                  type="button"
                  onClick={handleReset}
                  className="mt-5 rounded-lg bg-[#681B2B] px-5 py-2.5 text-sm font-semibold text-[#FFF9F0] hover:bg-[#4E121F]"
                >
                  Clear All Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
