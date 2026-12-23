'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { AnnouncementBar } from '@/components/announcement-bar';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { CartDrawer } from '@/components/cart-drawer';
import { SearchOverlay } from '@/components/search-overlay';
import { AgeGateModal } from '@/components/age-gate-modal';
import { Toast } from '@/components/toast';
import { useCart, CartItem } from '@/lib/cart-context';
import { CheckCircle2, ArrowRight, ArrowLeft } from 'lucide-react';

type PaymentMethodId = 'apple-pay' | 'venmo' | 'chime';

interface PaymentMethodOption {
  id: PaymentMethodId;
  label: string;
  description: string;
}

const PAYMENT_METHODS: PaymentMethodOption[] = [
  {
    id: 'apple-pay',
    label: 'Apple Pay',
    description:
      'Complete your order with Apple Pay. Payment and fulfillment instructions will follow in your confirmation email.',
  },
  {
    id: 'venmo',
    label: 'Venmo',
    description:
      'Pay via Venmo peer-to-peer transfer. Your order reference and payment details will be included on the confirmation screen.',
  },
  {
    id: 'chime',
    label: 'Chime',
    description:
      'Send payment directly with Chime. Confirmation details will be sent with your order receipt.',
  },
];

interface CompletedOrder {
  orderId: string;
  date: string;
  paymentMethodLabel: string;
  items: CartItem[];
  subtotal: number;
  discount: number;
  shipping: number;
  total: number;
  customer: {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    address: string;
    apartment: string;
    city: string;
    state: string;
    zip: string;
    notes: string;
  };
}

const inputClass =
  'w-full bg-white border border-zinc-300 rounded px-3.5 py-2.5 text-sm text-zinc-900 placeholder-zinc-400 focus:outline-none focus:border-[#B87D2B] focus:ring-1 focus:ring-[#B87D2B] transition-colors';

const labelClass = 'block text-xs font-semibold text-zinc-800 mb-1.5';

