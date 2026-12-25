import React from 'react';
import { Link } from 'react-router-dom';
import { Info } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';

interface InfoPlaceholderPageProps {
  title: string;
  description: string;
}

export const InfoPlaceholderPage: React.FC<InfoPlaceholderPageProps> = ({
  title,
  description,
}) => {
  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8 min-h-[65vh]">
      <Breadcrumbs items={[{ label: title }]} />

      <div className="mt-6 rounded-2xl border border-[#C8A45D]/40 bg-white p-8 sm:p-10 shadow-xs">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#681B2B]/10 text-[#681B2B]">
            <Info className="h-5 w-5" />
          </div>
          <h1 className="font-serif text-3xl font-bold text-[#292626]">{title}</h1>
        </div>

        <p className="mt-4 text-base leading-relaxed text-[#5C5552]">{description}</p>

        <div className="mt-6 rounded-xl border border-[#EDE2D2] bg-[#FFF9F0] p-4 text-xs leading-relaxed text-[#5C5552]">
          <strong className="text-[#681B2B]">Placeholder Notice:</strong> Official business contact details, store addresses, shipping terms, return policies, and legal disclosures will be added directly by Sitaram Fashions before production launch.
        </div>

        <div className="mt-6">
          <Link
            to="/"
            className="inline-block rounded-lg bg-[#681B2B] px-5 py-2.5 text-sm font-semibold text-[#FFF9F0] hover:bg-[#4E121F]"
          >
            Back to Homepage
          </Link>
        </div>
      </div>
    </div>
  );
};
