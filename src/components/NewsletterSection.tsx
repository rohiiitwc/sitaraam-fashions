import React, { useState } from 'react';
import { Mail, CheckCircle2 } from 'lucide-react';

export const NewsletterSection: React.FC = () => {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [validatedDemo, setValidatedDemo] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!trimmed) {
      setError('Please enter your email address.');
      setValidatedDemo(false);
      return;
    }
    if (!emailRegex.test(trimmed)) {
      setError('Please enter a valid email address (for example, name@example.com).');
      setValidatedDemo(false);
      return;
    }

    setError('');
    setValidatedDemo(true);
  };

  return (
    <section className="bg-[#EDE2D2]/60 py-14 sm:py-16 border-t border-[#C8A45D]/20">
      <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
        <div className="mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-full bg-[#681B2B]/10 text-[#681B2B]">
          <Mail className="h-5 w-5" />
        </div>
        <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#292626]">
          Stay Inspired with Sitaram Fashions
        </h2>
        <p className="mt-2 text-sm sm:text-base text-[#5C5552]">
          Discover new arrivals, seasonal collections, and fashion inspiration.
        </p>

        <form onSubmit={handleSubmit} noValidate className="mt-6 mx-auto max-w-md">
          <div className="flex flex-col sm:flex-row gap-2.5">
            <label htmlFor="newsletter-email" className="sr-only">
              Email address
            </label>
            <input
              id="newsletter-email"
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (error) setError('');
                if (validatedDemo) setValidatedDemo(false);
              }}
              placeholder="Enter your email address"
              aria-invalid={Boolean(error)}
              aria-describedby={error ? 'newsletter-error' : undefined}
              className="flex-1 rounded-lg border border-[#C8A45D]/50 bg-white px-4 py-3 text-sm text-[#292626] placeholder:text-[#5C5552]/70 focus:border-[#681B2B] focus:outline-none focus:ring-2 focus:ring-[#681B2B]/20"
            />
            <button
              type="submit"
              className="rounded-lg bg-[#681B2B] px-6 py-3 text-sm font-semibold text-[#FFF9F0] transition-colors hover:bg-[#4E121F] focus:outline-none focus:ring-2 focus:ring-[#C8A45D]"
            >
              Subscribe
            </button>
          </div>

          {error && (
            <p id="newsletter-error" role="alert" className="mt-2 text-left text-xs font-medium text-[#681B2B]">
              {error}
            </p>
          )}

          {validatedDemo && (
            <div
              role="status"
              className="mt-3 flex items-start gap-2 rounded-lg border border-[#C8A45D]/50 bg-[#FFF9F0] p-3 text-left text-xs text-[#292626]"
            >
              <CheckCircle2 className="h-4 w-4 shrink-0 text-[#681B2B] mt-0.5" />
              <span>
                Email format validated for <strong>{email.trim()}</strong>. Note: This is a frontend demonstration preview—live newsletter enrollment will be activated once a backend service is connected by Sitaram Fashions.
              </span>
            </div>
          )}
        </form>
      </div>
    </section>
  );
};
