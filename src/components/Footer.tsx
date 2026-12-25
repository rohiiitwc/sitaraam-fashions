import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail } from 'lucide-react';

export const Footer: React.FC = () => {
  const [footerEmail, setFooterEmail] = useState('');
  const [footerStatus, setFooterStatus] = useState<string | null>(null);

  const handleFooterSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = footerEmail.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setFooterStatus('Please enter a valid email address.');
      return;
    }
    setFooterStatus('Email validated (demonstration preview only).');
  };

  return (
    <footer className="bg-[#292626] text-[#EDE2D2]">
      {/* Demo Transparency Notice */}
      <div className="border-b border-[#C8A45D]/20 bg-[#4E121F] px-4 py-3 text-center text-xs text-[#FFF9F0]/90">
        Sample products and prices are displayed for demonstration purposes only. Actual product availability and pricing will be updated by Sitaram Fashions.
      </div>

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div>
            <Link to="/" className="inline-block">
              <span className="font-serif text-2xl font-bold tracking-wider text-[#FFF9F0]">
                SITARAM FASHIONS
              </span>
            </Link>
            <p className="mt-2 text-xs italic text-[#C8A45D]">
              &ldquo;Tradition in Every Thread, Style in Every Moment.&rdquo;
            </p>
            <p className="mt-3 text-xs leading-relaxed text-[#EDE2D2]/80">
              An Indian family clothing destination bringing together traditional elegance, graceful sarees, and contemporary fashion for every generation.
            </p>

            {/* Social Placeholders */}
            <div className="mt-5 flex items-center gap-3">
              <span
                title="Instagram placeholder — to be linked by Sitaram Fashions"
                aria-label="Instagram placeholder"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#C8A45D]/30 text-[#EDE2D2]/80"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </span>
              <span
                title="Facebook placeholder — to be linked by Sitaram Fashions"
                aria-label="Facebook placeholder"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#C8A45D]/30 text-[#EDE2D2]/80"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
              </span>
              <span
                title="YouTube placeholder — to be linked by Sitaram Fashions"
                aria-label="YouTube placeholder"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#C8A45D]/30 text-[#EDE2D2]/80"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
                  <path d="m10 15 5-3-5-3v6Z" />
                </svg>
              </span>
            </div>
            <p className="mt-2 text-[10px] text-[#EDE2D2]/50">
              Social links are placeholders awaiting official handles.
            </p>
          </div>

          {/* Collections & Quick Links */}
          <div>
            <h3 className="font-serif text-lg font-semibold text-[#FFF9F0]">Collections</h3>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <Link to="/collection/sarees" className="text-[#C8A45D] hover:underline">
                  Sarees Collection
                </Link>
              </li>
              <li>
                <Link to="/collection/men" className="hover:text-[#C8A45D] transition-colors">
                  Men&rsquo;s Fashion
                </Link>
              </li>
              <li>
                <Link to="/collection/women" className="hover:text-[#C8A45D] transition-colors">
                  Women&rsquo;s Fashion
                </Link>
              </li>
              <li>
                <Link to="/collection/kids" className="hover:text-[#C8A45D] transition-colors">
                  Kids&rsquo; Clothing
                </Link>
              </li>
              <li>
                <Link to="/new-arrivals" className="hover:text-[#C8A45D] transition-colors">
                  New Arrivals
                </Link>
              </li>
              <li>
                <Link to="/best-sellers" className="hover:text-[#C8A45D] transition-colors">
                  Best Sellers
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-[#C8A45D] transition-colors">
                  About Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Store Info Placeholders */}
          <div>
            <h3 className="font-serif text-lg font-semibold text-[#FFF9F0]">Customer Care &amp; Policies</h3>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <Link to="/info/contact" className="hover:text-[#C8A45D] transition-colors">
                  Contact Us (Placeholder)
                </Link>
              </li>
              <li>
                <Link to="/info/shipping" className="hover:text-[#C8A45D] transition-colors">
                  Shipping Policy (Placeholder)
                </Link>
              </li>
              <li>
                <Link to="/info/returns" className="hover:text-[#C8A45D] transition-colors">
                  Return &amp; Exchange Policy (Placeholder)
                </Link>
              </li>
              <li>
                <Link to="/info/privacy" className="hover:text-[#C8A45D] transition-colors">
                  Privacy Policy (Placeholder)
                </Link>
              </li>
              <li>
                <Link to="/info/terms" className="hover:text-[#C8A45D] transition-colors">
                  Terms &amp; Conditions (Placeholder)
                </Link>
              </li>
            </ul>
          </div>

          {/* Footer Newsletter */}
          <div>
            <h3 className="font-serif text-lg font-semibold text-[#FFF9F0]">Stay Connected</h3>
            <p className="mt-2 text-xs leading-relaxed text-[#EDE2D2]/80">
              Receive updates on new arrivals and seasonal inspiration from Sitaram Fashions.
            </p>
            <form onSubmit={handleFooterSubscribe} noValidate className="mt-4 space-y-2">
              <div className="flex rounded-lg border border-[#C8A45D]/40 bg-[#FFF9F0]/10 p-1">
                <input
                  type="email"
                  value={footerEmail}
                  onChange={(e) => {
                    setFooterEmail(e.target.value);
                    setFooterStatus(null);
                  }}
                  placeholder="Your email address"
                  aria-label="Footer newsletter email"
                  className="w-full bg-transparent px-2.5 py-1.5 text-xs text-[#FFF9F0] placeholder:text-[#EDE2D2]/50 focus:outline-none"
                />
                <button
                  type="submit"
                  aria-label="Subscribe to newsletter"
                  className="rounded-md bg-[#C8A45D] px-3 py-1.5 text-xs font-semibold text-[#292626] hover:bg-[#DFC389] transition-colors"
                >
                  <Mail className="h-3.5 w-3.5" />
                </button>
              </div>
              {footerStatus && <p className="text-[11px] text-[#DFC389]">{footerStatus}</p>}
            </form>
          </div>
        </div>

        <div className="mt-10 border-t border-[#EDE2D2]/15 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#EDE2D2]/70">
          <p>&copy; 2026 Sitaram Fashions. All rights reserved.</p>
          <p>Demonstration Storefront · All prices &amp; items are illustrative samples</p>
        </div>
      </div>
    </footer>
  );
};
