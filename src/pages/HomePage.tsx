import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles } from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { SAREE_CATEGORIES } from '../data/collections';
import { ProductCard } from '../components/ProductCard';
import { NewsletterSection } from '../components/NewsletterSection';

export const HomePage: React.FC = () => {
  // 8 New Arrivals across all 4 collections
  const newArrivals = PRODUCTS.filter((p) => p.isNewArrival).slice(0, 8);
  // Best Sellers (up to 8)
  const bestSellers = PRODUCTS.filter((p) => p.isBestSeller).slice(0, 8);

  return (
    <div>
      {/* Section 3: Hero Banner */}
      <section className="relative overflow-hidden bg-[#292626] text-[#FFF9F0]">
        <div className="absolute inset-0">
          <img
            src="/images/hero-family.jpg"
            alt="Indian family dressed in traditional festive attire by Sitaram Fashions"
            className="h-full w-full object-cover object-center opacity-70"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#292626]/90 via-[#292626]/55 to-transparent" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8 lg:py-36">
          <div className="max-w-2xl animate-fade-in-up">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#C8A45D]/60 bg-[#681B2B]/80 px-3.5 py-1 text-xs font-semibold uppercase tracking-widest text-[#DFC389] backdrop-blur-xs">
              <Sparkles className="h-3.5 w-3.5" />
              Sitaram Fashions
            </span>
            <h1 className="mt-4 font-serif text-4xl font-bold leading-tight tracking-tight text-[#FFF9F0] sm:text-5xl lg:text-6xl">
              Celebrate Every Moment in Style
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#EDE2D2] sm:text-lg">
              Discover timeless ethnic elegance and contemporary fashion for the entire family.
            </p>

            <div className="mt-8 flex flex-wrap gap-3.5">
              <Link
                to="/collection/women"
                className="inline-flex items-center gap-2 rounded-lg bg-[#681B2B] px-6 py-3.5 text-sm font-semibold text-[#FFF9F0] shadow-lg transition-all hover:bg-[#85263A]"
              >
                Explore Collections
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/collection/sarees"
                className="inline-flex items-center gap-2 rounded-lg border border-[#C8A45D] bg-[#C8A45D] px-6 py-3.5 text-sm font-semibold text-[#292626] shadow-lg transition-all hover:bg-[#DFC389]"
              >
                Discover Sarees
                <Sparkles className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: Shop by Collection */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#A5833E]">
            Curated For Every Generation
          </p>
          <h2 className="mt-2 font-serif text-3xl font-bold text-[#292626] sm:text-4xl">
            Shop by Collection
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              title: 'MEN',
              desc: 'Discover everyday essentials, timeless traditional wear, and contemporary styles.',
              cta: 'Shop Men',
              to: '/collection/men',
              img: '/images/men-kurta.jpg',
            },
            {
              title: 'WOMEN',
              desc: 'Explore elegant ethnic outfits, contemporary fashion, and statement styles.',
              cta: 'Shop Women',
              to: '/collection/women',
              img: '/images/women-anarkali.jpg',
            },
            {
              title: 'KIDS',
              desc: 'Comfortable, colorful, and stylish outfits for every little celebration.',
              cta: 'Shop Kids',
              to: '/collection/kids',
              img: '/images/kids-festive.jpg',
            },
            {
              title: 'SAREES',
              desc: 'Experience the beauty of Indian sarees, from traditional silk to elegant everyday drapes.',
              cta: 'Explore Sarees',
              to: '/collection/sarees',
              img: '/images/saree-silk.jpg',
              featured: true,
            },
          ].map((item) => (
            <Link
              key={item.title}
              to={item.to}
              className={`group relative flex flex-col overflow-hidden rounded-2xl border bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${
                item.featured ? 'border-[#C8A45D] ring-1 ring-[#C8A45D]/40' : 'border-[#EDE2D2]'
              }`}
            >
              <div className="aspect-[3/4] overflow-hidden bg-[#EDE2D2]/50">
                <img
                  src={item.img}
                  alt={`${item.title} collection at Sitaram Fashions`}
                  loading="lazy"
                  className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col p-5">
                <div className="flex items-center justify-between">
                  <h3 className="font-serif text-2xl font-bold tracking-wide text-[#681B2B]">
                    {item.title}
                  </h3>
                  {item.featured && (
                    <span className="rounded-full bg-[#C8A45D]/20 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#681B2B]">
                      Signature
                    </span>
                  )}
                </div>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-[#5C5552]">{item.desc}</p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#681B2B] group-hover:text-[#A5833E] transition-colors">
                  {item.cta}
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Section 5: Featured Sarees Collection */}
      <section className="bg-[#681B2B] py-16 sm:py-20 text-[#FFF9F0]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#C8A45D]/50 px-3.5 py-1 text-xs font-semibold uppercase tracking-widest text-[#DFC389]">
              <Sparkles className="h-3.5 w-3.5" />
              Signature Heritage
            </span>
            <h2 className="mt-3 font-serif text-3xl font-bold sm:text-4xl lg:text-5xl">
              An Ode to Timeless Elegance – Sarees
            </h2>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#EDE2D2]">
              From graceful everyday drapes to magnificent festive silks, discover sarees for every occasion.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {SAREE_CATEGORIES.map((cat) => (
              <div
                key={cat.title}
                className="group flex flex-col overflow-hidden rounded-2xl border border-[#C8A45D]/40 bg-[#4E121F] shadow-lg transition-all duration-300 hover:-translate-y-1"
              >
                <div className="aspect-[3/4] overflow-hidden bg-[#292626]">
                  <img
                    src={cat.image}
                    alt={`${cat.title} – Sitaram Fashions`}
                    loading="lazy"
                    className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="font-serif text-2xl font-bold text-[#DFC389]">{cat.title}</h3>
                  <p className="mt-2 flex-1 text-xs sm:text-sm leading-relaxed text-[#EDE2D2]/90">
                    {cat.description}
                  </p>
                  <Link
                    to={`/collection/sarees?category=${encodeURIComponent(cat.title)}`}
                    className="mt-5 inline-flex items-center justify-center gap-2 rounded-lg bg-[#C8A45D] px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-[#292626] transition-colors hover:bg-[#DFC389]"
                  >
                    Shop Now
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 6: New Arrivals */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#A5833E]">
              Freshly Curated Samples
            </p>
            <h2 className="mt-1 font-serif text-3xl font-bold text-[#292626] sm:text-4xl">
              New Arrivals
            </h2>
          </div>
          <Link
            to="/new-arrivals"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#681B2B] hover:text-[#A5833E] transition-colors"
          >
            View All New Arrivals
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
          {newArrivals.map((product) => (
            <ProductCard key={product.id} product={product} badgeType="new" />
          ))}
        </div>
      </section>

      {/* Section 7: Best Sellers */}
      <section className="bg-[#EDE2D2]/40 py-14 sm:py-20 border-y border-[#EDE2D2]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#A5833E]">
                Customer Favorites (Illustrative Sample Data)
              </p>
              <h2 className="mt-1 font-serif text-3xl font-bold text-[#292626] sm:text-4xl">
                Best Sellers
              </h2>
            </div>
            <Link
              to="/best-sellers"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#681B2B] hover:text-[#A5833E] transition-colors"
            >
              View All Best Sellers
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
            {bestSellers.map((product) => (
              <ProductCard key={product.id} product={product} badgeType="bestseller" />
            ))}
          </div>
        </div>
      </section>

      {/* Section 8: Festive and Wedding Collection */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-[#292626] text-[#FFF9F0] shadow-xl">
          <img
            src="/images/festive-banner.jpg"
            alt="Festive and Wedding Collection at Sitaram Fashions"
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover opacity-55"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#292626]/95 via-[#292626]/75 to-[#681B2B]/40" />

          <div className="relative grid grid-cols-1 lg:grid-cols-2 gap-8 p-8 sm:p-12 lg:p-16 items-center">
            <div>
              <span className="inline-block rounded-full border border-[#C8A45D]/60 px-3.5 py-1 text-xs font-semibold uppercase tracking-widest text-[#DFC389]">
                Festive &amp; Wedding Edit
              </span>
              <h2 className="mt-4 font-serif text-3xl font-bold sm:text-4xl lg:text-5xl">
                Make Every Celebration Memorable
              </h2>
              <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#EDE2D2]">
                Explore beautiful outfits for weddings, festivals, family gatherings, and special occasions.
              </p>

              <ul className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs sm:text-sm text-[#FFF9F0]/90">
                <li className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#C8A45D]" />
                  Men&rsquo;s festive kurtas &amp; ethnic sets
                </li>
                <li className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#C8A45D]" />
                  Women&rsquo;s festive suits &amp; dresses
                </li>
                <li className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#C8A45D]" />
                  Designer-inspired sarees
                </li>
                <li className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#C8A45D]" />
                  Kids&rsquo; festive outfits
                </li>
              </ul>

              <div className="mt-8">
                <Link
                  to="/collection/sarees?category=Festive%20Sarees"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#C8A45D] px-6 py-3.5 text-sm font-semibold text-[#292626] shadow-lg transition-colors hover:bg-[#DFC389]"
                >
                  Explore Festive Collection
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 9: Fashion for the Entire Family */}
      <section className="mx-auto max-w-7xl px-4 pb-14 sm:px-6 sm:pb-20 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center rounded-3xl border border-[#EDE2D2] bg-white p-6 sm:p-10 shadow-xs">
          <div className="overflow-hidden rounded-2xl aspect-[16/10] bg-[#EDE2D2]">
            <img
              src="/images/hero-family.jpg"
              alt="Coordinated Indian family fashion at Sitaram Fashions"
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#A5833E]">
              Fashion for the Entire Family
            </p>
            <h2 className="mt-2 font-serif text-3xl font-bold text-[#292626] sm:text-4xl">
              Style for Every Generation
            </h2>
            <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#5C5552]">
              From everyday comfort to unforgettable celebrations, Sitaram Fashions brings fashion together for the whole family.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                to="/collection/men"
                className="rounded-lg border border-[#681B2B] px-4 py-2 text-xs font-semibold text-[#681B2B] hover:bg-[#681B2B] hover:text-[#FFF9F0] transition-colors"
              >
                Men
              </Link>
              <Link
                to="/collection/women"
                className="rounded-lg border border-[#681B2B] px-4 py-2 text-xs font-semibold text-[#681B2B] hover:bg-[#681B2B] hover:text-[#FFF9F0] transition-colors"
              >
                Women
              </Link>
              <Link
                to="/collection/kids"
                className="rounded-lg border border-[#681B2B] px-4 py-2 text-xs font-semibold text-[#681B2B] hover:bg-[#681B2B] hover:text-[#FFF9F0] transition-colors"
              >
                Kids
              </Link>
              <Link
                to="/collection/sarees"
                className="rounded-lg border border-[#C8A45D] bg-[#C8A45D]/15 px-4 py-2 text-xs font-semibold text-[#681B2B] hover:bg-[#C8A45D] hover:text-[#292626] transition-colors"
              >
                Sarees
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Section 10: Brand Story */}
      <section className="bg-[#FFF9F0] py-14 sm:py-20 border-t border-[#EDE2D2]">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#A5833E]">
            Our Philosophy
          </p>
          <h2 className="mt-2 font-serif text-3xl font-bold text-[#681B2B] sm:text-4xl">
            Welcome to Sitaram Fashions
          </h2>
          <p className="mt-5 text-base sm:text-lg leading-relaxed text-[#5C5552]">
            At Sitaram Fashions, we celebrate the beauty of clothing that brings generations together. Our collections are thoughtfully presented to bring together traditional Indian craftsmanship, timeless elegance, everyday comfort, and contemporary style. From graceful sarees and ethnic wear to modern clothing for men and kids, discover fashion for every occasion and every generation.
          </p>
          <div className="mt-7">
            <Link
              to="/about"
              className="inline-flex items-center gap-2 rounded-lg border border-[#C8A45D] px-6 py-2.5 text-sm font-semibold text-[#681B2B] hover:bg-[#C8A45D]/15 transition-colors"
            >
              Read Our Story
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Section 11: Newsletter */}
      <NewsletterSection />
    </div>
  );
};
