'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import heroCover from '@/public/hero-cover.jpg';
import { ArrowRight, ShieldCheck, Award, Sparkles } from 'lucide-react';

export function Hero() {
  return (
    <section
      id="hero-section"
      aria-label="Torch Carts Featured Hero"
      className="relative w-full overflow-hidden bg-white border-b border-zinc-200 aspect-[16/9] md:aspect-auto md:h-[calc(100svh-108px)] md:min-h-[480px] md:max-h-[860px]"
    >
      {/* Accessible Page H1 for Search & Screen Readers */}
      <h1 className="sr-only">
        Torch Carts — Premium Vape Cartridges, THC-A Live Resin Disposables &amp; Liquid Diamonds
      </h1>

      {/* Full-Bleed Hero Cover Background Image (Zero-Scroll Fit) */}
      <Link
        href="/shop"
        aria-label="Explore the Torch Carts collection"
        className="absolute inset-0 block group"
        id="hero-cover-link"
      >
        <Image
          src={heroCover}
          alt="Torch Carts Premium Vape Cartridges — Alien OG, White Grape, and Pineapple Express Live Resin"
          fill
          priority
          placeholder="blur"
          sizes="100vw"
          className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.015]"
          referrerPolicy="no-referrer"
        />

        {/* Subtle Bottom Edge Scrim Only — Keeps Complete Cover Artwork Unobstructed */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-28 sm:h-32 bg-gradient-to-t from-black/80 via-black/40 to-transparent pointer-events-none"
        />
      </Link>

      {/* Slim Bottom Utility & Quick-Shop Strip Anchored Inside Zero-Scroll Viewport */}
      <div className="absolute inset-x-0 bottom-0 z-10 pointer-events-none">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-3.5 sm:pb-5 pt-4 flex flex-col sm:flex-row items-center justify-between gap-3 pointer-events-auto">
          <div className="hidden md:flex items-center gap-5 text-xs text-white">
            <span className="inline-flex items-center gap-1.5 font-bold">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
              Lab COA Verified
            </span>
            <span className="inline-flex items-center gap-1.5 font-bold">
              <Award className="w-3.5 h-3.5 text-[#E5B263] shrink-0" />
              2018 Farm Bill
            </span>
            <span className="inline-flex items-center gap-1.5 font-bold">
              <Sparkles className="w-3.5 h-3.5 text-[#E5B263] shrink-0" />
              21+ Discreet Shipping
            </span>
          </div>

          <div className="flex items-center gap-2.5 w-full sm:w-auto justify-center sm:justify-end">
            <Link
              href="/shop"
              className="bg-white hover:bg-zinc-100 text-zinc-900 py-2.5 px-5 rounded-md font-bold uppercase tracking-[0.1em] text-[11px] sm:text-xs transition-colors inline-flex items-center justify-center gap-1.5 shadow-lg"
              id="hero-primary-cta"
            >
              <span>Shop All Products</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#B87D2B]" />
            </Link>

            <Link
              href="/shop/torch5-collection"
              className="bg-[#B87D2B] hover:bg-[#9F6A21] text-white py-2.5 px-4 rounded-md font-bold uppercase tracking-[0.1em] text-[11px] sm:text-xs transition-colors inline-flex items-center justify-center shadow-lg"
              id="hero-secondary-cta"
            >
              Torch5 Collection
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
