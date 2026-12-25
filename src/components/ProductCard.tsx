import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Eye, Heart, ShoppingBag, Star } from 'lucide-react';
import type { Product } from '../types';
import { formatINR } from '../data/products';
import { useStore } from '../context/StoreContext';

interface ProductCardProps {
  product: Product;
  badgeType?: 'new' | 'bestseller' | 'auto';
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, badgeType = 'auto' }) => {
  const { addToCart, toggleWishlist, isInWishlist, openQuickView } = useStore();
  const [selectedColor, setSelectedColor] = useState(product.colors[0]?.name || 'Default');
  const wishlisted = isInWishlist(product.id);

  const showNewBadge = badgeType === 'new' || (badgeType === 'auto' && product.isNewArrival);
  const showBestBadge = badgeType === 'bestseller' || (badgeType === 'auto' && !product.isNewArrival && product.isBestSeller);

  return (
    <article className="group relative flex flex-col overflow-hidden rounded-xl border border-[#EDE2D2] bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
      {/* Image Container */}
      <div className="relative aspect-[3/4] overflow-hidden bg-[#EDE2D2]/40">
        <Link to={`/product/${product.id}`} className="block h-full w-full">
          <img
            src={product.image}
            alt={`${product.name} – Sitaram Fashions`}
            loading="lazy"
            className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
          />
        </Link>

        {/* Badges */}
        <div className="absolute left-3 top-3 flex flex-col gap-1.5">
          {showNewBadge && (
            <span className="rounded-full bg-[#681B2B] px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-[#FFF9F0] shadow">
              New Arrival
            </span>
          )}
          {showBestBadge && (
            <span className="rounded-full bg-[#C8A45D] px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-[#292626] shadow">
              Best Seller
            </span>
          )}
        </div>

        {/* Wishlist Icon */}
        <button
          type="button"
          onClick={() => toggleWishlist(product.id)}
          aria-label={wishlisted ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`}
          className={`absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full border transition-all duration-200 ${
            wishlisted
              ? 'border-[#681B2B] bg-[#681B2B] text-[#FFF9F0]'
              : 'border-[#EDE2D2] bg-[#FFF9F0]/90 text-[#292626] hover:border-[#681B2B] hover:text-[#681B2B]'
          }`}
        >
          <Heart className={`h-4 w-4 ${wishlisted ? 'fill-current' : ''}`} />
        </button>

        {/* Hover Quick Actions */}
        <div className="absolute inset-x-3 bottom-3 flex gap-2 opacity-100 sm:opacity-0 sm:translate-y-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0">
          <button
            type="button"
            onClick={() => openQuickView(product)}
            className="flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-[#FFF9F0]/95 px-3 py-2 text-xs font-semibold text-[#292626] shadow backdrop-blur-sm transition-colors hover:bg-[#EDE2D2]"
          >
            <Eye className="h-3.5 w-3.5" />
            Quick View
          </button>
          <button
            type="button"
            onClick={() => addToCart(product, 1, selectedColor, product.sizes?.[0])}
            className="flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-[#681B2B] px-3 py-2 text-xs font-semibold text-[#FFF9F0] shadow transition-colors hover:bg-[#4E121F]"
          >
            <ShoppingBag className="h-3.5 w-3.5" />
            Add to Cart
          </button>
        </div>
      </div>

      {/* Product Info */}
      <div className="flex flex-1 flex-col p-3.5 sm:p-4">
        <div className="mb-1 flex items-center justify-between gap-2 text-[11px] uppercase tracking-wider text-[#5C5552]">
          <span className="truncate">{product.sareeCategory || product.subcategory}</span>
          {product.sampleRating && (
            <span
              className="flex items-center gap-0.5 text-[#292626] shrink-0"
              title="Illustrative sample rating"
            >
              <Star className="h-3 w-3 fill-[#C8A45D] text-[#C8A45D]" />
              {product.sampleRating.toFixed(1)}
            </span>
          )}
        </div>

        <Link
          to={`/product/${product.id}`}
          className="font-serif text-base sm:text-lg font-semibold leading-snug text-[#292626] hover:text-[#681B2B] transition-colors line-clamp-2"
        >
          {product.name}
        </Link>

        <div className="mt-auto pt-3 flex items-center justify-between gap-2">
          <div>
            <p className="text-base font-bold text-[#681B2B]">{formatINR(product.price)}</p>
            <p className="text-[10px] text-[#5C5552]">Illustrative sample price</p>
          </div>

          {/* Color Swatches */}
          <div className="flex items-center gap-1.5" role="group" aria-label="Color options">
            {product.colors.map((c) => (
              <button
                key={c.name}
                type="button"
                onClick={() => setSelectedColor(c.name)}
                title={c.name}
                aria-label={`Select color ${c.name}`}
                className={`h-4 w-4 rounded-full border transition-transform ${
                  selectedColor === c.name
                    ? 'scale-110 ring-2 ring-[#681B2B] ring-offset-1 border-white'
                    : 'border-[#292626]/20 hover:scale-105'
                }`}
                style={{ backgroundColor: c.hex }}
              />
            ))}
          </div>
        </div>
      </div>
    </article>
  );
};
