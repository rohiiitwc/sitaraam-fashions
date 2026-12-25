import React from 'react';
import { Link } from 'react-router-dom';
import { Heart } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { ProductCard } from '../components/ProductCard';

export const WishlistPage: React.FC = () => {
  const { wishlistProducts } = useStore();

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8 min-h-[70vh]">
      <Breadcrumbs items={[{ label: 'Wishlist' }]} />

      <div className="mt-2 flex items-baseline justify-between">
        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#292626]">
          Your Wishlist
        </h1>
        <span className="text-sm text-[#5C5552]">
          {wishlistProducts.length} {wishlistProducts.length === 1 ? 'item' : 'items'} saved
        </span>
      </div>

      {wishlistProducts.length === 0 ? (
        <div className="mt-10 rounded-2xl border border-[#EDE2D2] bg-white p-12 text-center shadow-xs">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#EDE2D2]/60 text-[#681B2B]">
            <Heart className="h-8 w-8" />
          </div>
          <h2 className="mt-4 font-serif text-2xl font-bold text-[#292626]">
            Your wishlist is empty
          </h2>
          <p className="mt-2 text-sm text-[#5C5552]">
            Tap the heart icon on any saree or outfit to save your favorite styles here.
          </p>
          <Link
            to="/collection/sarees"
            className="mt-6 inline-block rounded-lg bg-[#681B2B] px-6 py-3 text-sm font-semibold text-[#FFF9F0] hover:bg-[#4E121F]"
          >
            Discover Sarees
          </Link>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4 pb-16">
          {wishlistProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
};