export default function CheckoutPage() {
  const {
    cart,
    subtotal,
    discount,
    total,
    couponCode,
    applyCoupon,
    removeCoupon,
    amountNeededForFreeShipping,
    minimumOrderAmount,
    amountNeededForMinimumOrder,
    meetsMinimumOrder,
    clearCart,
    showToast,
  } = useCart();

  const [showCouponField, setShowCouponField] = useState(false);
  const [couponInput, setCouponInput] = useState('');
  const [selectedPayment, setSelectedPayment] = useState<PaymentMethodId>('apple-pay');
  const [ageConfirmed, setAgeConfirmed] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [completedOrder, setCompletedOrder] = useState<CompletedOrder | null>(null);

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    apartment: '',
    city: '',
    state: '',
    zip: '',
    notes: '',
  });

  const shippingCost = cart.length === 0 ? 0 : amountNeededForFreeShipping === 0 ? 0 : 4.99;
  const grandTotal = total + shippingCost;

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (!couponInput.trim()) return;
    applyCoupon(couponInput);
    setCouponInput('');
  };

  const handleFieldChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handlePlaceOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    if (cart.length === 0) {
      setErrorMessage('Your cart is empty.');
      return;
    }

    if (!meetsMinimumOrder) {
      setErrorMessage(
        `Minimum order amount is $${minimumOrderAmount.toFixed(2)}. Add $${amountNeededForMinimumOrder.toFixed(2)} more to place your order.`
      );
      return;
    }

    if (!ageConfirmed) {
      setErrorMessage('Please confirm you are 21 years of age or older to place your order.');
      return;
    }

    const chosenMethod =
      PAYMENT_METHODS.find((m) => m.id === selectedPayment) || PAYMENT_METHODS[0];

    setSubmitting(true);

    const snapshotItems = [...cart];
    const snapshotSubtotal = subtotal;
    const snapshotDiscount = discount;
    const snapshotShipping = shippingCost;
    const snapshotTotal = grandTotal;
    const fallbackOrderId = `TC-${Math.floor(100000 + Math.random() * 900000)}`;

    let resolvedOrderId = fallbackOrderId;

    try {
      const res = await fetch('/api/order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          items: snapshotItems,
          customer: formData,
          paymentMethod: chosenMethod.label,
          couponCode,
          subtotal: snapshotSubtotal,
          discount: snapshotDiscount,
          shipping: snapshotShipping,
          total: snapshotTotal,
        }),
      });
      const data = await res.json().catch(() => null);
      if (!res.ok || !data?.success) {
        setErrorMessage(
          data?.error || 'Unable to submit your order right now. Please try again.'
        );
        return;
      }
      if (data?.orderId) {
        resolvedOrderId = data.orderId;
      }
    } catch (err) {
      console.error('Order submission failed:', err);
      setErrorMessage('Network error submitting your order. Please try again.');
      return;
    } finally {
      setSubmitting(false);
    }

    setCompletedOrder({
      orderId: resolvedOrderId,
      date: new Date().toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      }),
      paymentMethodLabel: chosenMethod.label,
      items: snapshotItems,
      subtotal: snapshotSubtotal,
      discount: snapshotDiscount,
      shipping: snapshotShipping,
      total: snapshotTotal,
      customer: { ...formData },
    });

    clearCart();
    showToast(`Order #${resolvedOrderId} received via ${chosenMethod.label}.`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-white text-zinc-900 flex flex-col">
      <AnnouncementBar />
      <Header />

      {/* Page Heading */}
      <section className="border-b border-zinc-200 bg-zinc-50 py-8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 text-xs text-zinc-500 mb-3"
          >
            <Link href="/" className="hover:text-[#B87D2B] transition-colors">
              Home
            </Link>
            <span>/</span>
            <Link href="/cart" className="hover:text-[#B87D2B] transition-colors">
              Cart
            </Link>
            <span>/</span>
            <span className="text-zinc-900 font-semibold">
              {completedOrder ? 'Order Received' : 'Checkout'}
            </span>
          </nav>

          <h1 className="text-2xl sm:text-3xl font-bold text-zinc-900 tracking-tight">
            {completedOrder ? 'Order received' : 'Checkout'}
          </h1>
        </div>
      </section>

      <main className="flex-1 max-w-6xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
        {completedOrder ? (
          <div className="max-w-3xl space-y-8">
            <div className="flex items-start gap-3 border border-emerald-200 bg-emerald-50 rounded px-5 py-4">
              <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
              <p className="text-sm text-zinc-800">
                Thank you. Your order <strong className="text-zinc-950">#{completedOrder.orderId}</strong> has been received.
              </p>
            </div>

            <dl className="grid grid-cols-2 sm:grid-cols-4 gap-6 border-y border-zinc-200 py-5 text-sm">
              <div>
                <dt className="text-xs text-zinc-500">Order number</dt>
                <dd className="font-bold text-zinc-900 mt-1 tabular-nums">
                  #{completedOrder.orderId}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-zinc-500">Date</dt>
                <dd className="font-bold text-zinc-900 mt-1">{completedOrder.date}</dd>
              </div>
              <div>
                <dt className="text-xs text-zinc-500">Total</dt>
                <dd className="font-bold text-zinc-900 mt-1 tabular-nums">
                  ${completedOrder.total.toFixed(2)}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-zinc-500">Payment method</dt>
                <dd className="font-bold text-zinc-900 mt-1">
                  {completedOrder.paymentMethodLabel}
                </dd>
              </div>
            </dl>

            <div>
              <h2 className="text-lg font-bold text-zinc-900 mb-3">Order details</h2>
              <table className="w-full text-sm border border-zinc-200 border-collapse">
                <thead>
                  <tr className="bg-zinc-50 border-b border-zinc-200 text-left text-xs font-semibold text-zinc-700">
                    <th className="py-3 px-4">Product</th>
                    <th className="py-3 px-4 text-right">Total</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-200">
                  {completedOrder.items.map((item) => (
                    <tr key={item.id}>
                      <td className="py-3 px-4 text-zinc-800">
                        {item.product.name} ({item.selectedFlavor}){' '}
                        <strong className="text-zinc-900">× {item.quantity}</strong>
                      </td>
                      <td className="py-3 px-4 text-right font-semibold tabular-nums">
                        ${(item.product.price * item.quantity).toFixed(2)}
                      </td>
                    </tr>
                  ))}
                </tbody>
                <tfoot className="bg-zinc-50 divide-y divide-zinc-200 border-t border-zinc-200 text-sm">
                  <tr>
                    <th className="py-3 px-4 text-left font-semibold text-zinc-700">Subtotal</th>
                    <td className="py-3 px-4 text-right font-semibold tabular-nums">
                      ${completedOrder.subtotal.toFixed(2)}
                    </td>
                  </tr>
                  {completedOrder.discount > 0 && (
                    <tr>
                      <th className="py-3 px-4 text-left font-semibold text-emerald-700">
                        Discount
                      </th>
                      <td className="py-3 px-4 text-right font-semibold text-emerald-700 tabular-nums">
                        -${completedOrder.discount.toFixed(2)}
                      </td>
                    </tr>
                  )}
                  <tr>
                    <th className="py-3 px-4 text-left font-semibold text-zinc-700">Shipping</th>
                    <td className="py-3 px-4 text-right font-semibold tabular-nums">
                      {completedOrder.shipping === 0
                        ? 'Free shipping'
                        : `$${completedOrder.shipping.toFixed(2)}`}
                    </td>
                  </tr>
                  <tr>
                    <th className="py-3 px-4 text-left font-bold text-zinc-900">Total</th>
                    <td className="py-3 px-4 text-right font-bold text-zinc-900 tabular-nums">
                      ${completedOrder.total.toFixed(2)}
                    </td>
                  </tr>
                </tfoot>
              </table>
            </div>

            <div className="border-t border-zinc-200 pt-6 space-y-1 text-sm text-zinc-700">
              <h2 className="text-lg font-bold text-zinc-900 mb-2">Billing address</h2>
              <p>
                {completedOrder.customer.firstName} {completedOrder.customer.lastName}
              </p>
              <p>
                {completedOrder.customer.address}
                {completedOrder.customer.apartment
                  ? `, ${completedOrder.customer.apartment}`
                  : ''}
              </p>
              <p>
                {completedOrder.customer.city}, {completedOrder.customer.state}{' '}
                {completedOrder.customer.zip}
              </p>
              <p className="pt-1 text-zinc-500">{completedOrder.customer.phone}</p>
              <p className="text-zinc-500">{completedOrder.customer.email}</p>
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <Link
                href="/shop"
                className="inline-flex items-center gap-2 bg-[#B87D2B] hover:bg-[#9F6A21] text-white font-semibold text-sm px-6 py-2.5 rounded transition-colors"
              >
                <span>Return to shop</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/shipping-policy"
                className="text-sm text-zinc-600 hover:text-[#B87D2B] underline underline-offset-4 transition-colors"
              >
                Shipping policy
              </Link>
            </div>
          </div>
        ) : cart.length === 0 ? (
          <div className="border border-zinc-200 bg-zinc-50 rounded p-10 text-center max-w-lg mx-auto space-y-4">
            <h2 className="text-xl font-bold text-zinc-900">Your cart is currently empty</h2>
            <p className="text-sm text-zinc-600">
              Add items from the shop to place an order. Minimum order is $
              {minimumOrderAmount.toFixed(2)}.
            </p>
            <Link
              href="/shop"
              className="inline-flex items-center gap-2 bg-[#B87D2B] hover:bg-[#9F6A21] text-white font-semibold text-sm px-6 py-2.5 rounded transition-colors"
            >
              <span>Return to shop</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        ) : !meetsMinimumOrder ? (
          <div className="border border-zinc-200 bg-zinc-50 rounded p-10 text-center max-w-lg mx-auto space-y-4">
            <h2 className="text-xl font-bold text-zinc-900">
              Minimum order is ${minimumOrderAmount.toFixed(2)}
            </h2>
            <p className="text-sm text-zinc-600 tabular-nums">
              Your current subtotal is <strong>${subtotal.toFixed(2)}</strong>. Add{' '}
              <strong className="text-[#B87D2B]">
                ${amountNeededForMinimumOrder.toFixed(2)}
              </strong>{' '}
              more to proceed to checkout.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
              <Link
                href="/shop"
                className="inline-flex items-center gap-2 bg-[#B87D2B] hover:bg-[#9F6A21] text-white font-semibold text-sm px-6 py-2.5 rounded transition-colors"
              >
                <span>Continue shopping</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/cart"
                className="inline-flex items-center gap-2 border border-zinc-300 bg-white hover:border-[#B87D2B] text-zinc-800 hover:text-[#B87D2B] font-semibold text-sm px-5 py-2.5 rounded transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>View cart</span>
              </Link>
            </div>
          </div>
        ) : (
          <div className="space-y-8">
            {/* Classic WooCommerce Coupon Toggle */}
            <div className="border-t-2 border-[#B87D2B] bg-zinc-50 px-5 py-3.5 text-sm text-zinc-700">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span>
                  Have a coupon?{' '}
                  <button
                    type="button"
                    onClick={() => setShowCouponField((prev) => !prev)}
                    className="text-[#B87D2B] font-semibold hover:underline"
                  >
                    {showCouponField ? 'Hide coupon field' : 'Click here to enter your code'}
                  </button>
                </span>
                {couponCode && (
                  <span className="text-xs font-semibold text-emerald-700">
                    Coupon applied: {couponCode} (-20%){' '}
                    <button
                      type="button"
                      onClick={removeCoupon}
                      className="text-zinc-600 hover:text-zinc-950 underline ml-1"
                    >
                      Remove
                    </button>
                  </span>
                )}
              </div>

              {showCouponField && !couponCode && (
                <form
                  onSubmit={handleApplyCoupon}
                  className="mt-3 pt-3 border-t border-zinc-200 flex flex-col sm:flex-row gap-2.5 max-w-md"
                >
                  <input
                    type="text"
                    value={couponInput}
                    onChange={(e) => setCouponInput(e.target.value)}
                    placeholder="Coupon code (TORCH20)"
                    className={inputClass}
                  />
                  <button
                    type="submit"
                    className="bg-zinc-900 hover:bg-[#B87D2B] text-white font-semibold text-sm px-5 py-2.5 rounded transition-colors whitespace-nowrap shrink-0"
                  >
                    Apply coupon
                  </button>
                </form>
              )}
            </div>

            {/* Classic Two-Column WooCommerce Order Form */}
            <form
              onSubmit={handlePlaceOrder}
              className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start"
            >
              {/* Left Column: Billing Details */}
              <div className="lg:col-span-7 space-y-5">
                <div className="flex items-baseline justify-between border-b border-zinc-200 pb-3">
                  <h2 className="text-xl font-bold text-zinc-900">Billing details</h2>
                  <Link
                    href="/cart"
                    className="text-xs font-semibold text-zinc-600 hover:text-[#B87D2B] underline underline-offset-4 transition-colors"
                  >
                    Edit cart
                  </Link>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="firstName" className={labelClass}>
                      First name <span className="text-rose-600">*</span>
                    </label>
                    <input
                      id="firstName"
                      name="firstName"
                      type="text"
                      required
                      autoComplete="given-name"
                      value={formData.firstName}
                      onChange={handleFieldChange}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label htmlFor="lastName" className={labelClass}>
                      Last name <span className="text-rose-600">*</span>
                    </label>
                    <input
                      id="lastName"
                      name="lastName"
                      type="text"
                      required
                      autoComplete="family-name"
                      value={formData.lastName}
                      onChange={handleFieldChange}
                      className={inputClass}
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="address" className={labelClass}>
                    Street address <span className="text-rose-600">*</span>
                  </label>
                  <input
                    id="address"
                    name="address"
                    type="text"
                    required
                    autoComplete="address-line1"
                    value={formData.address}
                    onChange={handleFieldChange}
                    placeholder="House number and street name"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label htmlFor="apartment" className={labelClass}>
                    Apartment, suite, unit, etc. (optional)
                  </label>
                  <input
                    id="apartment"
                    name="apartment"
                    type="text"
                    autoComplete="address-line2"
                    value={formData.apartment}
                    onChange={handleFieldChange}
                    placeholder="Apartment, suite, unit, etc."
                    className={inputClass}
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label htmlFor="city" className={labelClass}>
                      Town / City <span className="text-rose-600">*</span>
                    </label>
                    <input
                      id="city"
                      name="city"
                      type="text"
                      required
                      autoComplete="address-level2"
                      value={formData.city}
                      onChange={handleFieldChange}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label htmlFor="state" className={labelClass}>
                      State <span className="text-rose-600">*</span>
                    </label>
                    <input
                      id="state"
                      name="state"
                      type="text"
                      required
                      autoComplete="address-level1"
                      value={formData.state}
                      onChange={handleFieldChange}
                      placeholder="CA"
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label htmlFor="zip" className={labelClass}>
                      ZIP Code <span className="text-rose-600">*</span>
                    </label>
                    <input
                      id="zip"
                      name="zip"
                      type="text"
                      required
                      autoComplete="postal-code"
                      value={formData.zip}
                      onChange={handleFieldChange}
                      className={inputClass}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="phone" className={labelClass}>
                      Phone <span className="text-rose-600">*</span>
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      required
                      autoComplete="tel"
                      value={formData.phone}
                      onChange={handleFieldChange}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className={labelClass}>
                      Email address <span className="text-rose-600">*</span>
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      value={formData.email}
                      onChange={handleFieldChange}
                      className={inputClass}
                    />
                  </div>
                </div>

                <div className="pt-2">
                  <h3 className="text-base font-bold text-zinc-900 border-b border-zinc-200 pb-2 mb-4">
                    Additional information
                  </h3>
                  <label htmlFor="notes" className={labelClass}>
                    Order notes (optional)
                  </label>
                  <textarea
                    id="notes"
                    name="notes"
                    rows={3}
                    value={formData.notes}
                    onChange={handleFieldChange}
                    placeholder="Notes about your order, e.g. special notes for delivery."
                    className={inputClass}
                  />
                </div>
              </div>

              {/* Right Column: Your Order Table + Payment */}
              <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-24">
                <h2 className="text-xl font-bold text-zinc-900 border-b border-zinc-200 pb-3">
                  Your order
                </h2>

                <table className="w-full text-sm border border-zinc-200 border-collapse bg-white">
                  <thead>
                    <tr className="border-b border-zinc-200 bg-zinc-50 text-left text-xs font-semibold text-zinc-700">
                      <th className="py-3 px-4">Product</th>
                      <th className="py-3 px-4 text-right">Subtotal</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-200">
                    {cart.map((item) => (
                      <tr key={item.id}>
                        <td className="py-3 px-4 text-zinc-700 pr-2">
                          <span className="text-zinc-900">{item.product.name}</span>
                          <span className="text-zinc-500"> · {item.selectedFlavor}</span>{' '}
                          <strong className="text-zinc-900 whitespace-nowrap">
                            × {item.quantity}
                          </strong>
                        </td>
                        <td className="py-3 px-4 text-right font-semibold text-zinc-900 tabular-nums whitespace-nowrap align-top">
                          ${(item.product.price * item.quantity).toFixed(2)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                  <tfoot className="divide-y divide-zinc-200 border-t border-zinc-200 bg-zinc-50 text-sm">
                    <tr>
                      <th className="py-3 px-4 text-left font-semibold text-zinc-700">
                        Subtotal
                      </th>
                      <td className="py-3 px-4 text-right font-semibold text-zinc-900 tabular-nums">
                        ${subtotal.toFixed(2)}
                      </td>
                    </tr>
                    {discount > 0 && (
                      <tr>
                        <th className="py-3 px-4 text-left font-semibold text-emerald-700">
                          Coupon: {couponCode}
                        </th>
                        <td className="py-3 px-4 text-right font-semibold text-emerald-700 tabular-nums">
                          -${discount.toFixed(2)}
                        </td>
                      </tr>
                    )}
                    <tr>
                      <th className="py-3 px-4 text-left font-semibold text-zinc-700">
                        Shipping
                      </th>
                      <td className="py-3 px-4 text-right font-semibold text-zinc-900 tabular-nums">
                        {shippingCost === 0 ? 'Free shipping' : `$${shippingCost.toFixed(2)}`}
                      </td>
                    </tr>
                    <tr>
                      <th className="py-3.5 px-4 text-left font-bold text-zinc-900 text-base">
                        Total
                      </th>
                      <td className="py-3.5 px-4 text-right font-bold text-zinc-900 text-base tabular-nums">
                        ${grandTotal.toFixed(2)}
                      </td>
                    </tr>
                  </tfoot>
                </table>

                {/* Classic WooCommerce Payment Box */}
                <div className="bg-zinc-50 border border-zinc-200 rounded p-5 space-y-5">
                  <fieldset className="space-y-3">
                    <legend className="sr-only">Payment method</legend>
                    {PAYMENT_METHODS.map((method) => {
                      const isSelected = selectedPayment === method.id;
                      return (
                        <div key={method.id} className="space-y-2">
                          <label className="flex items-center gap-2.5 text-sm font-semibold text-zinc-900 cursor-pointer">
                            <input
                              type="radio"
                              name="paymentMethod"
                              value={method.id}
                              checked={isSelected}
                              onChange={() => setSelectedPayment(method.id)}
                              className="accent-[#B87D2B] w-4 h-4"
                            />
                            <span>{method.label}</span>
                          </label>
                          {isSelected && (
                            <p className="bg-white border border-zinc-200 rounded px-3.5 py-2.5 text-xs text-zinc-600 leading-relaxed">
                              {method.description}
                            </p>
                          )}
                        </div>
                      );
                    })}
                  </fieldset>

                  <div className="border-t border-zinc-200 pt-4 space-y-4">
                    <label className="flex items-start gap-2.5 text-xs text-zinc-600 cursor-pointer leading-relaxed">
                      <input
                        type="checkbox"
                        checked={ageConfirmed}
                        onChange={(e) => setAgeConfirmed(e.target.checked)}
                        className="accent-[#B87D2B] mt-0.5 w-4 h-4 shrink-0"
                      />
                      <span>
                        I confirm I am 21+ years old and agree to the{' '}
                        <Link
                          href="/shipping-policy"
                          className="text-[#B87D2B] hover:underline font-semibold"
                        >
                          shipping policy
                        </Link>
                        . Your personal data will be used to process your order.
                      </span>
                    </label>

                    {errorMessage && (
                      <p className="text-xs text-rose-700 bg-rose-50 border border-rose-200 rounded px-3.5 py-2.5 font-semibold">
                        {errorMessage}
                      </p>
                    )}

                    <button
                      type="submit"
                      disabled={submitting}
                      className="w-full bg-[#B87D2B] hover:bg-[#9F6A21] text-white font-bold text-sm py-3.5 px-6 rounded transition-colors disabled:opacity-50"
                    >
                      {submitting ? 'Placing order...' : `Place order ($${grandTotal.toFixed(2)})`}
                    </button>
                  </div>
                </div>
              </div>
            </form>
          </div>
        )}
      </main>

      <Footer />
      <CartDrawer />
      <SearchOverlay />
      <AgeGateModal />
      <Toast />
    </div>
  );
}
