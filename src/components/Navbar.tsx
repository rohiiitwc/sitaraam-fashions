import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Search, Heart, ShoppingBag, User, Menu, ChevronDown, Sparkles } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { COLLECTIONS } from '../data/collections';
import type { CollectionSlug } from '../types';
import { MobileMenu } from './MobileMenu';
import { SearchModal } from './SearchModal';

export const Navbar: React.FC = () => {
  const { cartCount, wishlist } = useStore();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<CollectionSlug | null>(null);

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `text-sm font-medium transition-colors whitespace-nowrap ${
      isActive ? 'text-[#681B2B] font-semibold' : 'text-[#292626] hover:text-[#681B2B]'
    }`;

  return (
    <>
      {/* Section 1: Announcement Bar */}
      <div className="bg-[#681B2B] px-4 py-2 text-center text-xs sm:text-sm font-medium tracking-wide text-[#FFF9F0]">
        Welcome to <span className="font-semibold text-[#DFC389]">Sitaram Fashions</span> – Celebrating Style for Every Generation.
      </div>

      {/* Section 2: Sticky Main Navigation */}
      <header className="sticky top-0 z-40 border-b border-[#EDE2D2] bg-[#FFF9F0]/95 backdrop-blur-md shadow-xs">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
          {/* Mobile Menu Trigger */}
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open navigation menu"
            className="rounded-lg p-2 text-[#292626] hover:bg-[#EDE2D2] lg:hidden"
          >
            <Menu className="h-6 w-6" />
          </button>

          {/* Brand Logo */}
          <Link to="/" className="flex flex-col items-start group shrink-0">
            <span className="font-serif text-xl sm:text-2xl font-bold tracking-wider text-[#681B2B] group-hover:text-[#4E121F] transition-colors">
              SITARAM FASHIONS
            </span>
            <span className="hidden sm:block text-[10px] uppercase tracking-[0.22em] text-[#A5833E]">
              Tradition in Every Thread
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav aria-label="Main Navigation" className="hidden lg:flex items-center gap-5 xl:gap-6">
            <NavLink to="/" className={navLinkClass}>
              Home
            </NavLink>

            {(['men', 'women', 'kids'] as CollectionSlug[]).map((slug) => {
              const col = COLLECTIONS[slug];
              return (
                <div
                  key={slug}
                  className="relative"
                  onMouseEnter={() => setActiveDropdown(slug)}
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  <NavLink
                    to={`/collection/${slug}`}
                    className={({ isActive }) =>
                      `flex items-center gap-1 py-2 text-sm font-medium transition-colors ${
                        isActive ? 'text-[#681B2B] font-semibold' : 'text-[#292626] hover:text-[#681B2B]'
                      }`
                    }
                  >
                    {col.name}
                    <ChevronDown className="h-3.5 w-3.5 opacity-70" />
                  </NavLink>

                  {activeDropdown === slug && (
                    <div className="absolute left-0 top-full w-64 rounded-xl border border-[#C8A45D]/30 bg-[#FFF9F0] p-4 shadow-xl">
                      <p className="mb-2 border-b border-[#EDE2D2] pb-1.5 font-serif text-base font-bold text-[#681B2B]">
                        {col.name}&rsquo;s Collection
                      </p>
                      <ul className="space-y-1.5">
                        {col.subcategories.map((sub) => (
                          <li key={sub.name}>
                            <Link
                              to={`/collection/${slug}?category=${encodeURIComponent(sub.name)}`}
                              onClick={() => setActiveDropdown(null)}
                              className="block rounded-md px-2 py-1 text-xs font-medium text-[#292626] hover:bg-[#EDE2D2]/70 hover:text-[#681B2B]"
                            >
                              {sub.name}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              );
            })}

            {/* Prominent Gold-Accented Sarees Link with Mega-Menu */}
            <div
              className="relative"
              onMouseEnter={() => setActiveDropdown('sarees')}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <NavLink
                to="/collection/sarees"
                className={({ isActive }) =>
                  `flex items-center gap-1.5 rounded-full border border-[#C8A45D] px-3.5 py-1.5 text-sm font-semibold transition-all ${
                    isActive
                      ? 'bg-[#681B2B] text-[#FFF9F0] border-[#681B2B]'
                      : 'bg-[#C8A45D]/15 text-[#681B2B] hover:bg-[#C8A45D] hover:text-[#292626]'
                  }`
                }
              >
                <Sparkles className="h-3.5 w-3.5" />
                Sarees
                <ChevronDown className="h-3.5 w-3.5" />
              </NavLink>

              {activeDropdown === 'sarees' && (
                <div className="absolute left-1/2 -translate-x-1/2 top-full mt-1 w-72 rounded-xl border border-[#C8A45D]/50 bg-[#FFF9F0] p-4 shadow-xl">
                  <p className="mb-2 border-b border-[#EDE2D2] pb-1.5 font-serif text-base font-bold text-[#681B2B]">
                    Signature Sarees
                  </p>
                  <ul className="space-y-1.5">
                    {COLLECTIONS.sarees.subcategories.map((sub) => (
                      <li key={sub.name}>
                        <Link
                          to={`/collection/sarees?category=${encodeURIComponent(sub.name)}`}
                          onClick={() => setActiveDropdown(null)}
                          className="block rounded-md px-2.5 py-1.5 text-xs font-semibold text-[#292626] hover:bg-[#C8A45D]/20 hover:text-[#681B2B]"
                        >
                          {sub.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            <NavLink to="/new-arrivals" className={navLinkClass}>
              New Arrivals
            </NavLink>

            <NavLink to="/best-sellers" className={navLinkClass}>
              Best Sellers
            </NavLink>

            <NavLink to="/about" className={navLinkClass}>
              About Us
            </NavLink>
          </nav>

          {/* Action Icons */}
          <div className="flex items-center gap-1 sm:gap-2">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search products"
              className="rounded-full p-2 text-[#292626] hover:bg-[#EDE2D2] hover:text-[#681B2B] transition-colors"
            >
              <Search className="h-5 w-5" />
            </button>

            <Link
              to="/wishlist"
              aria-label={`Wishlist (${wishlist.length} items)`}
              className="relative rounded-full p-2 text-[#292626] hover:bg-[#EDE2D2] hover:text-[#681B2B] transition-colors"
            >
              <Heart className="h-5 w-5" />
              {wishlist.length > 0 && (
                <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-[#C8A45D] text-[10px] font-bold text-[#292626]">
                  {wishlist.length}
                </span>
              )}
            </Link>

            <Link
              to="/cart"
              aria-label={`Shopping Bag (${cartCount} items)`}
              className="relative rounded-full p-2 text-[#292626] hover:bg-[#EDE2D2] hover:text-[#681B2B] transition-colors"
            >
              <ShoppingBag className="h-5 w-5" />
              {cartCount > 0 && (
                <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-[#681B2B] text-[10px] font-bold text-[#FFF9F0]">
                  {cartCount}
                </span>
              )}
            </Link>

            <Link
              to="/account"
              aria-label="Account"
              className="hidden sm:flex rounded-full p-2 text-[#292626] hover:bg-[#EDE2D2] hover:text-[#681B2B] transition-colors"
            >
              <User className="h-5 w-5" />
            </Link>
          </div>
        </div>
      </header>

      <MobileMenu
        isOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
        onOpenSearch={() => setSearchOpen(true)}
        cartCount={cartCount}
        wishlistCount={wishlist.length}
      />

      <SearchModal isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
};
