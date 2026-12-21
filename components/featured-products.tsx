'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { PRODUCTS, Product } from '@/lib/products';
import { useCart } from '@/lib/cart-context';
import { Star, ShoppingBag, Eye, Heart, ArrowRight } from 'lucide-react';

interface FeaturedProductsProps {
  onQuickView?: (product: Product) => void;
}

const CATEGORIES = [
  { id: 'all', label: 'All Featured' },
  { id: 'torch-disposables', label: 'Torch Disposables' },
  { id: 'torch-carts', label: 'Torch Carts' },
  { id: 'torch5-collection', label: 'Torch5 Collection' },
  { id: 'torch-gummies', label: 'Torch Gummies' },
] as const;

export function FeaturedProducts({ onQuickView }: FeaturedProductsProps) {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const { addToCart, toggleWishlist, isInWishlist } = useCart();

  // Strictly 8 curated featured products aligned 4 per row (2 rows of 4 on desktop)
  const featuredEightAll = useMemo(() => {
    const curated: Product[] = [];
    const pickFrom = (cat: Product['category'], count: number) => {
      const matches = PRODUCTS.filter((p) => p.category === cat).slice(0, count);
      curated.push(...matches);
    };
    pickFrom('torch-disposables', 2);
    pickFrom('torch-carts', 2);
    pickFrom('torch5-collection', 2);
    pickFrom('torch-gummies', 2);

    if (curated.length < 8) {
      for (const product of PRODUCTS) {
        if (curated.length >= 8) break;
        if (!curated.some((item) => item.id === product.id)) {
          curated.push(product);
        }
      }
    }
    return curated.slice(0, 8);
  }, []);

  const displayedProducts = useMemo(() => {
    if (activeCategory === 'all') {
      return featuredEightAll;
    }
    return PRODUCTS.filter((p) => p.category === activeCategory).slice(0, 8);
  }, [activeCategory, featuredEightAll]);

  return (
    <section
      id="featured-products-section"
      className="py-16 sm:py-20 bg-zinc-50/70 border-b border-zinc-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#B87D2B] mb-2">
            Signature Selection
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-zinc-900 tracking-tight">
            Featured Products
          </h2>
          <p className="text-sm text-zinc-600 mt-2.5 leading-relaxed">
            Pure THC-A liquid diamonds and cold-cured live resin terpenes crafted for authentic
            strain profiles and reliable performance.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex items-center justify-start md:justify-center gap-2 overflow-x-auto pb-3 mb-10 no-scrollbar">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setActiveCategory(cat.id)}
              className={`px-4 py-2 text-xs font-bold tracking-wide rounded-md transition-colors whitespace-nowrap border shrink-0 ${
                activeCategory === cat.id
                  ? 'bg-[#B87D2B] text-white border-[#B87D2B]'
                  : 'bg-white text-zinc-700 border-zinc-200 hover:border-zinc-400 hover:text-zinc-950'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Strictly 4 Products Per Row on Desktop (2 Rows x 4 Columns = 8 Featured Products) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {displayedProducts.map((product) => {
            const inWishlist = isInWishlist(product.id);
            const defaultFlavor =
              (product.flavors && product.flavors[0]) || product.strainFlavor;

            return (
              <div
                key={product.id}
                className="group relative bg-white border border-zinc-200 hover:border-[#B87D2B]/70 hover:shadow-[0_12px_32px_-12px_rgba(0,0,0,0.1)] rounded-xl overflow-hidden transition-all duration-300 hover:-translate-y-0.5 flex flex-col justify-between"
              >
                {/* Product Image Stage */}
                <div className="relative h-60 w-full bg-zinc-50 border-b border-zinc-100 overflow-hidden">
                  {product.badge && (
                    <span className="absolute top-3 left-3 z-10 text-[10px] font-bold uppercase tracking-[0.12em] text-[#9F6A21] bg-white/95 backdrop-blur-sm border border-[#B87D2B]/35 px-2.5 py-1 rounded shadow-sm">
                      {product.badge}
                    </span>
                  )}

                  <button
                    type="button"
                    onClick={() => toggleWishlist(product.id)}
                    className="absolute top-3 right-3 z-10 p-2 rounded-md bg-white/95 backdrop-blur-sm border border-zinc-200 text-zinc-500 hover:text-[#B87D2B] transition-colors shadow-sm"
                    aria-label="Save to Wishlist"
                  >
                    <Heart
                      className={`w-3.5 h-3.5 ${
                        inWishlist ? 'fill-[#B87D2B] text-[#B87D2B]' : ''
                      }`}
                    />
                  </button>

                  <Link
                    href={`/products/${product.slug}`}
                    className="block relative w-full h-full"
                    aria-label={`View ${product.name}`}
                  >
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-contain p-5 group-hover:scale-105 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                  </Link>

                  {/* Non-blocking Quick View Hover Button */}
                  {onQuickView && (
                    <button
                      type="button"
                      onClick={() => onQuickView(product)}
                      className="absolute bottom-3 left-1/2 -translate-x-1/2 z-10 opacity-0 group-hover:opacity-100 focus:opacity-100 bg-white/95 hover:bg-[#B87D2B] text-zinc-900 hover:text-white px-3.5 py-2 rounded-md border border-zinc-200 hover:border-[#B87D2B] text-[11px] font-bold uppercase tracking-[0.1em] inline-flex items-center gap-1.5 transition-all shadow-md whitespace-nowrap"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>Quick View</span>
                    </button>
                  )}
                </div>

                {/* Product Details */}
                <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-[0.08em] text-zinc-500 truncate">
                      {product.categoryName} · {product.strain}
                    </p>

                    <Link
                      href={`/products/${product.slug}`}
                      className="text-left block w-full mt-1.5"
                    >
                      <h3 className="font-bold text-zinc-900 text-[15px] leading-snug line-clamp-2 group-hover:text-[#B87D2B] transition-colors">
                        {product.name}
                      </h3>
                    </Link>

                    <p className="text-xs text-zinc-600 mt-1 truncate">{product.strainFlavor}</p>

                    <div className="flex items-center gap-1.5 mt-2.5">
                      <Star className="w-3.5 h-3.5 fill-[#B87D2B] text-[#B87D2B]" />
                      <span className="text-xs font-bold text-zinc-800 tabular-nums">
                        {product.rating.toFixed(1)}
                      </span>
                      <span className="text-[11px] text-zinc-500 tabular-nums">
                        ({product.reviewsCount}) · {product.capacity}
                      </span>
                    </div>
                  </div>

                  {/* Price & Add to Cart */}
                  <div className="pt-3.5 border-t border-zinc-100 flex items-center justify-between gap-2">
                    <div className="tabular-nums">
                      <span className="text-base font-bold text-zinc-900 block leading-none">
                        ${product.price.toFixed(2)}
                      </span>
                      {product.originalPrice > product.price && (
                        <span className="text-[11px] text-zinc-400 line-through block mt-1">
                          ${product.originalPrice.toFixed(2)}
                        </span>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => addToCart(product, defaultFlavor, 1)}
                      className="bg-[#B87D2B] hover:bg-[#9F6A21] text-white font-bold text-xs uppercase tracking-[0.08em] px-3.5 py-2.5 rounded-md transition-colors inline-flex items-center gap-1.5 shrink-0"
                    >
                      <ShoppingBag className="w-3.5 h-3.5" />
                      <span>Add</span>
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Full Catalog CTA */}
        <div className="mt-12 text-center">
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 bg-white border border-zinc-300 hover:border-[#B87D2B] text-zinc-800 hover:text-[#B87D2B] text-xs font-bold uppercase tracking-[0.12em] px-7 py-3.5 rounded-md transition-colors"
          >
            <span>Explore All {PRODUCTS.length} Products</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
