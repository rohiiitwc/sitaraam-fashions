import React from 'react';
import { X, RotateCcw } from 'lucide-react';
import type { CollectionSlug, FilterState, Product } from '../types';
import { COLLECTIONS } from '../data/collections';

interface ProductFiltersProps {
  collectionSlug?: CollectionSlug;
  products: Product[];
  filters: FilterState;
  onChange: (next: FilterState) => void;
  onReset: () => void;
  isMobileOpen?: boolean;
  onCloseMobile?: () => void;
}

export const ProductFilters: React.FC<ProductFiltersProps> = ({
  collectionSlug,
  products,
  filters,
  onChange,
  onReset,
  isMobileOpen = false,
  onCloseMobile,
}) => {
  const uniqueValues = <K extends keyof Product>(key: K): string[] => {
    const set = new Set<string>();
    products.forEach((p) => {
      const val = p[key];
      if (typeof val === 'string' && val) set.add(val);
    });
    return Array.from(set);
  };

  const uniqueColors = Array.from(
    new Map(products.flatMap((p) => p.colors).map((c) => [c.name, c])).values()
  );

  const uniqueSizes = Array.from(new Set(products.flatMap((p) => p.sizes || [])));
  const uniqueOccasions = uniqueValues('occasion');
  const uniqueFabrics = uniqueValues('fabric');
  const uniqueFits = uniqueValues('fit');
  const uniqueAgeGroups = uniqueValues('ageGroup');
  const uniqueBorders = uniqueValues('borderStyle');
  const uniquePatterns = uniqueValues('pattern');

  const toggleArrayValue = (key: keyof FilterState, value: string) => {
    const current = filters[key] as string[];
    const next = current.includes(value)
      ? current.filter((v) => v !== value)
      : [...current, value];
    onChange({ ...filters, [key]: next });
  };

  const subcategories = collectionSlug
    ? COLLECTIONS[collectionSlug].subcategories.map((s) => s.name)
    : ['Men', 'Women', 'Kids', 'Sarees'];

  const filterContent = (
    <div className="space-y-6">
      <div className="flex items-center justify-between border-b border-[#EDE2D2] pb-3">
        <h3 className="font-serif text-xl font-bold text-[#292626]">Filters</h3>
        <button
          type="button"
          onClick={onReset}
          className="inline-flex items-center gap-1 text-xs font-semibold text-[#681B2B] hover:text-[#A5833E]"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Clear All Filters
        </button>
      </div>

      {/* Category */}
      <div>
        <h4 className="text-xs font-bold uppercase tracking-wider text-[#292626]">Category</h4>
        <div className="mt-2.5 space-y-1.5">
          <button
            type="button"
            onClick={() => onChange({ ...filters, category: 'All' })}
            className={`block w-full rounded-md px-2.5 py-1.5 text-left text-xs font-medium transition-colors ${
              filters.category === 'All'
                ? 'bg-[#681B2B] text-[#FFF9F0]'
                : 'text-[#5C5552] hover:bg-[#EDE2D2]/60'
            }`}
          >
            All Categories
          </button>
          {subcategories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => onChange({ ...filters, category: cat })}
              className={`block w-full rounded-md px-2.5 py-1.5 text-left text-xs font-medium transition-colors ${
                filters.category === cat
                  ? 'bg-[#681B2B] text-[#FFF9F0]'
                  : 'text-[#5C5552] hover:bg-[#EDE2D2]/60'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Price Range */}
      <div>
        <div className="flex items-center justify-between">
          <h4 className="text-xs font-bold uppercase tracking-wider text-[#292626]">Max Price (Sample)</h4>
          <span className="text-xs font-semibold text-[#681B2B]">
            Up to ₹{filters.priceRange[1].toLocaleString('en-IN')}
          </span>
        </div>
        <input
          type="range"
          min={500}
          max={7500}
          step={100}
          value={filters.priceRange[1]}
          onChange={(e) =>
            onChange({ ...filters, priceRange: [0, Number(e.target.value)] })
          }
          aria-label="Maximum sample price"
          className="mt-2 w-full accent-[#681B2B]"
        />
      </div>

      {/* Quick Toggles */}
      <div className="space-y-2">
        <h4 className="text-xs font-bold uppercase tracking-wider text-[#292626]">Highlights</h4>
        <label className="flex items-center gap-2 text-xs text-[#292626] cursor-pointer">
          <input
            type="checkbox"
            checked={filters.onlyInStock}
            onChange={(e) => onChange({ ...filters, onlyInStock: e.target.checked })}
            className="rounded accent-[#681B2B]"
          />
          In Stock (Sample)
        </label>
        <label className="flex items-center gap-2 text-xs text-[#292626] cursor-pointer">
          <input
            type="checkbox"
            checked={filters.onlyNewArrivals}
            onChange={(e) => onChange({ ...filters, onlyNewArrivals: e.target.checked })}
            className="rounded accent-[#681B2B]"
          />
          New Arrivals
        </label>
        <label className="flex items-center gap-2 text-xs text-[#292626] cursor-pointer">
          <input
            type="checkbox"
            checked={filters.onlyBestSellers}
            onChange={(e) => onChange({ ...filters, onlyBestSellers: e.target.checked })}
            className="rounded accent-[#681B2B]"
          />
          Best Sellers (Sample)
        </label>
      </div>

      {/* Color Filter */}
      {uniqueColors.length > 0 && (
        <div>
          <h4 className="text-xs font-bold uppercase tracking-wider text-[#292626]">Color</h4>
          <div className="mt-2.5 flex flex-wrap gap-2">
            {uniqueColors.map((c) => {
              const active = filters.colors.includes(c.name);
              return (
                <button
                  key={c.name}
                  type="button"
                  onClick={() => toggleArrayValue('colors', c.name)}
                  className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-medium transition-colors ${
                    active
                      ? 'border-[#681B2B] bg-[#681B2B] text-[#FFF9F0]'
                      : 'border-[#EDE2D2] bg-white text-[#292626] hover:border-[#C8A45D]'
                  }`}
                >
                  <span
                    className="h-2.5 w-2.5 rounded-full border border-black/20"
                    style={{ backgroundColor: c.hex }}
                  />
                  {c.name}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Size Filter */}
      {uniqueSizes.length > 0 && (
        <div>
          <h4 className="text-xs font-bold uppercase tracking-wider text-[#292626]">Size</h4>
          <div className="mt-2.5 flex flex-wrap gap-1.5">
            {uniqueSizes.map((size) => {
              const active = filters.sizes.includes(size);
              return (
                <button
                  key={size}
                  type="button"
                  onClick={() => toggleArrayValue('sizes', size)}
                  className={`rounded-md border px-2.5 py-1 text-xs font-semibold transition-colors ${
                    active
                      ? 'border-[#681B2B] bg-[#681B2B] text-[#FFF9F0]'
                      : 'border-[#EDE2D2] bg-white text-[#292626] hover:border-[#C8A45D]'
                  }`}
                >
                  {size}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Kids Age Group */}
      {collectionSlug === 'kids' && uniqueAgeGroups.length > 0 && (
        <div>
          <h4 className="text-xs font-bold uppercase tracking-wider text-[#292626]">Age Group</h4>
          <div className="mt-2 space-y-1.5">
            {uniqueAgeGroups.map((ag) => (
              <label key={ag} className="flex items-center gap-2 text-xs text-[#292626] cursor-pointer">
                <input
                  type="checkbox"
                  checked={filters.ageGroups.includes(ag)}
                  onChange={() => toggleArrayValue('ageGroups', ag)}
                  className="accent-[#681B2B]"
                />
                {ag}
              </label>
            ))}
          </div>
        </div>
      )}

      {/* Men's Fit */}
      {collectionSlug === 'men' && uniqueFits.length > 0 && (
        <div>
          <h4 className="text-xs font-bold uppercase tracking-wider text-[#292626]">Fit</h4>
          <div className="mt-2 space-y-1.5">
            {uniqueFits.map((fit) => (
              <label key={fit} className="flex items-center gap-2 text-xs text-[#292626] cursor-pointer">
                <input
                  type="checkbox"
                  checked={filters.fits.includes(fit)}
                  onChange={() => toggleArrayValue('fits', fit)}
                  className="accent-[#681B2B]"
                />
                {fit}
              </label>
            ))}
          </div>
        </div>
      )}

      {/* Occasion */}
      {uniqueOccasions.length > 0 && (
        <div>
          <h4 className="text-xs font-bold uppercase tracking-wider text-[#292626]">Occasion</h4>
          <div className="mt-2 space-y-1.5">
            {uniqueOccasions.map((occ) => (
              <label key={occ} className="flex items-center gap-2 text-xs text-[#292626] cursor-pointer">
                <input
                  type="checkbox"
                  checked={filters.occasions.includes(occ)}
                  onChange={() => toggleArrayValue('occasions', occ)}
                  className="accent-[#681B2B]"
                />
                {occ}
              </label>
            ))}
          </div>
        </div>
      )}

      {/* Saree Border & Pattern */}
      {collectionSlug === 'sarees' && uniqueBorders.length > 0 && (
        <div>
          <h4 className="text-xs font-bold uppercase tracking-wider text-[#292626]">Border Style</h4>
          <div className="mt-2 space-y-1.5">
            {uniqueBorders.map((b) => (
              <label key={b} className="flex items-center gap-2 text-xs text-[#292626] cursor-pointer">
                <input
                  type="checkbox"
                  checked={filters.borderStyles.includes(b)}
                  onChange={() => toggleArrayValue('borderStyles', b)}
                  className="accent-[#681B2B]"
                />
                {b}
              </label>
            ))}
          </div>
        </div>
      )}

      {collectionSlug === 'sarees' && uniquePatterns.length > 0 && (
        <div>
          <h4 className="text-xs font-bold uppercase tracking-wider text-[#292626]">Pattern</h4>
          <div className="mt-2 space-y-1.5">
            {uniquePatterns.map((pt) => (
              <label key={pt} className="flex items-center gap-2 text-xs text-[#292626] cursor-pointer">
                <input
                  type="checkbox"
                  checked={filters.patterns.includes(pt)}
                  onChange={() => toggleArrayValue('patterns', pt)}
                  className="accent-[#681B2B]"
                />
                {pt}
              </label>
            ))}
          </div>
        </div>
      )}

      {/* Fabric */}
      {(collectionSlug === 'women' || collectionSlug === 'sarees') && uniqueFabrics.length > 0 && (
        <div>
          <h4 className="text-xs font-bold uppercase tracking-wider text-[#292626]">Fabric (Sample)</h4>
          <div className="mt-2 space-y-1.5 max-h-40 overflow-y-auto pr-1">
            {uniqueFabrics.map((fab) => (
              <label key={fab} className="flex items-center gap-2 text-xs text-[#292626] cursor-pointer">
                <input
                  type="checkbox"
                  checked={filters.fabrics.includes(fab)}
                  onChange={() => toggleArrayValue('fabrics', fab)}
                  className="accent-[#681B2B]"
                />
                <span className="truncate">{fab}</span>
              </label>
            ))}
          </div>
        </div>
      )}
    </div>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-64 shrink-0">
        <div className="sticky top-24 rounded-2xl border border-[#EDE2D2] bg-white p-5 shadow-xs">
          {filterContent}
        </div>
      </aside>

      {/* Mobile Drawer */}
      {isMobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Product Filters">
          <div className="fixed inset-0 bg-[#292626]/60 backdrop-blur-xs" onClick={onCloseMobile} />
          <div className="fixed inset-y-0 right-0 flex w-full max-w-xs flex-col bg-[#FFF9F0] shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#EDE2D2] px-5 py-4">
              <span className="font-serif text-lg font-bold text-[#681B2B]">Filter Products</span>
              <button
                type="button"
                onClick={onCloseMobile}
                aria-label="Close filters"
                className="rounded-lg p-1.5 text-[#292626] hover:bg-[#EDE2D2]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-5">{filterContent}</div>
            <div className="border-t border-[#EDE2D2] p-4">
              <button
                type="button"
                onClick={onCloseMobile}
                className="w-full rounded-lg bg-[#681B2B] py-3 text-sm font-semibold text-[#FFF9F0]"
              >
                Apply Filters
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
