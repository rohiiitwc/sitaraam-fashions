import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { X, ShoppingBag, Heart, ExternalLink } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatINR } from '../data/products';

export const QuickViewModal: React.FC = () => {
  const { quickViewProduct, closeQuickView, addToCart, toggleWishlist, isInWishlist } = useStore();
  const dialogRef = useRef<HTMLDialogElement>(null);

  const [selectedColor, setSelectedColor] = useState<string>('');
  const [selectedSize, setSelectedSize] = useState<string | undefined>(undefined);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (quickViewProduct) {
      setSelectedColor(quickViewProduct.colors[0]?.name || 'Default');
      setSelectedSize(quickViewProduct.sizes?.[0]);
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [quickViewProduct]);

  const handleBackdropClick = (e: React.MouseEvent<HTMLDialogElement>) => {
    if (e.target === dialogRef.current) {
      closeQuickView();
    }
  };

  if (!quickViewProduct) {
    return <dialog ref={dialogRef} className="hidden" />;
  }

  const wishlisted = isInWishlist(quickViewProduct.id);

  return (
    <dialog
      ref={dialogRef}
      onClose={closeQuickView}
      onClick={handleBackdropClick}
      aria-labelledby="quickview-title"
      className="m-auto w-[92vw] max-w-3xl rounded-2xl border border-[#C8A45D]/40 bg-[#FFF9F0] p-0 text-[#292626] shadow-2xl overflow-hidden"
    >
      <div className="relative grid grid-cols-1 md:grid-cols-2">
        <button
          type="button"
          onClick={closeQuickView}
          aria-label="Close quick view"
          className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-[#FFF9F0]/90 text-[#292626] shadow hover:bg-[#EDE2D2] transition-colors"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="aspect-[3/4] md:aspect-auto md:h-full bg-[#EDE2D2]/50">
          <img
            src={quickViewProduct.image}
            alt={quickViewProduct.name}
            className="h-full w-full object-cover object-top"
          />
        </div>

        <div className="flex flex-col justify-between p-6 sm:p-7">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-[#C8A45D]">
              Sitaram Fashions · {quickViewProduct.sareeCategory || quickViewProduct.subcategory}
            </p>
            <h2 id="quickview-title" className="mt-1 font-serif text-2xl font-bold text-[#292626]">
              {quickViewProduct.name}
            </h2>

            <div className="mt-2 flex items-baseline gap-2">
              <span className="text-2xl font-bold text-[#681B2B]">{formatINR(quickViewProduct.price)}</span>
              <span className="text-xs text-[#5C5552]">(Illustrative sample price)</span>
            </div>

            <p className="mt-3 text-sm leading-relaxed text-[#5C5552]">
              {quickViewProduct.description}
            </p>

            <div className="mt-4 space-y-1 text-xs text-[#5C5552]">
              <p>
                <span className="font-semibold text-[#292626]">Fabric:</span> {quickViewProduct.fabric}
              </p>
              <p>
                <span className="font-semibold text-[#292626]">Occasion:</span> {quickViewProduct.occasion}
              </p>
              <p>
                <span className="font-semibold text-[#292626]">Availability:</span> {quickViewProduct.availability}
              </p>
            </div>

            {/* Color Selection */}
            <div className="mt-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#292626]">
                Color: <span className="font-normal text-[#5C5552]">{selectedColor}</span>
              </p>
              <div className="mt-2 flex flex-wrap gap-2">
                {quickViewProduct.colors.map((c) => (
                  <button
                    key={c.name}
                    type="button"
                    onClick={() => setSelectedColor(c.name)}
                    aria-label={`Select color ${c.name}`}
                    className={`h-7 w-7 rounded-full border transition-all ${
                      selectedColor === c.name
                        ? 'ring-2 ring-[#681B2B] ring-offset-2 border-white'
                        : 'border-[#292626]/20'
                    }`}
                    style={{ backgroundColor: c.hex }}
                  />
                ))}
              </div>
            </div>

            {/* Size Selection */}
            {quickViewProduct.sizes && quickViewProduct.sizes.length > 0 && (
              <div className="mt-5">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#292626]">
                  Size: <span className="font-normal text-[#5C5552]">{selectedSize}</span>
                </p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {quickViewProduct.sizes.map((size) => (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setSelectedSize(size)}
                      className={`rounded-md border px-3 py-1.5 text-xs font-semibold transition-colors ${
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
          </div>

          <div className="mt-6 space-y-2.5">
            <div className="flex gap-2.5">
              <button
                type="button"
                onClick={() => {
                  addToCart(quickViewProduct, 1, selectedColor, selectedSize);
                  closeQuickView();
                }}
                className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-[#681B2B] px-5 py-3 text-sm font-semibold text-[#FFF9F0] transition-colors hover:bg-[#4E121F]"
              >
                <ShoppingBag className="h-4 w-4" />
                Add to Cart
              </button>
              <button
                type="button"
                onClick={() => toggleWishlist(quickViewProduct.id)}
                aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
                className={`flex items-center justify-center rounded-lg border px-4 py-3 transition-colors ${
                  wishlisted
                    ? 'border-[#681B2B] bg-[#681B2B] text-[#FFF9F0]'
                    : 'border-[#C8A45D] bg-white text-[#292626] hover:bg-[#EDE2D2]'
                }`}
              >
                <Heart className={`h-4 w-4 ${wishlisted ? 'fill-current' : ''}`} />
              </button>
            </div>

            <Link
              to={`/product/${quickViewProduct.id}`}
              onClick={closeQuickView}
              className="flex w-full items-center justify-center gap-1.5 rounded-lg border border-[#EDE2D2] py-2.5 text-xs font-semibold text-[#292626] hover:bg-[#EDE2D2]/60 transition-colors"
            >
              View Full Product Details
              <ExternalLink className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </dialog>
  );
};
