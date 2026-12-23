'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { PRODUCTS } from '@/lib/products';
import { useCart } from '@/lib/cart-context';
import { Search, X, ShoppingBag, Filter } from 'lucide-react';

export function SearchOverlay() {
  const { isSearchOpen, setIsSearchOpen, addToCart } = useCart();
  const [searchTerm, setSearchTerm] = useState('');
  const [strainFilter, setStrainFilter] = useState<string>('all');

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((product) => {
      const q = searchTerm.toLowerCase();
      const matchesText =
        product.name.toLowerCase().includes(q) ||
        product.strainFlavor.toLowerCase().includes(q) ||
        product.categoryName.toLowerCase().includes(q) ||
        product.description.toLowerCase().includes(q);

      const matchesStrain = strainFilter === 'all' || product.strain === strainFilter;

      return matchesText && matchesStrain;
    });
  }, [searchTerm, strainFilter]);

  if (!isSearchOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-white/95 backdrop-blur-xl p-4 sm:p-6 md:p-10">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-zinc-200">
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
            <h2 className="text-lg font-bold text-zinc-900">Search Catalog</h2>
          </div>

          <button
            type="button"
            onClick={() => setIsSearchOpen(false)}
            className="p-2 rounded-md text-zinc-600 hover:text-zinc-900 bg-zinc-50 border border-zinc-200 transition-colors"
            aria-label="Close search overlay"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Input */}
        <div className="relative">
          <Search className="w-5 h-5 text-[#B87D2B] absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            autoFocus
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search strain, flavor, Torch5, carts, disposables, gummies..."
            className="w-full pl-12 pr-12 py-4 bg-white border border-zinc-300 focus:border-[#B87D2B] rounded-lg text-sm text-zinc-900 placeholder-zinc-400 focus:outline-none"
          />
          {searchTerm && (
            <button
              type="button"
              onClick={() => setSearchTerm('')}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-zinc-900"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Strain Filter */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar text-xs">
          <span className="text-zinc-500 flex items-center gap-1.5 shrink-0 font-bold text-[11px] uppercase mr-1">
            <Filter className="w-3.5 h-3.5 text-[#B87D2B]" /> Strain:
          </span>
          {(['all', 'Sativa', 'Indica', 'Hybrid'] as const).map((strain) => (
            <button
              type="button"
              key={strain}
              onClick={() => setStrainFilter(strain)}
              className={`px-3.5 py-1.5 rounded-md border font-bold transition-colors ${
                strainFilter === strain
                  ? 'bg-[#B87D2B] text-white border-[#B87D2B]'
                  : 'bg-white text-zinc-700 border-zinc-200 hover:text-zinc-950'
              }`}
            >
              {strain === 'all' ? 'All Strains' : strain}
            </button>
          ))}
        </div>

        {/* Popular Searches */}
        {!searchTerm && (
          <div className="space-y-2.5">
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-zinc-500">
              Popular Searches
            </p>
            <div className="flex flex-wrap gap-2">
              {[
                'Torch5',
                'Live Resin',
                'Sour Diesel',
                'Guava Gelato',
                'Liquid Diamonds',
                'Hulk Gummies',
              ].map((tag) => (
                <button
                  type="button"
                  key={tag}
                  onClick={() => setSearchTerm(tag)}
                  className="bg-zinc-50 hover:border-[#B87D2B] text-zinc-700 border border-zinc-200 rounded-md text-xs font-bold px-3 py-1.5 transition-colors"
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Results */}
        <div className="space-y-4 pt-4 border-t border-zinc-200">
          <p className="text-xs text-zinc-500 tabular-nums">
            Showing {filteredProducts.length} matching products
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredProducts.slice(0, 24).map((product) => (
              <div
                key={product.id}
                className="bg-white border border-zinc-200 hover:border-[#B87D2B] rounded-lg p-3.5 flex gap-4 items-center transition-colors"
              >
                <Link
                  href={`/products/${product.slug}`}
                  onClick={() => setIsSearchOpen(false)}
                  className="relative w-18 h-18 bg-zinc-50 rounded-md overflow-hidden shrink-0 border border-zinc-200 block"
                >
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    sizes="72px"
                    className="object-contain p-1.5"
                    referrerPolicy="no-referrer"
                  />
                </Link>

                <div className="flex-1 min-w-0">
                  <Link
                    href={`/products/${product.slug}`}
                    onClick={() => setIsSearchOpen(false)}
                    className="block"
                  >
                    <h4 className="font-bold text-zinc-900 text-sm truncate hover:text-[#B87D2B] transition-colors">
                      {product.name}
                    </h4>
                  </Link>
                  <p className="text-xs text-zinc-600 truncate mt-0.5">{product.strainFlavor}</p>
                  <div className="flex items-center gap-2 mt-1.5 tabular-nums text-xs">
                    <span className="font-bold text-[#B87D2B]">${product.price.toFixed(2)}</span>
                    <span className="text-zinc-500">· {product.capacity}</span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => addToCart(product)}
                  className="bg-[#B87D2B] hover:bg-[#9F6A21] text-white p-2.5 rounded-md transition-colors shrink-0"
                  aria-label="Add to cart"
                >
                  <ShoppingBag className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
