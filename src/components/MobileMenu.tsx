import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { X, ChevronDown, ChevronRight, Search, Heart, ShoppingBag, User } from 'lucide-react';
import { COLLECTIONS } from '../data/collections';
import type { CollectionSlug } from '../types';

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenSearch: () => void;
  cartCount: number;
  wishlistCount: number;
}

export const MobileMenu: React.FC<MobileMenuProps> = ({
  isOpen,
  onClose,
  onOpenSearch,
  cartCount,
  wishlistCount,
}) => {
  const [expanded, setExpanded] = useState<CollectionSlug | null>('sarees');
  const navigate = useNavigate();

  if (!isOpen) return null;

  const handleNav = (to: string) => {
    navigate(to);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Mobile Navigation">
      <div className="fixed inset-0 bg-[#292626]/60 backdrop-blur-xs" onClick={onClose} />
      <div className="fixed inset-y-0 left-0 flex w-full max-w-xs flex-col bg-[#FFF9F0] shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#EDE2D2] px-5 py-4">
          <div>
            <span className="font-serif text-xl font-bold tracking-wide text-[#681B2B]">
              SITARAM FASHIONS
            </span>
            <p className="text-[10px] uppercase tracking-widest text-[#C8A45D]">
              Tradition in Every Thread
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close navigation menu"
            className="rounded-lg p-2 text-[#292626] hover:bg-[#EDE2D2]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Quick Search */}
        <div className="border-b border-[#EDE2D2] px-5 py-3">
          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenSearch();
            }}
            className="flex w-full items-center gap-2.5 rounded-lg border border-[#C8A45D]/40 bg-white px-3.5 py-2.5 text-sm text-[#5C5552]"
          >
            <Search className="h-4 w-4 text-[#681B2B]" />
            <span>Search sarees, kurtas, kids...</span>
          </button>
        </div>

        {/* Links */}
        <nav className="flex-1 overflow-y-auto px-4 py-4 space-y-1">
          <button
            type="button"
            onClick={() => handleNav('/')}
            className="flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-left text-sm font-semibold text-[#292626] hover:bg-[#EDE2D2]/60"
          >
            Home
          </button>

          {(['sarees', 'men', 'women', 'kids'] as CollectionSlug[]).map((slug) => {
            const col = COLLECTIONS[slug];
            const isSarees = slug === 'sarees';
            const isExp = expanded === slug;
            return (
              <div key={slug} className="rounded-lg overflow-hidden">
                <div className="flex items-center">
                  <button
                    type="button"
                    onClick={() => handleNav(`/collection/${slug}`)}
                    className={`flex-1 px-3 py-2.5 text-left text-sm font-semibold transition-colors ${
                      isSarees
                        ? 'text-[#681B2B] bg-[#C8A45D]/15 rounded-l-lg'
                        : 'text-[#292626] hover:bg-[#EDE2D2]/60'
                    }`}
                  >
                    {col.name}
                    {isSarees && (
                      <span className="ml-2 rounded-full bg-[#C8A45D] px-2 py-0.5 text-[10px] font-bold uppercase text-[#292626]">
                        Featured
                      </span>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => setExpanded(isExp ? null : slug)}
                    aria-label={`Toggle ${col.name} subcategories`}
                    className="p-2.5 text-[#5C5552] hover:text-[#681B2B]"
                  >
                    {isExp ? <ChevronDown className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
                  </button>
                </div>

                {isExp && (
                  <div className="ml-3 border-l border-[#C8A45D]/40 pl-3 py-1 space-y-1">
                    {col.subcategories.map((sub) => (
                      <button
                        key={sub.name}
                        type="button"
                        onClick={() =>
                          handleNav(`/collection/${slug}?category=${encodeURIComponent(sub.name)}`)
                        }
                        className="block w-full rounded px-2 py-1.5 text-left text-xs text-[#5C5552] hover:bg-[#EDE2D2]/50 hover:text-[#681B2B]"
                      >
                        {sub.name}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            );
          })}

          <button
            type="button"
            onClick={() => handleNav('/new-arrivals')}
            className="flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-left text-sm font-semibold text-[#292626] hover:bg-[#EDE2D2]/60"
          >
            New Arrivals
          </button>

          <button
            type="button"
            onClick={() => handleNav('/best-sellers')}
            className="flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-left text-sm font-semibold text-[#292626] hover:bg-[#EDE2D2]/60"
          >
            Best Sellers
          </button>

          <button
            type="button"
            onClick={() => handleNav('/about')}
            className="flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-left text-sm font-semibold text-[#292626] hover:bg-[#EDE2D2]/60"
          >
            About Us
          </button>
        </nav>

        {/* Bottom Actions */}
        <div className="border-t border-[#EDE2D2] bg-[#EDE2D2]/40 p-4 grid grid-cols-3 gap-2">
          <Link
            to="/wishlist"
            onClick={onClose}
            className="flex flex-col items-center gap-1 rounded-lg bg-white py-2 text-xs font-medium text-[#292626] shadow-xs"
          >
            <Heart className="h-4 w-4 text-[#681B2B]" />
            <span>Wishlist ({wishlistCount})</span>
          </Link>
          <Link
            to="/cart"
            onClick={onClose}
            className="flex flex-col items-center gap-1 rounded-lg bg-white py-2 text-xs font-medium text-[#292626] shadow-xs"
          >
            <ShoppingBag className="h-4 w-4 text-[#681B2B]" />
            <span>Bag ({cartCount})</span>
          </Link>
          <Link
            to="/account"
            onClick={onClose}
            className="flex flex-col items-center gap-1 rounded-lg bg-white py-2 text-xs font-medium text-[#292626] shadow-xs"
          >
            <User className="h-4 w-4 text-[#681B2B]" />
            <span>Account</span>
          </Link>
        </div>
      </div>
    </div>
  );
};
