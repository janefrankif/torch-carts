'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useCart } from '@/lib/cart-context';
import {
  X,
  Trash2,
  Plus,
  Minus,
  ShoppingBag,
  Truck,
  Tag,
  Check,
  ShieldCheck,
  ArrowRight,
} from 'lucide-react';

export function CartDrawer() {
  const {
    cart,
    removeFromCart,
    updateQuantity,
    isCartOpen,
    setIsCartOpen,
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

  const [inputCoupon, setInputCoupon] = useState('');

  if (!isCartOpen) return null;

  const progressPercent = Math.min(100, (subtotal / minimumOrderAmount) * 100);
  const shippingProgressPercent = Math.min(100, (subtotal / freeShippingThreshold) * 100);
  const shippingCost = amountNeededForFreeShipping === 0 ? 0 : 4.99;

  const handleApplyCode = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputCoupon) return;
    applyCoupon(inputCoupon);
    setInputCoupon('');
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      <div
        className="absolute inset-0 bg-zinc-950/45 backdrop-blur-sm transition-opacity"
        onClick={() => setIsCartOpen(false)}
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-8">
        <div className="w-screen max-w-md bg-white border-l border-zinc-200 shadow-2xl flex flex-col justify-between">
          {/* Header */}
          <div className="p-5 border-b border-zinc-200 bg-zinc-50 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Image
                src="/assets/aistudio/images_edee2a51.png"
                alt="Torch Carts Official Logo"
                width={738}
                height={228}
                className="h-6 w-auto object-contain shrink-0"
                referrerPolicy="no-referrer"
              />
              <span className="text-zinc-300" aria-hidden="true">|</span>
              <div>
                <h2 className="text-sm font-bold text-zinc-900 leading-tight">Cart</h2>
                <p className="text-[11px] text-zinc-500 tabular-nums leading-tight">
                  {cart.length} {cart.length === 1 ? 'item' : 'items'}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setIsCartOpen(false)}
              className="p-2 rounded-md text-zinc-500 hover:text-zinc-900 border border-zinc-200 bg-white"
              aria-label="Close cart drawer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Minimum Order & Free Shipping Progress */}
          <div className="bg-zinc-50 px-5 py-3 border-b border-zinc-200 text-xs">
            {!meetsMinimumOrder ? (
              <div className="space-y-2">
                <div className="flex items-center justify-between text-zinc-800 text-[11px]">
                  <span className="inline-flex items-center gap-1.5 font-bold">
                    <ShoppingBag className="w-3.5 h-3.5 text-[#B87D2B]" />
                    Add{' '}
                    <strong className="text-[#B87D2B] tabular-nums">
                      ${amountNeededForMinimumOrder.toFixed(2)}
                    </strong>{' '}
                    more for ${minimumOrderAmount.toFixed(0)} min. order
                  </span>
                  <span className="tabular-nums text-zinc-500">{Math.round(progressPercent)}%</span>
                </div>
                <div className="w-full h-1.5 bg-zinc-200 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#B87D2B] transition-all duration-300"
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>
              </div>
            ) : amountNeededForFreeShipping > 0 ? (
              <div className="space-y-2">
                <div className="flex items-center justify-between text-zinc-700 text-[11px]">
                  <span className="inline-flex items-center gap-1.5">
                    <Truck className="w-3.5 h-3.5 text-[#B87D2B]" />
                    Add{' '}
                    <strong className="text-[#B87D2B] tabular-nums">
                      ${amountNeededForFreeShipping.toFixed(2)}
                    </strong>{' '}
                    for Free Shipping
                  </span>
                  <span className="tabular-nums text-zinc-500">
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
              <div className="flex items-center gap-2 text-emerald-700 text-[11px] font-bold">
                <Check className="w-4 h-4" />
                <span>${minimumOrderAmount.toFixed(0)} minimum met · Free expedited shipping unlocked</span>
              </div>
            )}
          </div>

          {/* Items List */}
          <div className="flex-1 overflow-y-auto p-5 space-y-3.5 no-scrollbar bg-white">
            {cart.length === 0 ? (
              <div className="text-center py-16 space-y-4">
                <div className="w-14 h-14 rounded-xl border border-zinc-200 bg-zinc-50 flex items-center justify-center mx-auto">
                  <ShoppingBag className="w-6 h-6 text-[#B87D2B]" />
                </div>
                <p className="text-base font-bold text-zinc-900">Your cart is currently empty</p>
                <p className="text-xs text-zinc-600 max-w-xs mx-auto leading-relaxed">
                  Browse our THC-A disposables, 510 carts, Torch5 anniversary drops, and gummies.
                </p>
                <Link
                  href="/shop"
                  onClick={() => setIsCartOpen(false)}
                  className="inline-flex items-center gap-2 bg-[#B87D2B] hover:bg-[#9F6A21] text-white font-bold text-xs uppercase tracking-[0.1em] px-6 py-3 rounded-md transition-colors"
                >
                  <span>Browse Catalog</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            ) : (
              cart.map((item) => (
                <div
                  key={item.id}
                  className="bg-zinc-50 border border-zinc-200 rounded-lg p-3.5 flex gap-3.5"
                >
                  <Link
                    href={`/products/${item.product.slug}`}
                    onClick={() => setIsCartOpen(false)}
                    className="relative w-18 h-18 bg-white rounded-md overflow-hidden shrink-0 border border-zinc-200 block"
                  >
                    <Image
                      src={item.product.image}
                      alt={item.product.name}
                      fill
                      sizes="72px"
                      className="object-contain p-1.5"
                      referrerPolicy="no-referrer"
                    />
                  </Link>

                  <div className="flex-1 flex flex-col justify-between min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <Link
                          href={`/products/${item.product.slug}`}
                          onClick={() => setIsCartOpen(false)}
                          className="font-bold text-zinc-900 hover:text-[#B87D2B] transition-colors text-xs truncate block"
                        >
                          {item.product.name}
                        </Link>
                        <p className="text-[11px] text-[#B87D2B] truncate mt-0.5 font-bold">
                          {item.selectedFlavor}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => removeFromCart(item.id)}
                        className="p-1 text-zinc-400 hover:text-rose-600 transition-colors shrink-0"
                        aria-label="Remove item"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="flex items-center justify-between mt-3 pt-2 border-t border-zinc-200">
                      <div className="flex items-center bg-white border border-zinc-300 rounded px-1 py-0.5">
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="p-1 text-zinc-500 hover:text-zinc-900"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="px-2 text-xs font-bold text-zinc-900 tabular-nums">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="p-1 text-zinc-500 hover:text-zinc-900"
                          aria-label="Increase quantity"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      <span className="text-xs font-bold text-zinc-900 tabular-nums">
                        ${(item.product.price * item.quantity).toFixed(2)}
                      </span>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer / WooCommerce Quick Actions */}
          {cart.length > 0 && (
            <div className="p-5 border-t border-zinc-200 bg-zinc-50 space-y-4">
              {couponCode ? (
                <div className="bg-amber-50 border border-[#B87D2B]/35 text-[#9F6A21] rounded-md px-3 py-2 flex items-center justify-between text-xs font-bold">
                  <div className="flex items-center gap-1.5">
                    <Tag className="w-3.5 h-3.5" />
                    <span>{couponCode} (-20%)</span>
                  </div>
                  <button
                    type="button"
                    onClick={removeCoupon}
                    className="text-zinc-700 hover:text-zinc-950 text-[11px] underline"
                  >
                    Remove
                  </button>
                </div>
              ) : (
                <form onSubmit={handleApplyCode} className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Coupon code (TORCH20)"
                    value={inputCoupon}
                    onChange={(e) => setInputCoupon(e.target.value)}
                    className="flex-1 bg-white border border-zinc-300 rounded-md px-3 py-2 text-xs text-zinc-900 placeholder-zinc-400 focus:outline-none focus:border-[#B87D2B]"
                  />
                  <button
                    type="submit"
                    className="bg-white hover:bg-zinc-100 text-zinc-800 font-bold text-xs px-4 py-2 rounded-md border border-zinc-300 transition-colors"
                  >
                    Apply
                  </button>
                </form>
              )}

              <div className="space-y-1.5 text-xs tabular-nums">
                <div className="flex justify-between text-zinc-600">
                  <span>Subtotal</span>
                  <span className="text-zinc-900 font-bold">${subtotal.toFixed(2)}</span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-emerald-700 font-bold">
                    <span>Discount (20%)</span>
                    <span>-${discount.toFixed(2)}</span>
                  </div>
                )}
                <div className="flex justify-between text-zinc-600">
                  <span>Shipping</span>
                  <span className="text-zinc-900 font-bold">
                    {shippingCost === 0 ? 'FREE' : `$${shippingCost.toFixed(2)}`}
                  </span>
                </div>
                <div className="flex justify-between text-sm font-bold text-zinc-900 pt-2.5 border-t border-zinc-200">
                  <span>Total</span>
                  <span className="text-[#B87D2B]">${(total + shippingCost).toFixed(2)}</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <Link
                  href="/cart"
                  onClick={() => setIsCartOpen(false)}
                  className="bg-white border border-zinc-300 hover:border-[#B87D2B] text-zinc-800 hover:text-[#B87D2B] font-bold text-xs uppercase tracking-[0.1em] py-3 rounded-md transition-colors text-center"
                >
                  View Cart
                </Link>
                {meetsMinimumOrder ? (
                  <Link
                    href="/checkout"
                    onClick={() => setIsCartOpen(false)}
                    className="bg-[#B87D2B] hover:bg-[#9F6A21] text-white font-bold text-xs uppercase tracking-[0.1em] py-3 rounded-md transition-colors text-center"
                  >
                    Checkout
                  </Link>
                ) : (
                  <button
                    type="button"
                    disabled
                    className="bg-zinc-200 text-zinc-500 font-bold text-xs uppercase tracking-[0.1em] py-3 rounded-md text-center cursor-not-allowed"
                    title={`Add $${amountNeededForMinimumOrder.toFixed(2)} more to reach the $${minimumOrderAmount.toFixed(0)} minimum order`}
                  >
                    Min. ${minimumOrderAmount.toFixed(0)}
                  </button>
                )}
              </div>

              <div className="flex items-center justify-center gap-2 text-[11px] text-zinc-500">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                <span>Apple Pay · Venmo · Chime</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
