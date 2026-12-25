import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Heart, Sparkles, Users } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';

export const AboutPage: React.FC = () => {
  return (
    <div className="bg-[#FFF9F0]">
      <section className="bg-[#681B2B] py-16 text-center text-[#FFF9F0]">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#DFC389]">
            Sitaram Fashions
          </p>
          <h1 className="mt-3 font-serif text-4xl font-bold sm:text-5xl">
            The Story of Sitaram Fashions
          </h1>
          <p className="mt-3 text-sm italic text-[#EDE2D2]">
            &ldquo;Tradition in Every Thread, Style in Every Moment.&rdquo;
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: 'About Us' }]} />

        {/* Brand Introduction */}
        <section className="mt-6 grid grid-cols-1 gap-10 lg:grid-cols-2 items-center">
          <div className="overflow-hidden rounded-2xl border border-[#EDE2D2] shadow-md">
            <img
              src="/images/hero-family.jpg"
              alt="Sitaram Fashions family heritage aesthetic"
              className="w-full object-cover"
            />
          </div>
          <div className="space-y-4">
            <h2 className="font-serif text-3xl font-bold text-[#292626]">
              Where Tradition Meets Every Generation
            </h2>
            <p className="text-base leading-relaxed text-[#5C5552]">
              Sitaram Fashions celebrates the connection between tradition, fashion, and family. Our vision is to bring together clothing choices for every generation, offering inspiration across men&rsquo;s fashion, women&rsquo;s fashion, kids&rsquo; clothing, and the timeless beauty of Indian sarees.
            </p>
            <p className="text-base leading-relaxed text-[#5C5552]">
              From comfortable everyday essentials to elegant traditional and festive outfits, Sitaram Fashions represents a celebration of personal style and cultural heritage.
            </p>
          </div>
        </section>

        {/* Brand Values */}
        <section className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-3">
          {[
            {
              icon: Sparkles,
              title: 'Traditional Elegance',
              desc: 'Thoughtfully curated sarees and ethnic silhouettes inspired by India’s rich textile heritage.',
            },
            {
              icon: Users,
              title: 'Family-Oriented Style',
              desc: 'Coordinated and individual fashion for men, women, and children under one welcoming brand.',
            },
            {
              icon: Heart,
              title: 'Everyday Comfort & Poise',
              desc: 'Balancing graceful festive statements with breathable, versatile everyday essentials.',
            },
          ].map((v) => (
            <div
              key={v.title}
              className="rounded-2xl border border-[#EDE2D2] bg-white p-6 shadow-xs"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#681B2B]/10 text-[#681B2B]">
                <v.icon className="h-5 w-5" />
              </div>
              <h3 className="mt-4 font-serif text-2xl font-bold text-[#292626]">{v.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#5C5552]">{v.desc}</p>
            </div>
          ))}
        </section>

        {/* Our Four Collections */}
        <section className="mt-16 pb-16">
          <h2 className="font-serif text-3xl font-bold text-[#292626] text-center">
            Explore Our Four Collections
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { name: 'Sarees', to: '/collection/sarees', img: '/images/saree-silk.jpg' },
              { name: 'Men', to: '/collection/men', img: '/images/men-kurta.jpg' },
              { name: 'Women', to: '/collection/women', img: '/images/women-anarkali.jpg' },
              { name: 'Kids', to: '/collection/kids', img: '/images/kids-festive.jpg' },
            ].map((c) => (
              <Link
                key={c.name}
                to={c.to}
                className="group overflow-hidden rounded-2xl border border-[#EDE2D2] bg-white shadow-xs hover:shadow-md transition-all"
              >
                <div className="aspect-[3/4] overflow-hidden">
                  <img
                    src={c.img}
                    alt={c.name}
                    className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex items-center justify-between p-4">
                  <span className="font-serif text-xl font-bold text-[#681B2B]">{c.name}</span>
                  <ArrowRight className="h-4 w-4 text-[#C8A45D]" />
                </div>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};
