'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useCart } from '@/lib/cart-context';
import {
  Send,
  ShieldCheck,
  CheckCircle2,
  Mail,
  Instagram,
  Twitter,
  Facebook,
  Youtube,
  Smartphone,
  Wallet,
  Building2,
} from 'lucide-react';

export function Footer() {
  const [email, setEmail] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [subscribed, setSubscribed] = useState(false);
  const { showToast } = useCart();

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes('@')) return;

    setSubmitting(true);
    try {
      const res = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      if (data.success) {
        setSubscribed(true);
        showToast(data.message || 'Subscribed! Use code TORCH20 for 20% off.');
        setEmail('');
      } else {
        showToast(data.error || 'Failed to subscribe');
      }
    } catch (err) {
      console.error(err);
      showToast('Subscribed! Promo code TORCH20 applied.');
      setSubscribed(true);
      setEmail('');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <footer
      id="global-footer"
      className="bg-zinc-50 text-zinc-600 border-t border-zinc-200 pt-16"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-14">
        {/* Newsletter Card */}
        <div className="bg-white border border-zinc-200 rounded-xl p-7 md:p-10 mb-14 shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-2">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#B87D2B]">
                Join The Torch Club
              </p>
              <h3 className="text-2xl sm:text-3xl font-bold text-zinc-900 tracking-tight">
                Unlock 20% Off Your First Order &amp; Drop Alerts
              </h3>
              <p className="text-sm text-zinc-600">
                Receive early access to Torch5 limited drops, fresh lab COA releases, and member-only
                offers.
              </p>
            </div>

            <div className="lg:col-span-5">
              {subscribed ? (
                <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-lg p-4 flex items-center gap-3 text-xs">
                  <CheckCircle2 className="w-5 h-5 shrink-0 text-emerald-600" />
                  <div>
                    <p className="font-bold text-emerald-950">You are subscribed.</p>
                    <p className="text-emerald-700 mt-0.5">
                      Use code <strong className="text-emerald-950">TORCH20</strong> for 20% off at checkout.
                    </p>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-2.5">
                  <div className="relative flex-1">
                    <Mail className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Enter your email address"
                      required
                      className="w-full pl-10 pr-4 py-3 bg-white border border-zinc-300 rounded-md text-sm text-zinc-900 placeholder-zinc-400 focus:outline-none focus:border-[#B87D2B]"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="bg-[#B87D2B] hover:bg-[#9F6A21] text-white font-bold text-xs uppercase tracking-[0.1em] px-6 py-3 rounded-md transition-colors inline-flex items-center justify-center gap-2 shrink-0 disabled:opacity-50"
                  >
                    <span>{submitting ? 'Joining...' : 'Get 20% Off'}</span>
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Footer Navigation Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <Link href="/" className="flex items-center gap-3">
              <div className="w-9 h-9 relative shrink-0">
                <Image
                  src="/logo.svg"
                  alt="Torch Carts Official Logo"
                  width={36}
                  height={36}
                  className="w-9 h-9 object-contain"
                  referrerPolicy="no-referrer"
                />
              </div>
              <span className="text-xl font-bold text-zinc-900 uppercase tracking-[0.04em]">
                Torch <span className="text-[#B87D2B]">Carts</span>
              </span>
            </Link>

            <p className="text-xs text-zinc-600 leading-relaxed max-w-sm">
              Torch Carts crafts high-potency THC-A live resin disposables, liquid diamond 510
              thread cartridges, Torch5 anniversary releases, and gummies.
            </p>

            {/* Accepted Payment Methods (UI Only) */}
            <div className="pt-2">
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-zinc-500 mb-2.5">
                Accepted Payment Methods
              </p>
              <div className="flex flex-wrap items-center gap-2 text-xs font-bold text-zinc-800">
                <span className="inline-flex items-center gap-1.5 bg-white border border-zinc-200 rounded-md px-3 py-1.5">
                  <Smartphone className="w-3.5 h-3.5 text-[#B87D2B]" />
                  Apple Pay
                </span>
                <span className="inline-flex items-center gap-1.5 bg-white border border-zinc-200 rounded-md px-3 py-1.5">
                  <Wallet className="w-3.5 h-3.5 text-[#B87D2B]" />
                  Venmo
                </span>
                <span className="inline-flex items-center gap-1.5 bg-white border border-zinc-200 rounded-md px-3 py-1.5">
                  <Building2 className="w-3.5 h-3.5 text-[#B87D2B]" />
                  Chime
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2 pt-2">
              <a
                href="#"
                className="w-9 h-9 rounded-md bg-white hover:bg-zinc-100 text-zinc-600 hover:text-[#B87D2B] border border-zinc-200 flex items-center justify-center transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="#"
                className="w-9 h-9 rounded-md bg-white hover:bg-zinc-100 text-zinc-600 hover:text-[#B87D2B] border border-zinc-200 flex items-center justify-center transition-colors"
                aria-label="Twitter"
              >
                <Twitter className="w-4 h-4" />
              </a>
              <a
                href="#"
                className="w-9 h-9 rounded-md bg-white hover:bg-zinc-100 text-zinc-600 hover:text-[#B87D2B] border border-zinc-200 flex items-center justify-center transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href="#"
                className="w-9 h-9 rounded-md bg-white hover:bg-zinc-100 text-zinc-600 hover:text-[#B87D2B] border border-zinc-200 flex items-center justify-center transition-colors"
                aria-label="YouTube"
              >
                <Youtube className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Shop Catalog */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-zinc-900 uppercase tracking-[0.14em]">
              Shop Catalog
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li>
                <Link href="/shop/torch-gummies" className="hover:text-[#B87D2B] transition-colors">
                  Torch Gummies
                </Link>
              </li>
              <li>
                <Link href="/shop/torch-carts" className="hover:text-[#B87D2B] transition-colors">
                  Torch Carts
                </Link>
              </li>
              <li>
                <Link href="/shop/torch-disposables" className="hover:text-[#B87D2B] transition-colors">
                  Torch Disposables
                </Link>
              </li>
              <li>
                <Link href="/shop/torch5-collection" className="hover:text-[#B87D2B] transition-colors">
                  Torch5 COLLECTION
                </Link>
              </li>
            </ul>
          </div>

          {/* Customer Care */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-zinc-900 uppercase tracking-[0.14em]">
              Customer Care
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li>
                <Link href="/cart" className="hover:text-[#B87D2B] transition-colors">
                  Shopping Cart
                </Link>
              </li>
              <li>
                <Link href="/checkout" className="hover:text-[#B87D2B] transition-colors">
                  Express Checkout
                </Link>
              </li>
              <li>
                <Link href="/shipping-policy" className="hover:text-[#B87D2B] transition-colors">
                  Shipping Policy
                </Link>
              </li>
              <li>
                <Link href="/lab-results" className="hover:text-[#B87D2B] transition-colors inline-flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                  Lab Results &amp; Batch COAs
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#B87D2B] transition-colors">
                  Contact Support
                </Link>
              </li>
            </ul>
          </div>

          {/* Policies */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-zinc-900 uppercase tracking-[0.14em]">
              Information
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li>
                <Link href="/about" className="hover:text-[#B87D2B] transition-colors">
                  About Torch Carts
                </Link>
              </li>
              <li>
                <Link href="/shipping-policy" className="hover:text-[#B87D2B] transition-colors">
                  Shipping &amp; Delivery
                </Link>
              </li>
              <li>
                <Link href="/legal/privacy" className="hover:text-[#B87D2B] transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/legal/terms" className="hover:text-[#B87D2B] transition-colors">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link href="/legal/farm-bill" className="hover:text-[#B87D2B] transition-colors">
                  2018 Farm Bill Compliance
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
