import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, X, ArrowRight } from 'lucide-react';
import { PRODUCTS, formatINR } from '../data/products';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({ isOpen, onClose }) => {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 60);
    } else {
      setQuery('');
    }
  }, [isOpen]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const trimmed = query.trim().toLowerCase();
  const results = trimmed
    ? PRODUCTS.filter(
        (p) =>
          p.name.toLowerCase().includes(trimmed) ||
          p.collection.toLowerCase().includes(trimmed) ||
          p.subcategory.toLowerCase().includes(trimmed) ||
          (p.sareeCategory && p.sareeCategory.toLowerCase().includes(trimmed)) ||
          p.description.toLowerCase().includes(trimmed) ||
          p.occasion.toLowerCase().includes(trimmed)
      )
    : [];

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-[#292626]/65 p-4 pt-16 sm:pt-24 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Search Sitaram Fashions"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-2xl overflow-hidden rounded-2xl border border-[#C8A45D]/40 bg-[#FFF9F0] shadow-2xl">
        <div className="flex items-center gap-3 border-b border-[#EDE2D2] px-4 py-3.5 sm:px-6">
          <Search className="h-5 w-5 text-[#681B2B]" />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by product, collection (Men, Women, Kids, Sarees), or occasion..."
            className="flex-1 bg-transparent text-sm sm:text-base text-[#292626] placeholder:text-[#5C5552]/70 focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="rounded-lg p-1.5 text-[#5C5552] hover:bg-[#EDE2D2] hover:text-[#292626]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto p-4 sm:p-6">
          {!trimmed ? (
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#5C5552]">
                Popular Searches
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {['Silk Saree', 'Cotton Saree', 'Kurta', 'Anarkali', 'Lehenga', 'Festive', 'Polo'].map((term) => (
                  <button
                    key={term}
                    type="button"
                    onClick={() => setQuery(term)}
                    className="rounded-full border border-[#C8A45D]/40 bg-white px-3.5 py-1.5 text-xs font-medium text-[#292626] hover:border-[#681B2B] hover:text-[#681B2B] transition-colors"
                  >
                    {term}
                  </button>
                ))}
              </div>
            </div>
          ) : results.length === 0 ? (
            <div className="py-10 text-center">
              <p className="font-serif text-xl font-semibold text-[#292626]">
                No matching items found
              </p>
              <p className="mt-1 text-sm text-[#5C5552]">
                Try searching for &ldquo;Saree&rdquo;, &ldquo;Kurta&rdquo;, &ldquo;Anarkali&rdquo;, &ldquo;Kids&rdquo;, or &ldquo;Festive&rdquo;.
              </p>
            </div>
          ) : (
            <div className="space-y-2.5">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#5C5552]">
                {results.length} {results.length === 1 ? 'Result' : 'Results'} Found
              </p>
              {results.slice(0, 8).map((product) => (
                <Link
                  key={product.id}
                  to={`/product/${product.id}`}
                  onClick={onClose}
                  className="flex items-center gap-3.5 rounded-xl border border-transparent bg-white p-2.5 hover:border-[#C8A45D]/50 transition-all"
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-16 w-12 rounded-lg object-cover object-top bg-[#EDE2D2]"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-[11px] uppercase tracking-wider text-[#C8A45D] font-semibold">
                      {product.collection} · {product.sareeCategory || product.subcategory}
                    </p>
                    <p className="truncate font-serif text-base font-semibold text-[#292626]">
                      {product.name}
                    </p>
                    <p className="text-sm font-bold text-[#681B2B]">
                      {formatINR(product.price)}{' '}
                      <span className="text-[10px] font-normal text-[#5C5552]">(Sample)</span>
                    </p>
                  </div>
                  <ArrowRight className="h-4 w-4 text-[#5C5552] shrink-0" />
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
