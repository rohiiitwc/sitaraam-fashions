import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { AlertCircle, CheckCircle2, ShieldCheck } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatINR } from '../data/products';
import { Breadcrumbs } from '../components/Breadcrumbs';

export const CheckoutPage: React.FC = () => {
  const { cart, cartSubtotal } = useStore();

  const [form, setForm] = useState({
    fullName: '',
    email: '',
    mobile: '',
    address: '',
    city: '',
    state: '',
    pinCode: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [demoSubmitted, setDemoSubmitted] = useState(false);

  const validate = () => {
    const next: Record<string, string> = {};
    if (!form.fullName.trim()) next.fullName = 'Customer name is required.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()))
      next.email = 'Please enter a valid email address.';
    if (!/^\d{10}$/.test(form.mobile.trim()))
      next.mobile = 'Please enter a valid 10-digit mobile number.';
    if (!form.address.trim()) next.address = 'Delivery address is required.';
    if (!form.city.trim()) next.city = 'City is required.';
    if (!form.state.trim()) next.state = 'State is required.';
    if (!/^\d{6}$/.test(form.pinCode.trim()))
      next.pinCode = 'Please enter a valid 6-digit PIN code.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      setDemoSubmitted(true);
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8 min-h-[70vh]">
      <Breadcrumbs
        items={[
          { label: 'Shopping Bag', to: '/cart' },
          { label: 'Demonstration Checkout' },
        ]}
      />

      {/* Demonstration Notice Banner */}
      <div className="mt-2 flex items-start gap-3 rounded-xl border border-[#C8A45D] bg-[#C8A45D]/15 p-4 text-xs sm:text-sm text-[#292626]">
        <AlertCircle className="h-5 w-5 shrink-0 text-[#681B2B] mt-0.5" />
        <div>
          <p className="font-bold text-[#681B2B]">Demonstration Checkout Flow</p>
          <p className="mt-0.5 text-[#5C5552]">
            This page demonstrates the checkout form and order summary experience. No real payment is collected and no live order is placed until Sitaram Fashions connects a payment gateway and backend service.
          </p>
        </div>
      </div>

      <h1 className="mt-6 font-serif text-3xl sm:text-4xl font-bold text-[#292626]">
        Checkout Demonstration
      </h1>

      {cart.length === 0 ? (
        <div className="mt-8 rounded-2xl border border-[#EDE2D2] bg-white p-10 text-center">
          <p className="font-serif text-2xl font-bold text-[#292626]">Your bag is empty</p>
          <p className="mt-2 text-sm text-[#5C5552]">
            Add sample items to your shopping bag before previewing checkout.
          </p>
          <Link
            to="/collection/sarees"
            className="mt-5 inline-block rounded-lg bg-[#681B2B] px-6 py-3 text-sm font-semibold text-[#FFF9F0]"
          >
            Browse Sarees
          </Link>
        </div>
      ) : demoSubmitted ? (
        <div className="mt-8 rounded-2xl border border-[#C8A45D] bg-white p-8 sm:p-10 text-center shadow-sm">
          <CheckCircle2 className="mx-auto h-12 w-12 text-[#681B2B]" />
          <h2 className="mt-4 font-serif text-3xl font-bold text-[#292626]">
            Demonstration Form Validated
          </h2>
          <p className="mt-2 max-w-xl mx-auto text-sm text-[#5C5552]">
            Thank you, <strong>{form.fullName}</strong>. Your delivery details and sample order summary ({formatINR(cartSubtotal)}) have been validated in this frontend demonstration. No real order has been placed or charged.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={() => setDemoSubmitted(false)}
              className="rounded-lg border border-[#C8A45D] px-5 py-2.5 text-sm font-semibold text-[#292626] hover:bg-[#EDE2D2]/50"
            >
              Edit Details
            </button>
            <Link
              to="/"
              className="rounded-lg bg-[#681B2B] px-6 py-2.5 text-sm font-semibold text-[#FFF9F0] hover:bg-[#4E121F]"
            >
              Return to Storefront
            </Link>
          </div>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-3 pb-16">
          <form onSubmit={handleSubmit} noValidate className="lg:col-span-2 space-y-5 rounded-2xl border border-[#EDE2D2] bg-white p-6 sm:p-8 shadow-xs">
            <h2 className="font-serif text-2xl font-bold text-[#292626]">
              Customer &amp; Delivery Details (Demo)
            </h2>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label htmlFor="fullName" className="block text-xs font-semibold uppercase tracking-wider text-[#292626]">
                  Customer Name *
                </label>
                <input
                  id="fullName"
                  type="text"
                  value={form.fullName}
                  onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                  className="mt-1.5 w-full rounded-lg border border-[#EDE2D2] px-3.5 py-2.5 text-sm focus:border-[#681B2B] focus:outline-none"
                />
                {errors.fullName && <p className="mt-1 text-xs text-[#681B2B]">{errors.fullName}</p>}
              </div>

              <div>
                <label htmlFor="email" className="block text-xs font-semibold uppercase tracking-wider text-[#292626]">
                  Email *
                </label>
                <input
                  id="email"
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="mt-1.5 w-full rounded-lg border border-[#EDE2D2] px-3.5 py-2.5 text-sm focus:border-[#681B2B] focus:outline-none"
                />
                {errors.email && <p className="mt-1 text-xs text-[#681B2B]">{errors.email}</p>}
              </div>

              <div>
                <label htmlFor="mobile" className="block text-xs font-semibold uppercase tracking-wider text-[#292626]">
                  Mobile Number *
                </label>
                <input
                  id="mobile"
                  type="tel"
                  maxLength={10}
                  value={form.mobile}
                  onChange={(e) => setForm({ ...form, mobile: e.target.value })}
                  placeholder="10-digit mobile number"
                  className="mt-1.5 w-full rounded-lg border border-[#EDE2D2] px-3.5 py-2.5 text-sm focus:border-[#681B2B] focus:outline-none"
                />
                {errors.mobile && <p className="mt-1 text-xs text-[#681B2B]">{errors.mobile}</p>}
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="address" className="block text-xs font-semibold uppercase tracking-wider text-[#292626]">
                  Delivery Address *
                </label>
                <textarea
                  id="address"
                  rows={3}
                  value={form.address}
                  onChange={(e) => setForm({ ...form, address: e.target.value })}
                  className="mt-1.5 w-full rounded-lg border border-[#EDE2D2] px-3.5 py-2.5 text-sm focus:border-[#681B2B] focus:outline-none"
                />
                {errors.address && <p className="mt-1 text-xs text-[#681B2B]">{errors.address}</p>}
              </div>

              <div>
                <label htmlFor="city" className="block text-xs font-semibold uppercase tracking-wider text-[#292626]">
                  City *
                </label>
                <input
                  id="city"
                  type="text"
                  value={form.city}
                  onChange={(e) => setForm({ ...form, city: e.target.value })}
                  className="mt-1.5 w-full rounded-lg border border-[#EDE2D2] px-3.5 py-2.5 text-sm focus:border-[#681B2B] focus:outline-none"
                />
                {errors.city && <p className="mt-1 text-xs text-[#681B2B]">{errors.city}</p>}
              </div>

              <div>
                <label htmlFor="state" className="block text-xs font-semibold uppercase tracking-wider text-[#292626]">
                  State *
                </label>
                <input
                  id="state"
                  type="text"
                  value={form.state}
                  onChange={(e) => setForm({ ...form, state: e.target.value })}
                  className="mt-1.5 w-full rounded-lg border border-[#EDE2D2] px-3.5 py-2.5 text-sm focus:border-[#681B2B] focus:outline-none"
                />
                {errors.state && <p className="mt-1 text-xs text-[#681B2B]">{errors.state}</p>}
              </div>

              <div>
                <label htmlFor="pinCode" className="block text-xs font-semibold uppercase tracking-wider text-[#292626]">
                  PIN Code *
                </label>
                <input
                  id="pinCode"
                  type="text"
                  maxLength={6}
                  value={form.pinCode}
                  onChange={(e) => setForm({ ...form, pinCode: e.target.value })}
                  placeholder="6-digit PIN"
                  className="mt-1.5 w-full rounded-lg border border-[#EDE2D2] px-3.5 py-2.5 text-sm focus:border-[#681B2B] focus:outline-none"
                />
                {errors.pinCode && <p className="mt-1 text-xs text-[#681B2B]">{errors.pinCode}</p>}
              </div>
            </div>

            <button
              type="submit"
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-lg bg-[#681B2B] py-3.5 text-sm font-semibold text-[#FFF9F0] shadow transition-colors hover:bg-[#4E121F]"
            >
              <ShieldCheck className="h-4 w-4" />
              Validate Demonstration Order
            </button>
          </form>

          {/* Summary */}
          <div className="h-fit rounded-2xl border border-[#C8A45D]/40 bg-white p-6 shadow-sm">
            <h2 className="font-serif text-2xl font-bold text-[#292626]">Order Summary</h2>
            <ul className="mt-4 divide-y divide-[#EDE2D2]">
              {cart.map((item) => (
                <li
                  key={`${item.product.id}-${item.selectedColor}-${item.selectedSize || 'nosize'}`}
                  className="flex justify-between gap-3 py-3 text-xs"
                >
                  <div>
                    <p className="font-semibold text-[#292626]">
                      {item.product.name} &times; {item.quantity}
                    </p>
                    <p className="text-[#5C5552]">
                      {item.selectedColor}
                      {item.selectedSize ? ` · ${item.selectedSize}` : ''}
                    </p>
                  </div>
                  <span className="font-bold text-[#681B2B] shrink-0">
                    {formatINR(item.product.price * item.quantity)}
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-4 border-t border-[#EDE2D2] pt-4 flex justify-between items-baseline">
              <span className="text-sm font-bold text-[#292626]">Total Sample Value</span>
              <span className="text-2xl font-bold text-[#681B2B]">{formatINR(cartSubtotal)}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
