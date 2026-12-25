import React from 'react';
import { Link } from 'react-router-dom';
import { Trash2, Minus, Plus, ShoppingBag, ArrowRight } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatINR } from '../data/products';
import { Breadcrumbs } from '../components/Breadcrumbs';

export const CartPage: React.FC = () => {
  const { cart, removeFromCart, updateCartQuantity, cartSubtotal } = useStore();

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8 min-h-[70vh]">
      <Breadcrumbs items={[{ label: 'Shopping Bag' }]} />

      <h1 className="mt-2 font-serif text-3xl sm:text-4xl font-bold text-[#292626]">
        Your Shopping Bag
      </h1>

      {cart.length === 0 ? (
        <div className="mt-10 rounded-2xl border border-[#EDE2D2] bg-white p-12 text-center shadow-xs">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#EDE2D2]/60 text-[#681B2B]">
            <ShoppingBag className="h-8 w-8" />
          </div>
          <h2 className="mt-4 font-serif text-2xl font-bold text-[#292626]">
            Your shopping bag is currently empty
          </h2>
          <p className="mt-2 text-sm text-[#5C5552]">
            Explore our Men&rsquo;s, Women&rsquo;s, Kids&rsquo;, and Sarees collections to add sample items.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link
              to="/collection/sarees"
              className="rounded-lg bg-[#681B2B] px-6 py-3 text-sm font-semibold text-[#FFF9F0] hover:bg-[#4E121F]"
            >
              Explore Sarees
            </Link>
            <Link
              to="/"
              className="rounded-lg border border-[#C8A45D] px-6 py-3 text-sm font-semibold text-[#292626] hover:bg-[#EDE2D2]/60"
            >
              Continue Shopping
            </Link>
          </div>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-3 pb-16">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {cart.map((item) => (
              <div
                key={`${item.product.id}-${item.selectedColor}-${item.selectedSize || 'nosize'}`}
                className="flex flex-col sm:flex-row gap-4 rounded-2xl border border-[#EDE2D2] bg-white p-4 shadow-xs"
              >
                <Link to={`/product/${item.product.id}`} className="shrink-0">
                  <img
                    src={item.product.image}
                    alt={item.product.name}
                    className="h-32 w-24 rounded-xl object-cover object-top bg-[#EDE2D2]"
                  />
                </Link>

                <div className="flex flex-1 flex-col justify-between">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-[#C8A45D]">
                        {item.product.sareeCategory || item.product.subcategory}
                      </p>
                      <Link
                        to={`/product/${item.product.id}`}
                        className="font-serif text-lg font-bold text-[#292626] hover:text-[#681B2B]"
                      >
                        {item.product.name}
                      </Link>
                      <div className="mt-1 flex flex-wrap gap-3 text-xs text-[#5C5552]">
                        <span>Color: {item.selectedColor}</span>
                        {item.selectedSize && <span>Size: {item.selectedSize}</span>}
                      </div>
                    </div>
                    <p className="text-base font-bold text-[#681B2B]">
                      {formatINR(item.product.price * item.quantity)}
                    </p>
                  </div>

                  <div className="mt-4 flex items-center justify-between">
                    <div className="flex items-center rounded-lg border border-[#EDE2D2]">
                      <button
                        type="button"
                        onClick={() =>
                          updateCartQuantity(
                            item.product.id,
                            item.selectedColor,
                            item.selectedSize,
                            item.quantity - 1
                          )
                        }
                        aria-label="Decrease quantity"
                        className="p-2 text-[#292626] hover:bg-[#EDE2D2]/50"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="w-8 text-center text-xs font-semibold">{item.quantity}</span>
                      <button
                        type="button"
                        onClick={() =>
                          updateCartQuantity(
                            item.product.id,
                            item.selectedColor,
                            item.selectedSize,
                            item.quantity + 1
                          )
                        }
                        aria-label="Increase quantity"
                        className="p-2 text-[#292626] hover:bg-[#EDE2D2]/50"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        removeFromCart(item.product.id, item.selectedColor, item.selectedSize)
                      }
                      className="inline-flex items-center gap-1 text-xs font-medium text-[#5C5552] hover:text-[#681B2B]"
                    >
                      <Trash2 className="h-4 w-4" />
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Order Summary */}
          <div className="h-fit rounded-2xl border border-[#C8A45D]/40 bg-white p-6 shadow-sm">
            <h2 className="font-serif text-2xl font-bold text-[#292626]">Sample Order Summary</h2>
            <div className="mt-4 space-y-3 border-b border-[#EDE2D2] pb-4 text-sm">
              <div className="flex justify-between">
                <span className="text-[#5C5552]">Sample Subtotal</span>
                <span className="font-semibold text-[#292626]">{formatINR(cartSubtotal)}</span>
              </div>
              <p className="text-xs text-[#5C5552]">
                Shipping charges and applicable taxes will be configured by Sitaram Fashions when live checkout is enabled.
              </p>
            </div>

            <div className="mt-4 flex justify-between items-baseline">
              <span className="text-base font-bold text-[#292626]">Total Sample Value</span>
              <span className="text-2xl font-bold text-[#681B2B]">{formatINR(cartSubtotal)}</span>
            </div>

            <Link
              to="/checkout"
              className="mt-6 flex w-full items-center justify-center gap-2 rounded-lg bg-[#681B2B] px-6 py-3.5 text-sm font-semibold text-[#FFF9F0] shadow transition-colors hover:bg-[#4E121F]"
            >
              Proceed to Checkout (Demo)
              <ArrowRight className="h-4 w-4" />
            </Link>

            <Link
              to="/"
              className="mt-3 block text-center text-xs font-semibold text-[#681B2B] hover:underline"
            >
              Continue Shopping
            </Link>
          </div>
        </div>
      )}
    </div>
  );
};
