'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { PRODUCT_CATEGORIES } from '@/lib/products';
import { Zap, Disc, Sparkles, Cookie, Flame, Cpu, ArrowRight, CupSoda } from 'lucide-react';

const ICON_MAP: Record<string, React.ReactNode> = {
  Zap: <Zap className="w-4 h-4 text-[#B87D2B]" />,
  Disc: <Disc className="w-4 h-4 text-[#B87D2B]" />,
  Sparkles: <Sparkles className="w-4 h-4 text-[#B87D2B]" />,
  Cookie: <Cookie className="w-4 h-4 text-[#B87D2B]" />,
  Flame: <Flame className="w-4 h-4 text-[#B87D2B]" />,
  Cpu: <Cpu className="w-4 h-4 text-[#B87D2B]" />,
  CupSoda: <CupSoda className="w-4 h-4 text-[#B87D2B]" />,
};

export function CategoryGrid() {
  return (
    <section
      id="categories-section"
      className="py-16 sm:py-20 bg-white border-b border-zinc-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-5 pb-6 border-b border-zinc-200">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#B87D2B] mb-2">
              Curated Collections
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-zinc-900 tracking-tight">
              Shop By Category
            </h2>
            <p className="text-sm text-zinc-600 mt-2 max-w-xl">
              From ultra-potent disposables and 510 liquid diamond carts to anniversary drops and
              high-potency gummies.
            </p>
          </div>

          <Link
            href="/shop"
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.12em] text-zinc-800 hover:text-[#B87D2B] border border-zinc-300 hover:border-[#B87D2B] px-5 py-3 rounded-md transition-colors self-start md:self-auto"
          >
            <span>View Full Catalog</span>
            <ArrowRight className="w-4 h-4 text-[#B87D2B]" />
          </Link>
        </div>

        {/* Category Cards Grid — Single Row of 4 on Desktop */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {PRODUCT_CATEGORIES.map((cat) => (
            <Link
              key={cat.id}
              href={`/shop/${cat.id}`}
              className="group relative bg-white border border-zinc-200 hover:border-[#B87D2B]/70 hover:shadow-[0_12px_32px_-12px_rgba(0,0,0,0.1)] rounded-xl overflow-hidden transition-all duration-300 hover:-translate-y-0.5 flex flex-col justify-between"
            >
              {/* Light Studio Image Stage */}
              <div className="relative h-52 w-full bg-zinc-50 border-b border-zinc-100 overflow-hidden">
                <Image
                  src={cat.image}
                  alt={cat.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 400px"
                  className="object-contain p-5 group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />

                <div className="absolute top-3.5 left-3.5 w-9 h-9 rounded-md bg-white/95 backdrop-blur-sm border border-zinc-200 flex items-center justify-center shadow-sm">
                  {ICON_MAP[cat.iconName] || <Flame className="w-4 h-4 text-[#B87D2B]" />}
                </div>
              </div>

              {/* Card Body */}
              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-lg font-bold text-zinc-900 group-hover:text-[#B87D2B] transition-colors">
                      {cat.name}
                    </h3>
                    <span className="text-xs tabular-nums text-zinc-500">
                      {cat.itemCount} items
                    </span>
                  </div>
                  <p className="text-xs text-zinc-600 mt-2 leading-relaxed line-clamp-2">
                    {cat.description}
                  </p>
                </div>

                <div className="pt-3.5 border-t border-zinc-100 flex items-center justify-between text-xs">
                  <span className="text-[11px] font-bold uppercase tracking-[0.1em] text-zinc-500">
                    Lab Verified COA
                  </span>
                  <span className="inline-flex items-center gap-1 font-bold text-zinc-800 group-hover:text-[#B87D2B] transition-colors">
                    Explore
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
