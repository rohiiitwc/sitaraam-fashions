import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

export interface BreadcrumbItem {
  label: string;
  to?: string;
}

export const Breadcrumbs: React.FC<{ items: BreadcrumbItem[] }> = ({ items }) => {
  return (
    <nav aria-label="Breadcrumb" className="py-3 text-xs sm:text-sm text-[#5C5552]">
      <ol className="flex flex-wrap items-center gap-1.5">
        <li>
          <Link to="/" className="hover:text-[#681B2B] transition-colors">
            Home
          </Link>
        </li>
        {items.map((item, idx) => (
          <React.Fragment key={item.label}>
            <li aria-hidden="true">
              <ChevronRight className="h-3.5 w-3.5 text-[#C8A45D]" />
            </li>
            <li>
              {item.to && idx < items.length - 1 ? (
                <Link to={item.to} className="hover:text-[#681B2B] transition-colors">
                  {item.label}
                </Link>
              ) : (
                <span className="font-medium text-[#292626]" aria-current="page">
                  {item.label}
                </span>
              )}
            </li>
          </React.Fragment>
        ))}
      </ol>
    </nav>
  );
};
