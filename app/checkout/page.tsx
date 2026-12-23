'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { AnnouncementBar } from '@/components/announcement-bar';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { CartDrawer } from '@/components/cart-drawer';
import { SearchOverlay } from '@/components/search-overlay';
import { AgeGateModal } from '@/components/age-gate-modal';
import { Toast } from '@/components/toast';
import { useCart, CartItem } from '@/lib/cart-context';
import {
  CheckCircle2,
  Tag,
  ShieldCheck,
  Lock,
  ArrowRight,
  ArrowLeft,
  Smartphone,
  Wallet,
  Building2,
  ShoppingBag,
} from 'lucide-react';

type PaymentMethodId = 'apple-pay' | 'venmo' | 'chime';

interface PaymentMethodOption {
  id: PaymentMethodId;
  label: string;
  badge: string;
  description: string;
  icon: typeof Smartphone;
}

const PAYMENT_METHODS: PaymentMethodOption[] = [
  {
    id: 'apple-pay',
    label: 'Apple Pay',
    badge: 'Instant Mobile',
    description:
      'Select Apple Pay to complete your order quickly. Confirmation and fulfillment instructions will be provided immediately after placing your order.',
    icon: Smartphone,
  },
  {
    id: 'venmo',
    label: 'Venmo',
    badge: 'Fast Transfer',
    description:
      'Select Venmo for fast peer-to-peer order checkout. Your order reference and next steps will appear on the confirmation screen.',
    icon: Wallet,
  },
  {
    id: 'chime',
    label: 'Chime',
    badge: 'Direct Pay',
    description:
      'Select Chime to place your order directly without entering card details here. Confirmation details will be sent with your receipt.',
    icon: Building2,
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
    showToast(`Order #${resolvedOrderId} confirmed via ${chosenMethod.label}.`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-white text-zinc-900 flex flex-col">
      <AnnouncementBar />
      <Header />

      {/* Checkout Header & WooCommerce Steps */}
      <section className="border-b border-zinc-200 bg-zinc-50 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 text-xs text-zinc-500 mb-4"
          >
            <Link href="/" className="hover:text-[#B87D2B] transition-colors">
              Home
            </Link>
            <span>/</span>
            <Link href="/cart" className="hover:text-[#B87D2B] transition-colors">
              Cart
            </Link>
            <span>/</span>
            <span className="text-zinc-900 font-bold">
              {completedOrder ? 'Order Received' : 'Checkout'}
            </span>
          </nav>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <h1 className="text-3xl sm:text-4xl font-bold text-zinc-900 tracking-tight">
              {completedOrder ? 'Order Received' : 'Checkout'}
            </h1>

            <ol className="flex items-center gap-3 text-xs">
              <li className="text-zinc-500">1. Cart</li>
              <li className="text-zinc-400">→</li>
              <li className={completedOrder ? 'text-zinc-500' : 'text-[#B87D2B] font-bold'}>
                2. Checkout
              </li>
              <li className="text-zinc-400">→</li>
              <li className={completedOrder ? 'text-[#B87D2B] font-bold' : 'text-zinc-500'}>
                3. Order Received
              </li>
            </ol>
          </div>
        </div>
      </section>

      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        {completedOrder ? (
          <div className="max-w-3xl mx-auto space-y-8">
            <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-6 sm:p-8 flex items-start gap-4">
              <CheckCircle2 className="w-7 h-7 text-emerald-600 shrink-0 mt-0.5" />
              <div>
                <h2 className="text-2xl font-bold text-zinc-900">
                  Thank you. Your order has been received.
                </h2>
                <p className="text-sm text-zinc-700 mt-1.5 leading-relaxed">
                  Order <strong className="text-zinc-950">#{completedOrder.orderId}</strong> is
                  queued for fulfillment. Your selected payment method is{' '}
                  <strong className="text-[#B87D2B]">{completedOrder.paymentMethodLabel}</strong>.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div className="bg-zinc-50 border border-zinc-200 rounded-xl p-4">
                <p className="text-[11px] uppercase text-zinc-500">Order Number</p>
                <p className="text-sm font-bold text-zinc-900 mt-1">#{completedOrder.orderId}</p>
              </div>
              <div className="bg-zinc-50 border border-zinc-200 rounded-xl p-4">
                <p className="text-[11px] uppercase text-zinc-500">Date</p>
                <p className="text-sm font-bold text-zinc-900 mt-1">{completedOrder.date}</p>
              </div>
              <div className="bg-zinc-50 border border-zinc-200 rounded-xl p-4">
                <p className="text-[11px] uppercase text-zinc-500">Total</p>
                <p className="text-sm font-bold text-[#B87D2B] mt-1 tabular-nums">
                  ${completedOrder.total.toFixed(2)}
                </p>
              </div>
              <div className="bg-zinc-50 border border-zinc-200 rounded-xl p-4">
                <p className="text-[11px] uppercase text-zinc-500">Payment Method</p>
                <p className="text-sm font-bold text-zinc-900 mt-1">
                  {completedOrder.paymentMethodLabel}
                </p>
              </div>
            </div>

            <div className="bg-white border border-zinc-200 rounded-xl overflow-hidden">
              <div className="px-6 py-4 bg-zinc-50 border-b border-zinc-200">
                <h3 className="text-base font-bold text-zinc-900">Order Details</h3>
              </div>
              <div className="p-6 space-y-3 text-sm">
                {completedOrder.items.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between gap-4 pb-3 border-b border-zinc-100"
                  >
                    <div>
                      <p className="text-zinc-900 font-bold">
                        {item.product.name}{' '}
                        <span className="text-zinc-500 font-normal">× {item.quantity}</span>
                      </p>
                      <p className="text-xs text-zinc-500">{item.selectedFlavor}</p>
                    </div>
                    <span className="tabular-nums font-bold text-zinc-900">
                      ${(item.product.price * item.quantity).toFixed(2)}
                    </span>
                  </div>
                ))}

                <div className="space-y-2 pt-2 text-xs tabular-nums">
                  <div className="flex justify-between text-zinc-600">
                    <span>Subtotal</span>
                    <span className="text-zinc-900 font-bold">
                      ${completedOrder.subtotal.toFixed(2)}
                    </span>
                  </div>
                  {completedOrder.discount > 0 && (
                    <div className="flex justify-between text-emerald-700 font-bold">
                      <span>Discount</span>
                      <span>-${completedOrder.discount.toFixed(2)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-zinc-600">
                    <span>Shipping</span>
                    <span className="text-zinc-900 font-bold">
                      {completedOrder.shipping === 0
                        ? 'FREE Expedited'
                        : `$${completedOrder.shipping.toFixed(2)}`}
                    </span>
                  </div>
                  <div className="flex justify-between text-base font-bold text-zinc-900 pt-3 border-t border-zinc-200">
                    <span>Total</span>
                    <span className="text-[#B87D2B]">${completedOrder.total.toFixed(2)}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-zinc-50 border border-zinc-200 rounded-xl p-6 space-y-2 text-sm text-zinc-600">
              <h3 className="text-base font-bold text-zinc-900 mb-2">
                Shipping &amp; Billing Address
              </h3>
              <p className="text-zinc-900 font-bold">
                {completedOrder.customer.firstName} {completedOrder.customer.lastName}
              </p>
              <p>
                {completedOrder.customer.address}
                {completedOrder.customer.apartment ? `, ${completedOrder.customer.apartment}` : ''}
              </p>
              <p>
                {completedOrder.customer.city}, {completedOrder.customer.state}{' '}
                {completedOrder.customer.zip}
              </p>
              <p className="text-xs text-zinc-500 pt-1">
                {completedOrder.customer.email} · {completedOrder.customer.phone}
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4">
              <Link
                href="/shop"
                className="inline-flex items-center gap-2 bg-[#B87D2B] hover:bg-[#9F6A21] text-white font-bold text-xs uppercase tracking-[0.1em] px-6 py-3.5 rounded-md transition-colors"
              >
                <span>Continue Shopping</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/shipping-policy"
                className="text-xs font-bold text-zinc-600 hover:text-[#B87D2B] transition-colors"
              >
                View Shipping Policy
              </Link>
            </div>
          </div>
        ) : cart.length === 0 ? (
          <div className="bg-zinc-50 border border-zinc-200 rounded-xl p-12 text-center max-w-xl mx-auto space-y-5">
            <div className="w-16 h-16 rounded-xl bg-white border border-zinc-200 flex items-center justify-center mx-auto">
              <ShoppingBag className="w-7 h-7 text-[#B87D2B]" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-zinc-900">No items in your cart</h2>
              <p className="text-sm text-zinc-600 mt-2">
                Add items from our shop before proceeding to checkout. Minimum order is $
                {minimumOrderAmount.toFixed(2)}.
              </p>
            </div>
            <Link
              href="/shop"
              className="inline-flex items-center gap-2 bg-[#B87D2B] hover:bg-[#9F6A21] text-white font-bold text-xs uppercase tracking-[0.1em] px-7 py-3.5 rounded-md transition-colors"
            >
              <span>Explore Shop</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        ) : !meetsMinimumOrder ? (
          <div className="bg-zinc-50 border border-zinc-200 rounded-xl p-12 text-center max-w-xl mx-auto space-y-5">
            <div className="w-16 h-16 rounded-xl bg-white border border-zinc-200 flex items-center justify-center mx-auto">
              <ShoppingBag className="w-7 h-7 text-[#B87D2B]" />
            </div>
            <div className="space-y-2">
              <h2 className="text-2xl font-bold text-zinc-900">
                Minimum order is ${minimumOrderAmount.toFixed(2)}
              </h2>
              <p className="text-sm text-zinc-600 tabular-nums">
                Your current subtotal is{' '}
                <strong className="text-zinc-900">${subtotal.toFixed(2)}</strong>. Please add{' '}
                <strong className="text-[#B87D2B]">
                  ${amountNeededForMinimumOrder.toFixed(2)}
                </strong>{' '}
                more in items to continue to checkout.
              </p>
            </div>
            <div className="w-full max-w-sm mx-auto h-2 bg-zinc-200 rounded-full overflow-hidden">
              <div
                className="h-full bg-[#B87D2B] transition-all duration-300"
                style={{
                  width: `${Math.min(100, (subtotal / minimumOrderAmount) * 100)}%`,
                }}
              />
            </div>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
              <Link
                href="/shop"
                className="inline-flex items-center gap-2 bg-[#B87D2B] hover:bg-[#9F6A21] text-white font-bold text-xs uppercase tracking-[0.1em] px-6 py-3.5 rounded-md transition-colors"
              >
                <span>Add More Items</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/cart"
                className="inline-flex items-center gap-2 bg-white border border-zinc-300 hover:border-[#B87D2B] text-zinc-800 hover:text-[#B87D2B] font-bold text-xs uppercase tracking-[0.1em] px-6 py-3.5 rounded-md transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>View Cart</span>
              </Link>
            </div>
          </div>
        ) : (
          <div className="space-y-8">
            {/* WooCommerce Collapsible Coupon Notice */}
            <div className="bg-zinc-50 border border-zinc-200 rounded-xl p-4 sm:p-5">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <div className="flex items-center gap-2 text-zinc-700">
                  <Tag className="w-4 h-4 text-[#B87D2B]" />
                  <span>Have a coupon?</span>
                  <button
                    type="button"
                    onClick={() => setShowCouponField((prev) => !prev)}
                    className="text-[#B87D2B] hover:underline font-bold"
                  >
                    {showCouponField ? 'Hide coupon form' : 'Click here to enter your code'}
                  </button>
                </div>
                {couponCode && (
                  <span className="font-bold text-emerald-700">
                    Active: {couponCode} (-20%){' '}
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
                  className="mt-4 pt-4 border-t border-zinc-200 flex flex-col sm:flex-row gap-2.5 max-w-md"
                >
                  <input
                    type="text"
                    value={couponInput}
                    onChange={(e) => setCouponInput(e.target.value)}
                    placeholder="Enter coupon code (TORCH20)"
                    className="flex-1 bg-white border border-zinc-300 rounded-md px-3.5 py-2.5 text-xs text-zinc-900 placeholder-zinc-400 focus:outline-none focus:border-[#B87D2B]"
                  />
                  <button
                    type="submit"
                    className="bg-[#B87D2B] hover:bg-[#9F6A21] text-white font-bold text-xs uppercase tracking-[0.1em] px-5 py-2.5 rounded-md transition-colors"
                  >
                    Apply
                  </button>
                </form>
              )}
            </div>

            <form
              onSubmit={handlePlaceOrder}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
            >
              {/* Left Column: Billing & Shipping Details */}
              <div className="lg:col-span-7 bg-white border border-zinc-200 rounded-xl p-6 sm:p-8 space-y-6">
                <div className="flex items-center justify-between pb-4 border-b border-zinc-200">
                  <h2 className="text-xl font-bold text-zinc-900">
                    Billing &amp; Shipping Details
                  </h2>
                  <Link
                    href="/cart"
                    className="text-xs font-bold text-zinc-600 hover:text-[#B87D2B] inline-flex items-center gap-1 transition-colors"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    Edit Cart
                  </Link>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label htmlFor="firstName" className="text-xs font-bold text-zinc-700 block">
                      First Name *
                    </label>
                    <input
                      id="firstName"
                      name="firstName"
                      type="text"
                      required
                      value={formData.firstName}
                      onChange={handleFieldChange}
                      placeholder="Jordan"
                      className="w-full bg-white border border-zinc-300 rounded-md px-3.5 py-3 text-sm text-zinc-900 placeholder-zinc-400 focus:outline-none focus:border-[#B87D2B]"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label htmlFor="lastName" className="text-xs font-bold text-zinc-700 block">
                      Last Name *
                    </label>
                    <input
                      id="lastName"
                      name="lastName"
                      type="text"
                      required
                      value={formData.lastName}
                      onChange={handleFieldChange}
                      placeholder="Taylor"
                      className="w-full bg-white border border-zinc-300 rounded-md px-3.5 py-3 text-sm text-zinc-900 placeholder-zinc-400 focus:outline-none focus:border-[#B87D2B]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label htmlFor="email" className="text-xs font-bold text-zinc-700 block">
                      Email Address *
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={handleFieldChange}
                      placeholder="you@example.com"
                      className="w-full bg-white border border-zinc-300 rounded-md px-3.5 py-3 text-sm text-zinc-900 placeholder-zinc-400 focus:outline-none focus:border-[#B87D2B]"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label htmlFor="phone" className="text-xs font-bold text-zinc-700 block">
                      Phone Number *
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={handleFieldChange}
                      placeholder="(555) 234-5678"
                      className="w-full bg-white border border-zinc-300 rounded-md px-3.5 py-3 text-sm text-zinc-900 placeholder-zinc-400 focus:outline-none focus:border-[#B87D2B]"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="address" className="text-xs font-bold text-zinc-700 block">
                    Street Address *
                  </label>
                  <input
                    id="address"
                    name="address"
                    type="text"
                    required
                    value={formData.address}
                    onChange={handleFieldChange}
                    placeholder="House number and street name"
                    className="w-full bg-white border border-zinc-300 rounded-md px-3.5 py-3 text-sm text-zinc-900 placeholder-zinc-400 focus:outline-none focus:border-[#B87D2B]"
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="apartment" className="text-xs font-bold text-zinc-600 block">
                    Apartment, Suite, Unit (Optional)
                  </label>
                  <input
                    id="apartment"
                    name="apartment"
                    type="text"
                    value={formData.apartment}
                    onChange={handleFieldChange}
                    placeholder="Apt 4B"
                    className="w-full bg-white border border-zinc-300 rounded-md px-3.5 py-3 text-sm text-zinc-900 placeholder-zinc-400 focus:outline-none focus:border-[#B87D2B]"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="space-y-1.5">
                    <label htmlFor="city" className="text-xs font-bold text-zinc-700 block">
                      Town / City *
                    </label>
                    <input
                      id="city"
                      name="city"
                      type="text"
                      required
                      value={formData.city}
                      onChange={handleFieldChange}
                      placeholder="Los Angeles"
                      className="w-full bg-white border border-zinc-300 rounded-md px-3.5 py-3 text-sm text-zinc-900 placeholder-zinc-400 focus:outline-none focus:border-[#B87D2B]"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label htmlFor="state" className="text-xs font-bold text-zinc-700 block">
                      State *
                    </label>
                    <input
                      id="state"
                      name="state"
                      type="text"
                      required
                      value={formData.state}
                      onChange={handleFieldChange}
                      placeholder="CA"
                      className="w-full bg-white border border-zinc-300 rounded-md px-3.5 py-3 text-sm text-zinc-900 placeholder-zinc-400 focus:outline-none focus:border-[#B87D2B]"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label htmlFor="zip" className="text-xs font-bold text-zinc-700 block">
                      ZIP Code *
                    </label>
                    <input
                      id="zip"
                      name="zip"
                      type="text"
                      required
                      value={formData.zip}
                      onChange={handleFieldChange}
                      placeholder="90001"
                      className="w-full bg-white border border-zinc-300 rounded-md px-3.5 py-3 text-sm text-zinc-900 placeholder-zinc-400 focus:outline-none focus:border-[#B87D2B]"
                    />
                  </div>
                </div>

                <div className="space-y-1.5 pt-2">
                  <label htmlFor="notes" className="text-xs font-bold text-zinc-600 block">
                    Order Notes (Optional)
                  </label>
                  <textarea
                    id="notes"
                    name="notes"
                    rows={3}
                    value={formData.notes}
                    onChange={handleFieldChange}
                    placeholder="Delivery instructions or gate code..."
                    className="w-full bg-white border border-zinc-300 rounded-md px-3.5 py-3 text-sm text-zinc-900 placeholder-zinc-400 focus:outline-none focus:border-[#B87D2B]"
                  />
                </div>
              </div>

              {/* Right Column: WooCommerce Your Order & Payment Method Selector */}
              <div className="lg:col-span-5 bg-zinc-50 border border-zinc-200 rounded-xl p-6 sm:p-7 space-y-6 sticky top-24">
                <h2 className="text-xl font-bold text-zinc-900 pb-4 border-b border-zinc-200">
                  Your Order
                </h2>

                {/* Itemized Order Lines */}
                <div className="space-y-3.5 max-h-64 overflow-y-auto pr-1">
                  {cart.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center justify-between gap-3 pb-3 border-b border-zinc-200"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="relative w-12 h-12 rounded-md bg-white border border-zinc-200 overflow-hidden shrink-0">
                          <Image
                            src={item.product.image}
                            alt={item.product.name}
                            fill
                            sizes="48px"
                            className="object-contain p-1"
                            referrerPolicy="no-referrer"
                          />
                        </div>
                        <div className="min-w-0">
                          <p className="text-xs font-bold text-zinc-900 truncate">
                            {item.product.name}
                          </p>
                          <p className="text-[11px] text-zinc-500 truncate">
                            {item.selectedFlavor} × {item.quantity}
                          </p>
                        </div>
                      </div>
                      <span className="text-xs font-bold text-zinc-900 tabular-nums shrink-0">
                        ${(item.product.price * item.quantity).toFixed(2)}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Totals Breakdown */}
                <div className="space-y-2 text-xs tabular-nums pt-1">
                  <div className="flex justify-between text-zinc-600">
                    <span>Subtotal</span>
                    <span className="text-zinc-900 font-bold">${subtotal.toFixed(2)}</span>
                  </div>
                  {discount > 0 && (
                    <div className="flex justify-between text-emerald-700 font-bold">
                      <span>Coupon ({couponCode})</span>
                      <span>-${discount.toFixed(2)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-zinc-600">
                    <span>Shipping</span>
                    <span className="text-zinc-900 font-bold">
                      {shippingCost === 0 ? 'FREE Expedited' : `$${shippingCost.toFixed(2)}`}
                    </span>
                  </div>
                  <div className="flex justify-between text-base font-bold text-zinc-900 pt-3 border-t border-zinc-200">
                    <span>Total</span>
                    <span className="text-[#B87D2B]">${grandTotal.toFixed(2)}</span>
                  </div>
                </div>

                {/* Payment Method Selection: Apple Pay, Venmo, Chime (UI Only, No Integration) */}
                <div className="space-y-3 pt-4 border-t border-zinc-200">
                  <p className="text-xs font-bold uppercase tracking-[0.14em] text-zinc-600">
                    Select Payment Method
                  </p>

                  <div className="space-y-2.5">
                    {PAYMENT_METHODS.map((method) => {
                      const Icon = method.icon;
                      const isSelected = selectedPayment === method.id;

                      return (
                        <div
                          key={method.id}
                          className={`rounded-lg border transition-colors ${
                            isSelected
                              ? 'bg-white border-[#B87D2B] shadow-sm'
                              : 'bg-white/70 border-zinc-200 hover:border-zinc-400'
                          }`}
                        >
                          <label className="flex items-center justify-between gap-3 p-4 cursor-pointer">
                            <div className="flex items-center gap-3">
                              <input
                                type="radio"
                                name="paymentMethod"
                                value={method.id}
                                checked={isSelected}
                                onChange={() => setSelectedPayment(method.id)}
                                className="accent-[#B87D2B] w-4 h-4"
                              />
                              <Icon
                                className={`w-4 h-4 ${
                                  isSelected ? 'text-[#B87D2B]' : 'text-zinc-500'
                                }`}
                              />
                              <span className="text-sm font-bold text-zinc-900">
                                {method.label}
                              </span>
                            </div>
                            <span className="text-[10px] font-bold uppercase tracking-[0.1em] text-zinc-500">
                              {method.badge}
                            </span>
                          </label>

                          {isSelected && (
                            <div className="px-4 pb-4 pt-0 text-xs text-zinc-600 leading-relaxed pl-11">
                              {method.description}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* 21+ Confirmation Checkbox */}
                <label className="flex items-start gap-2.5 text-xs text-zinc-600 cursor-pointer pt-1">
                  <input
                    type="checkbox"
                    checked={ageConfirmed}
                    onChange={(e) => setAgeConfirmed(e.target.checked)}
                    className="accent-[#B87D2B] mt-0.5 w-4 h-4 shrink-0"
                  />
                  <span>
                    I confirm I am at least 21 years old and agree to the{' '}
                    <Link
                      href="/shipping-policy"
                      className="text-[#B87D2B] hover:underline font-bold"
                    >
                      Shipping Policy
                    </Link>
                    .
                  </span>
                </label>

                {errorMessage && (
                  <p className="text-xs text-rose-700 bg-rose-50 border border-rose-200 rounded-md px-3.5 py-2.5 font-bold">
                    {errorMessage}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full bg-[#B87D2B] hover:bg-[#9F6A21] text-white font-bold text-xs uppercase tracking-[0.12em] py-4 rounded-md transition-colors flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  <Lock className="w-3.5 h-3.5" />
                  <span>
                    {submitting
                      ? 'Placing Order...'
                      : `Place Order — $${grandTotal.toFixed(2)}`}
                  </span>
                </button>

                <div className="flex items-center justify-center gap-2 text-[11px] text-zinc-500">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Discreet Plain Packaging · 24–48h Dispatch</span>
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
