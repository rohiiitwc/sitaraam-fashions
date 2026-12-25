import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { Heart, ShoppingBag, ZoomIn, X, Check, Minus, Plus, Star, Info } from 'lucide-react';
import { PRODUCTS, formatINR } from '../data/products';
import { COLLECTIONS } from '../data/collections';
import { useStore } from '../context/StoreContext';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { ProductCard } from '../components/ProductCard';

export const ProductDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { addToCart, toggleWishlist, isInWishlist, addToRecentlyViewed, recentlyViewedProducts } = useStore();

  const product = PRODUCTS.find((p) => p.id === id);

  const [selectedColor, setSelectedColor] = useState<string>('');
  const [selectedSize, setSelectedSize] = useState<string | undefined>(undefined);
  const [quantity, setQuantity] = useState(1);
  const [zoomOpen, setZoomOpen] = useState(false);

  useEffect(() => {
    if (product) {
      setSelectedColor(product.colors[0]?.name || 'Default');
      setSelectedSize(product.sizes?.[0]);
      setQuantity(1);
      addToRecentlyViewed(product.id);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [product, addToRecentlyViewed]);

  if (!product) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center">
        <h1 className="font-serif text-4xl font-bold text-[#681B2B]">Product Not Found</h1>
        <p className="mt-3 text-sm text-[#5C5552]">
          The requested item could not be found in the Sitaram Fashions sample catalog.
        </p>
        <Link
          to="/"
          className="mt-6 inline-block rounded-lg bg-[#681B2B] px-6 py-3 text-sm font-semibold text-[#FFF9F0] hover:bg-[#4E121F]"
        >
          Return to Homepage
        </Link>
      </div>
    );
  }

  const collectionMeta = COLLECTIONS[product.collection];
  const wishlisted = isInWishlist(product.id);

  const relatedProducts = PRODUCTS.filter(
    (p) => p.collection === product.collection && p.id !== product.id
  ).slice(0, 4);

  const otherRecentlyViewed = recentlyViewedProducts.filter((p) => p.id !== product.id).slice(0, 4);

  const handleBuyNowDemo = () => {
    addToCart(product, quantity, selectedColor, selectedSize);
    navigate('/checkout');
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
      <Breadcrumbs
        items={[
          { label: collectionMeta.name, to: `/collection/${product.collection}` },
          { label: product.name },
        ]}
      />

      {/* Main Product Grid */}
      <div className="mt-4 grid grid-cols-1 gap-10 lg:grid-cols-2">
        {/* Image Gallery & Zoom */}
        <div className="space-y-4">
          <div className="group relative aspect-[3/4] overflow-hidden rounded-2xl border border-[#EDE2D2] bg-white shadow-sm">
            <img
              src={product.image}
              alt={`${product.name} – Sitaram Fashions`}
              className="h-full w-full object-cover object-top"
            />
            <button
              type="button"
              onClick={() => setZoomOpen(true)}
              aria-label="Enlarge product image"
              className="absolute bottom-4 right-4 flex items-center gap-1.5 rounded-full bg-[#FFF9F0]/95 px-3.5 py-2 text-xs font-semibold text-[#292626] shadow-md backdrop-blur-xs hover:bg-[#EDE2D2] transition-colors"
            >
              <ZoomIn className="h-4 w-4 text-[#681B2B]" />
              Zoom Preview
            </button>
          </div>
        </div>

        {/* Product Info */}
        <div className="flex flex-col">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-[#C8A45D]/20 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#681B2B]">
              {product.sareeCategory || product.subcategory}
            </span>
            <span className="rounded-full border border-[#EDE2D2] bg-white px-3 py-1 text-xs font-medium text-[#5C5552]">
              {product.sampleLabel}
            </span>
          </div>

          <h1 className="mt-3 font-serif text-3xl font-bold text-[#292626] sm:text-4xl">
            {product.name}
          </h1>

          {product.sampleRating && (
            <div className="mt-2 flex items-center gap-2 text-xs text-[#5C5552]">
              <span className="flex items-center gap-1 font-semibold text-[#292626]">
                <Star className="h-4 w-4 fill-[#C8A45D] text-[#C8A45D]" />
                {product.sampleRating.toFixed(1)}
              </span>
              <span>({product.sampleReviewCount} illustrative sample reviews)</span>
            </div>
          )}

          <div className="mt-4 flex items-baseline gap-3">
            <span className="text-3xl font-bold text-[#681B2B]">{formatINR(product.price)}</span>
            <span className="text-xs text-[#5C5552]">Illustrative sample price</span>
          </div>

          <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#5C5552]">
            {product.description}
          </p>

          {/* Availability */}
          <div className="mt-4 flex items-center gap-2 text-xs font-semibold text-[#292626]">
            <Check className="h-4 w-4 text-emerald-700" />
            <span>Availability: {product.availability}</span>
          </div>

          {/* Color Selector */}
          <div className="mt-6">
            <p className="text-xs font-bold uppercase tracking-wider text-[#292626]">
              Color: <span className="font-normal text-[#5C5552]">{selectedColor}</span>
            </p>
            <div className="mt-2.5 flex flex-wrap gap-2.5">
              {product.colors.map((c) => (
                <button
                  key={c.name}
                  type="button"
                  onClick={() => setSelectedColor(c.name)}
                  aria-label={`Select color ${c.name}`}
                  className={`flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-medium transition-all ${
                    selectedColor === c.name
                      ? 'border-[#681B2B] bg-[#681B2B] text-[#FFF9F0]'
                      : 'border-[#EDE2D2] bg-white text-[#292626] hover:border-[#C8A45D]'
                  }`}
                >
                  <span
                    className="h-3.5 w-3.5 rounded-full border border-black/20"
                    style={{ backgroundColor: c.hex }}
                  />
                  {c.name}
                </button>
              ))}
            </div>
          </div>

          {/* Size Selector */}
          {product.sizes && product.sizes.length > 0 && (
            <div className="mt-6">
              <p className="text-xs font-bold uppercase tracking-wider text-[#292626]">
                Size: <span className="font-normal text-[#5C5552]">{selectedSize}</span>
              </p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    type="button"
                    onClick={() => setSelectedSize(size)}
                    className={`min-w-[3rem] rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors ${
                      selectedSize === size
                        ? 'border-[#681B2B] bg-[#681B2B] text-[#FFF9F0]'
                        : 'border-[#EDE2D2] bg-white text-[#292626] hover:border-[#C8A45D]'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Quantity & Actions */}
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <div className="flex items-center rounded-lg border border-[#C8A45D]/50 bg-white">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
                className="p-3 text-[#292626] hover:bg-[#EDE2D2]/60"
              >
                <Minus className="h-4 w-4" />
              </button>
              <span className="w-10 text-center text-sm font-semibold">{quantity}</span>
              <button
                type="button"
                onClick={() => setQuantity((q) => q + 1)}
                aria-label="Increase quantity"
                className="p-3 text-[#292626] hover:bg-[#EDE2D2]/60"
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>

            <button
              type="button"
              onClick={() => addToCart(product, quantity, selectedColor, selectedSize)}
              className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-[#681B2B] px-6 py-3.5 text-sm font-semibold text-[#FFF9F0] shadow transition-colors hover:bg-[#4E121F]"
            >
              <ShoppingBag className="h-4 w-4" />
              Add to Cart
            </button>

            <button
              type="button"
              onClick={() => toggleWishlist(product.id)}
              aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
              className={`rounded-lg border p-3.5 transition-colors ${
                wishlisted
                  ? 'border-[#681B2B] bg-[#681B2B] text-[#FFF9F0]'
                  : 'border-[#C8A45D] bg-white text-[#292626] hover:bg-[#EDE2D2]'
              }`}
            >
              <Heart className={`h-5 w-5 ${wishlisted ? 'fill-current' : ''}`} />
            </button>
          </div>

          <button
            type="button"
            onClick={handleBuyNowDemo}
            className="mt-3 w-full rounded-lg border border-[#C8A45D] bg-[#C8A45D] py-3 text-sm font-semibold text-[#292626] transition-colors hover:bg-[#DFC389]"
          >
            Buy Now (Demonstration Flow)
          </button>

          {/* Product Details Table */}
          <div className="mt-8 rounded-2xl border border-[#EDE2D2] bg-white p-5">
            <h2 className="font-serif text-xl font-bold text-[#292626]">Product Information</h2>
            <dl className="mt-3 divide-y divide-[#EDE2D2] text-xs sm:text-sm">
              <div className="flex justify-between py-2.5 gap-4">
                <dt className="font-semibold text-[#5C5552]">Fabric</dt>
                <dd className="text-right text-[#292626]">{product.fabric}</dd>
              </div>
              <div className="flex justify-between py-2.5 gap-4">
                <dt className="font-semibold text-[#5C5552]">Occasion</dt>
                <dd className="text-right text-[#292626]">{product.occasion}</dd>
              </div>
              {product.fit && (
                <div className="flex justify-between py-2.5 gap-4">
                  <dt className="font-semibold text-[#5C5552]">Fit</dt>
                  <dd className="text-right text-[#292626]">{product.fit}</dd>
                </div>
              )}
              {product.sareeDetails && (
                <>
                  <div className="flex justify-between py-2.5 gap-4">
                    <dt className="font-semibold text-[#5C5552]">Weave / Design</dt>
                    <dd className="text-right text-[#292626]">{product.sareeDetails.weaveOrDesign}</dd>
                  </div>
                  <div className="flex justify-between py-2.5 gap-4">
                    <dt className="font-semibold text-[#5C5552]">Border Details</dt>
                    <dd className="text-right text-[#292626]">{product.sareeDetails.borderDetails}</dd>
                  </div>
                  <div className="flex justify-between py-2.5 gap-4">
                    <dt className="font-semibold text-[#5C5552]">Blouse Piece</dt>
                    <dd className="text-right text-[#292626]">{product.sareeDetails.blousePiece}</dd>
                  </div>
                  <div className="flex justify-between py-2.5 gap-4">
                    <dt className="font-semibold text-[#5C5552]">Length (Sample)</dt>
                    <dd className="text-right text-[#292626]">{product.sareeDetails.lengthNote}</dd>
                  </div>
                </>
              )}
            </dl>
            <div className="mt-3 flex items-start gap-2 rounded-lg bg-[#FFF9F0] p-3 text-[11px] text-[#5C5552]">
              <Info className="h-4 w-4 shrink-0 text-[#C8A45D]" />
              <span>
                All product details, fabric notes, and prices shown above are illustrative demonstration data and will be verified by Sitaram Fashions before live launch.
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="mt-16 border-t border-[#EDE2D2] pt-12">
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#292626]">
            Related Styles
          </h2>
          <div className="mt-6 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
            {relatedProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}

      {/* Recently Viewed */}
      {otherRecentlyViewed.length > 0 && (
        <section className="mt-14 border-t border-[#EDE2D2] pt-12 pb-10">
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#292626]">
            Recently Viewed
          </h2>
          <div className="mt-6 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
            {otherRecentlyViewed.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}

      {/* Enlarged Image Modal */}
      {zoomOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#292626]/85 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-label="Enlarged product image"
          onClick={() => setZoomOpen(false)}
        >
          <button
            type="button"
            onClick={() => setZoomOpen(false)}
            aria-label="Close enlarged view"
            className="absolute right-5 top-5 rounded-full bg-[#FFF9F0] p-2.5 text-[#292626] shadow-lg"
          >
            <X className="h-5 w-5" />
          </button>
          <img
            src={product.image}
            alt={product.name}
            className="max-h-[90vh] max-w-full rounded-xl object-contain shadow-2xl"
          />
        </div>
      )}
    </div>
  );
};
