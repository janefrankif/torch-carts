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
import { useCart } from '@/lib/cart-context';
import {
  Trash2,
  Plus,
  Minus,
  ShoppingBag,
  ArrowRight,
  ArrowLeft,
  Tag,
  Truck,
  Check,
  Smartphone,
  Wallet,
  Building2,
} from 'lucide-react';

export default function CartPage() {
  const {
    cart,
    removeFromCart,
    updateQuantity,
    subtotal,
    discount,
    total,
    couponCode,
    applyCoupon,
    removeCoupon,
    freeShippingThreshold,
    amountNeededForFreeShipping,
    minimumOrderAmount,
    amountNeededForMinimumOrder,
    meetsMinimumOrder,
  } = useCart();

  const [couponInput, setCouponInput] = useState('');

  const shippingCost = cart.length === 0 ? 0 : amountNeededForFreeShipping === 0 ? 0 : 4.99;
  const grandTotal = total + shippingCost;
  const progressPercent = Math.min(100, (subtotal / minimumOrderAmount) * 100);
  const shippingProgressPercent = Math.min(100, (subtotal / freeShippingThreshold) * 100);

  const handleCouponSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!couponInput.trim()) return;
    applyCoupon(couponInput);
    setCouponInput('');
  };

  return (
    <div className="min-h-screen bg-white text-zinc-900 flex flex-col">
      <AnnouncementBar />
      <Header />

      {/* Page Header & WooCommerce Step Bar */}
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
            <span className="text-zinc-900 font-bold">Cart</span>
          </nav>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <h1 className="text-3xl sm:text-4xl font-bold text-zinc-900 tracking-tight">
              Shopping Cart
            </h1>

            <ol className="flex items-center gap-3 text-xs">
              <li className="text-[#B87D2B] font-bold">1. Cart</li>
              <li className="text-zinc-400">→</li>
              <li className="text-zinc-500">2. Checkout</li>
              <li className="text-zinc-400">→</li>
              <li className="text-zinc-500">3. Order Received</li>
            </ol>
          </div>
        </div>
      </section>

      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        {cart.length === 0 ? (
          <div className="bg-zinc-50 border border-zinc-200 rounded-xl p-12 text-center max-w-xl mx-auto space-y-5">
            <div className="w-16 h-16 rounded-xl bg-white border border-zinc-200 flex items-center justify-center mx-auto">
              <ShoppingBag className="w-7 h-7 text-[#B87D2B]" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-zinc-900">Your cart is currently empty</h2>
              <p className="text-sm text-zinc-600 mt-2">
                Add Torch Carts disposables, 510 cartridges, Torch5 releases, or gummies to begin
                checkout.
              </p>
            </div>
            <Link
              href="/shop"
              className="inline-flex items-center gap-2 bg-[#B87D2B] hover:bg-[#9F6A21] text-white font-bold text-xs uppercase tracking-[0.1em] px-7 py-3.5 rounded-md transition-colors"
            >
              <span>Return to Shop</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Column: WooCommerce Cart Table + Coupon Bar */}
            <div className="lg:col-span-8 space-y-6">
              {/* Minimum Order & Free Shipping Progress Notice */}
              <div className="bg-zinc-50 border border-zinc-200 rounded-xl p-4 sm:p-5">
                {!meetsMinimumOrder ? (
                  <div className="space-y-2.5">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span className="inline-flex items-center gap-2 text-zinc-800 font-bold">
                        <ShoppingBag className="w-4 h-4 text-[#B87D2B]" />
                        Minimum order is{' '}
                        <span className="tabular-nums">${minimumOrderAmount.toFixed(2)}</span> — add{' '}
                        <strong className="text-[#B87D2B] tabular-nums">
                          ${amountNeededForMinimumOrder.toFixed(2)}
                        </strong>{' '}
                        more to proceed to checkout
                      </span>
                      <span className="text-zinc-500 tabular-nums">
                        {Math.round(progressPercent)}%
                      </span>
                    </div>
                    <div className="w-full h-1.5 bg-zinc-200 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-[#B87D2B] transition-all duration-300"
                        style={{ width: `${progressPercent}%` }}
                      />
                    </div>
                  </div>
                ) : amountNeededForFreeShipping > 0 ? (
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="inline-flex items-center gap-2 text-zinc-700">
                        <Truck className="w-4 h-4 text-[#B87D2B]" />
                        Add{' '}
                        <strong className="text-[#B87D2B] tabular-nums">
                          ${amountNeededForFreeShipping.toFixed(2)}
                        </strong>{' '}
                        more to qualify for free expedited US shipping
                      </span>
                      <span className="text-zinc-500 tabular-nums">
                        {Math.round(shippingProgressPercent)}%
                      </span>
                    </div>
                    <div className="w-full h-1.5 bg-zinc-200 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-[#B87D2B] transition-all duration-300"
                        style={{ width: `${shippingProgressPercent}%` }}
                      />
                    </div>
                  </div>
                ) : (
                  <div className="flex items-center gap-2 text-xs font-bold text-emerald-700">
                    <Check className="w-4 h-4" />
                    <span>
                      ${minimumOrderAmount.toFixed(0)} minimum met · Complimentary expedited US
                      shipping unlocked.
                    </span>
                  </div>
                )}
              </div>

              {/* Cart Items Table */}
              <div className="bg-white border border-zinc-200 rounded-xl overflow-hidden">
                <div className="hidden md:grid grid-cols-12 gap-4 px-6 py-3.5 bg-zinc-50 border-b border-zinc-200 text-[11px] font-bold uppercase tracking-[0.12em] text-zinc-500">
                  <div className="col-span-6">Product</div>
                  <div className="col-span-2 text-right">Price</div>
                  <div className="col-span-2 text-center">Quantity</div>
                  <div className="col-span-2 text-right">Subtotal</div>
                </div>

                <div className="divide-y divide-zinc-200">
                  {cart.map((item) => (
                    <div
                      key={item.id}
                      className="p-5 sm:px-6 grid grid-cols-1 md:grid-cols-12 gap-4 items-center"
                    >
                      {/* Product Info */}
                      <div className="md:col-span-6 flex items-center gap-4 min-w-0">
                        <button
                          type="button"
                          onClick={() => removeFromCart(item.id)}
                          className="p-1.5 text-zinc-400 hover:text-rose-600 transition-colors shrink-0"
                          aria-label={`Remove ${item.product.name}`}
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>

                        <Link
                          href={`/products/${item.product.slug}`}
                          className="relative w-16 h-16 rounded-lg bg-zinc-50 border border-zinc-200 overflow-hidden shrink-0 block"
                        >
                          <Image
                            src={item.product.image}
                            alt={item.product.name}
                            fill
                            sizes="64px"
                            className="object-contain p-1.5"
                            referrerPolicy="no-referrer"
                          />
                        </Link>

                        <div className="min-w-0">
                          <Link
                            href={`/products/${item.product.slug}`}
                            className="font-bold text-sm text-zinc-900 hover:text-[#B87D2B] transition-colors truncate block"
                          >
                            {item.product.name}
                          </Link>
                          <p className="text-xs text-[#B87D2B] font-bold truncate mt-0.5">
                            {item.selectedFlavor}
                          </p>
                          <p className="text-[11px] text-zinc-500 mt-0.5">
                            {item.product.capacity}
                          </p>
                        </div>
                      </div>

                      {/* Unit Price */}
                      <div className="md:col-span-2 flex md:block justify-between items-center text-sm tabular-nums text-zinc-700 md:text-right">
                        <span className="text-xs text-zinc-500 md:hidden">Price</span>
                        <span>${item.product.price.toFixed(2)}</span>
                      </div>

                      {/* Quantity Stepper */}
                      <div className="md:col-span-2 flex md:justify-center justify-between items-center">
                        <span className="text-xs text-zinc-500 md:hidden">Quantity</span>
                        <div className="inline-flex items-center bg-zinc-50 border border-zinc-300 rounded-md">
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="p-2 text-zinc-600 hover:text-zinc-900 transition-colors"
                            aria-label="Decrease quantity"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="px-2.5 text-xs font-bold text-zinc-900 tabular-nums">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="p-2 text-zinc-600 hover:text-zinc-900 transition-colors"
                            aria-label="Increase quantity"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>

                      {/* Line Subtotal */}
                      <div className="md:col-span-2 flex md:block justify-between items-center text-sm font-bold tabular-nums text-zinc-900 md:text-right">
                        <span className="text-xs text-zinc-500 font-normal md:hidden">
                          Subtotal
                        </span>
                        <span>${(item.product.price * item.quantity).toFixed(2)}</span>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Coupon & Continue Shopping Row */}
                <div className="p-5 sm:px-6 bg-zinc-50 border-t border-zinc-200 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
                  {couponCode ? (
                    <div className="inline-flex items-center gap-3 bg-amber-50 border border-[#B87D2B]/35 rounded-md px-3.5 py-2 text-xs font-bold text-[#9F6A21]">
                      <Tag className="w-3.5 h-3.5" />
                      <span>Coupon {couponCode} applied (-20%)</span>
                      <button
                        type="button"
                        onClick={removeCoupon}
                        className="text-zinc-700 hover:text-zinc-950 underline ml-1"
                      >
                        Remove
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handleCouponSubmit} className="flex gap-2">
                      <input
                        type="text"
                        value={couponInput}
                        onChange={(e) => setCouponInput(e.target.value)}
                        placeholder="Coupon code (TORCH20)"
                        className="bg-white border border-zinc-300 rounded-md px-3.5 py-2.5 text-xs text-zinc-900 placeholder-zinc-400 focus:outline-none focus:border-[#B87D2B] w-full sm:w-52"
                      />
                      <button
                        type="submit"
                        className="bg-white hover:bg-zinc-100 border border-zinc-300 text-zinc-900 text-xs font-bold px-4 py-2.5 rounded-md transition-colors whitespace-nowrap"
                      >
                        Apply Coupon
                      </button>
                    </form>
                  )}

                  <Link
                    href="/shop"
                    className="inline-flex items-center justify-center gap-2 text-xs font-bold text-zinc-700 hover:text-[#B87D2B] transition-colors"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    <span>Continue Shopping</span>
                  </Link>
                </div>
              </div>
            </div>

            {/* Right Column: WooCommerce Cart Totals Sidebar */}
            <aside className="lg:col-span-4 bg-zinc-50 border border-zinc-200 rounded-xl p-6 space-y-6 sticky top-24">
              <h2 className="text-lg font-bold text-zinc-900 pb-4 border-b border-zinc-200">
                Cart Totals
              </h2>

              <div className="space-y-3 text-sm tabular-nums">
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

                <div className="flex justify-between items-start text-zinc-600 pt-2 border-t border-zinc-200">
                  <div>
                    <span>Shipping</span>
                    <p className="text-[11px] text-zinc-500 mt-0.5">
                      {shippingCost === 0
                        ? 'Complimentary Expedited US Shipping'
                        : 'Flat Rate Discreet US Shipping'}
                    </p>
                  </div>
                  <span className="text-zinc-900 font-bold">
                    {shippingCost === 0 ? 'FREE' : `$${shippingCost.toFixed(2)}`}
                  </span>
                </div>

                <div className="flex justify-between text-base font-bold text-zinc-900 pt-4 border-t border-zinc-200">
                  <span>Total</span>
                  <span className="text-[#B87D2B]">${grandTotal.toFixed(2)}</span>
                </div>
              </div>

              {meetsMinimumOrder ? (
                <Link
                  href="/checkout"
                  className="w-full bg-[#B87D2B] hover:bg-[#9F6A21] text-white font-bold text-xs uppercase tracking-[0.12em] py-4 rounded-md transition-colors flex items-center justify-center gap-2"
                >
                  <span>Proceed to Checkout</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              ) : (
                <div className="space-y-2.5">
                  <button
                    type="button"
                    disabled
                    className="w-full bg-zinc-200 text-zinc-500 font-bold text-xs uppercase tracking-[0.12em] py-4 rounded-md flex items-center justify-center gap-2 cursor-not-allowed"
                  >
                    <span>Minimum Order ${minimumOrderAmount.toFixed(2)}</span>
                  </button>
                  <p className="text-xs text-center text-zinc-600 tabular-nums">
                    Add <strong className="text-[#B87D2B]">${amountNeededForMinimumOrder.toFixed(2)}</strong> more to unlock checkout.{' '}
                    <Link href="/shop" className="text-[#B87D2B] font-bold hover:underline">
                      Shop now
                    </Link>
                  </p>
                </div>
              )}

              {/* Accepted Payment Options Display (UI Only) */}
              <div className="pt-4 border-t border-zinc-200 space-y-2.5">
                <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-zinc-500 text-center">
                  Available Checkout Methods
                </p>
                <div className="grid grid-cols-3 gap-2 text-[11px] font-bold text-zinc-800">
                  <div className="bg-white border border-zinc-200 rounded-md py-2 px-2 flex items-center justify-center gap-1.5">
                    <Smartphone className="w-3.5 h-3.5 text-[#B87D2B]" />
                    <span>Apple Pay</span>
                  </div>
                  <div className="bg-white border border-zinc-200 rounded-md py-2 px-2 flex items-center justify-center gap-1.5">
                    <Wallet className="w-3.5 h-3.5 text-[#B87D2B]" />
                    <span>Venmo</span>
                  </div>
                  <div className="bg-white border border-zinc-200 rounded-md py-2 px-2 flex items-center justify-center gap-1.5">
                    <Building2 className="w-3.5 h-3.5 text-[#B87D2B]" />
                    <span>Chime</span>
                  </div>
                </div>
              </div>
            </aside>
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
