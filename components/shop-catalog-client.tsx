'use client';

import React, { useMemo, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { AnnouncementBar } from '@/components/announcement-bar';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { CartDrawer } from '@/components/cart-drawer';
import { SearchOverlay } from '@/components/search-overlay';
import { AgeGateModal } from '@/components/age-gate-modal';
import { ProductModal } from '@/components/product-modal';
import { Toast } from '@/components/toast';
import { PRODUCTS, PRODUCT_CATEGORIES, Product } from '@/lib/products';
import { useCart } from '@/lib/cart-context';
import {
  Star,
  ShoppingBag,
  Eye,
  Search,
  X,
  ShieldCheck,
  Award,
  Heart,
} from 'lucide-react';

interface ShopCatalogClientProps {
  routeCategory?: string;
}

export function ShopCatalogClient({ routeCategory }: ShopCatalogClientProps) {
  const router = useRouter();
  const searchParams = useSearchParams();

  // Derive active filter values directly from the URL so Back/Forward & refreshes always stay in sync
  const queryCategory = searchParams.get('category');
  const selectedCategory = routeCategory || queryCategory || 'all';
  const selectedStrain = searchParams.get('strain') || 'all';
  const searchQuery = searchParams.get('q') || '';
  const sortBy = (searchParams.get('sort') || 'featured') as
    | 'featured'
    | 'price-asc'
    | 'price-desc'
    | 'rating';
  const wishlistOnly = searchParams.get('filter') === 'wishlist';

  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const { addToCart, toggleWishlist, isInWishlist, wishlist } = useCart();

  // Helper to update URL cleanly (supports path-based category routes + query parameters)
  const navigateWithFilters = (updates: {
    category?: string;
    strain?: string;
    q?: string;
    sort?: string;
    wishlistOnly?: boolean;
  }) => {
    const nextCategory = updates.category !== undefined ? updates.category : selectedCategory;
    const nextStrain = updates.strain !== undefined ? updates.strain : selectedStrain;
    const nextQ = updates.q !== undefined ? updates.q : searchQuery;
    const nextSort = updates.sort !== undefined ? updates.sort : sortBy;
    const nextWishlist =
      updates.wishlistOnly !== undefined ? updates.wishlistOnly : wishlistOnly;

    const basePath = nextCategory === 'all' ? '/shop' : `/shop/${nextCategory}`;
    const params = new URLSearchParams();
    if (nextStrain !== 'all') params.set('strain', nextStrain);
    if (nextQ.trim()) params.set('q', nextQ.trim());
    if (nextSort !== 'featured') params.set('sort', nextSort);
    if (nextWishlist) params.set('filter', 'wishlist');

    const queryString = params.toString();
    router.push(queryString ? `${basePath}?${queryString}` : basePath, { scroll: false });
  };

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((product) => {
      if (selectedCategory !== 'all' && product.category !== selectedCategory) {
        return false;
      }
      if (wishlistOnly && !wishlist.includes(product.id)) {
        return false;
      }
      if (
        selectedStrain !== 'all' &&
        product.strain.toLowerCase() !== selectedStrain.toLowerCase()
      ) {
        return false;
      }
      if (searchQuery.trim() !== '') {
        const query = searchQuery.toLowerCase();
        const matchesName = product.name.toLowerCase().includes(query);
        const matchesStrain = product.strainFlavor.toLowerCase().includes(query);
        const matchesDesc = product.description.toLowerCase().includes(query);
        const matchesFlavors = product.flavors?.some((f) => f.toLowerCase().includes(query));
        if (!matchesName && !matchesStrain && !matchesDesc && !matchesFlavors) {
          return false;
        }
      }
      return true;
    }).sort((a, b) => {
      if (sortBy === 'price-asc') return a.price - b.price;
      if (sortBy === 'price-desc') return b.price - a.price;
      if (sortBy === 'rating') return b.rating - a.rating;
      return 0;
    });
  }, [selectedCategory, selectedStrain, searchQuery, sortBy, wishlistOnly, wishlist]);

  const currentCategoryObj = PRODUCT_CATEGORIES.find((c) => c.id === selectedCategory);

  return (
    <div className="min-h-screen bg-white text-zinc-900 flex flex-col font-sans">
      <AnnouncementBar />
      <Header />

      {/* Shop Header */}
      <section className="bg-zinc-50 border-b border-zinc-200 pt-10 pb-10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 text-xs text-zinc-500 mb-4"
          >
            <Link href="/" className="hover:text-[#B87D2B] transition-colors">
              Home
            </Link>
            <span>/</span>
            <Link href="/shop" className="hover:text-[#B87D2B] transition-colors">
              Shop
            </Link>
            {currentCategoryObj && (
              <>
                <span>/</span>
                <span className="text-zinc-900 font-bold">{currentCategoryObj.name}</span>
              </>
            )}
          </nav>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <p className="text-[#B87D2B] text-xs font-bold uppercase tracking-[0.18em] mb-2">
                Official Torch Carts Catalog
              </p>
              <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-zinc-900">
                {wishlistOnly
                  ? 'Saved Wishlist'
                  : currentCategoryObj
                  ? currentCategoryObj.name
                  : 'All Products & Collections'}
              </h1>
              <p className="text-sm text-zinc-600 mt-2.5 max-w-2xl leading-relaxed">
                {currentCategoryObj
                  ? currentCategoryObj.description
                  : 'Explore our full lineup of Torch Gummies, Vape Carts, Disposables, and Torch5 Anniversary releases.'}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 text-xs text-zinc-600 font-bold">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                Lab COA Verified
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Award className="w-4 h-4 text-[#B87D2B]" />
                2018 Farm Bill Compliant
              </span>
            </div>
          </div>

          {/* URL-Backed Category Tabs */}
          <div className="mt-8 flex items-center gap-2 overflow-x-auto pb-2 no-scrollbar">
            <Link
              href="/shop"
              className={`px-4 py-2 text-xs font-bold rounded-md whitespace-nowrap transition-colors border ${
                selectedCategory === 'all' && !wishlistOnly
                  ? 'bg-[#B87D2B] text-white border-[#B87D2B]'
                  : 'bg-white text-zinc-700 border-zinc-200 hover:border-zinc-400 hover:text-zinc-950'
              }`}
            >
              All Products ({PRODUCTS.length})
            </Link>
            {PRODUCT_CATEGORIES.map((cat) => {
              const count = PRODUCTS.filter((p) => p.category === cat.id).length;
              return (
                <Link
                  key={cat.id}
                  href={`/shop/${cat.id}`}
                  className={`px-4 py-2 text-xs font-bold rounded-md whitespace-nowrap transition-colors border ${
                    selectedCategory === cat.id && !wishlistOnly
                      ? 'bg-[#B87D2B] text-white border-[#B87D2B]'
                      : 'bg-white text-zinc-700 border-zinc-200 hover:border-zinc-400 hover:text-zinc-950'
                  }`}
                >
                  {cat.name} ({count})
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Main Catalog Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex-1 w-full">
        {/* Controls Bar */}
        <div className="bg-zinc-50 border border-zinc-200 rounded-xl p-4 mb-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="relative w-full md:w-80">
            <Search className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search strains, flavors..."
              value={searchQuery}
              onChange={(e) => navigateWithFilters({ q: e.target.value })}
              className="w-full bg-white border border-zinc-300 rounded-md text-zinc-900 pl-10 pr-9 py-2.5 text-xs placeholder:text-zinc-400 focus:outline-none focus:border-[#B87D2B]"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => navigateWithFilters({ q: '' })}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-900"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-3 w-full md:w-auto justify-between md:justify-end">
            <div className="flex items-center gap-2 text-xs">
              <span className="text-zinc-500 font-bold text-[11px] uppercase">Strain:</span>
              <select
                value={selectedStrain}
                onChange={(e) => navigateWithFilters({ strain: e.target.value })}
                className="bg-white border border-zinc-300 rounded-md text-zinc-800 text-xs px-3 py-2 focus:outline-none focus:border-[#B87D2B]"
              >
                <option value="all">All Strains</option>
                <option value="sativa">Sativa</option>
                <option value="indica">Indica</option>
                <option value="hybrid">Hybrid</option>
              </select>
            </div>

            <div className="flex items-center gap-2 text-xs">
              <span className="text-zinc-500 font-bold text-[11px] uppercase">Sort:</span>
              <select
                value={sortBy}
                onChange={(e) => navigateWithFilters({ sort: e.target.value })}
                className="bg-white border border-zinc-300 rounded-md text-zinc-800 text-xs px-3 py-2 focus:outline-none focus:border-[#B87D2B]"
              >
                <option value="featured">Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="rating">Top Rated</option>
              </select>
            </div>
          </div>
        </div>

        {/* Results Count */}
        <div className="flex items-center justify-between mb-6 text-xs text-zinc-500 tabular-nums">
          <span>Showing {filteredProducts.length} products</span>
          {(selectedCategory !== 'all' ||
            selectedStrain !== 'all' ||
            searchQuery ||
            wishlistOnly) && (
            <Link
              href="/shop"
              className="text-[#B87D2B] hover:underline inline-flex items-center gap-1 font-bold"
            >
              <X className="w-3.5 h-3.5" /> Clear Filters
            </Link>
          )}
        </div>

        {filteredProducts.length === 0 ? (
          <div className="bg-zinc-50 border border-zinc-200 rounded-xl p-12 text-center my-8">
            <Search className="w-9 h-9 text-zinc-400 mx-auto mb-3" />
            <h3 className="text-lg font-bold text-zinc-900">No Products Found</h3>
            <p className="text-xs text-zinc-600 mt-1.5 max-w-sm mx-auto">
              No products matched your current filter selection. Try clearing your filters or
              searching for another flavor.
            </p>
            <Link
              href="/shop"
              className="inline-block mt-5 bg-[#B87D2B] hover:bg-[#9F6A21] text-white text-xs font-bold uppercase tracking-[0.1em] px-6 py-2.5 rounded-md transition-colors"
            >
              Reset All Filters
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredProducts.map((product) => {
              const defaultFlavor = product.flavors ? product.flavors[0] : product.strainFlavor;
              const inWishlist = isInWishlist(product.id);
              return (
                <div
                  key={product.id}
                  className="bg-white border border-zinc-200 hover:border-[#B87D2B]/70 hover:shadow-[0_12px_32px_-12px_rgba(0,0,0,0.1)] rounded-xl overflow-hidden transition-all duration-300 hover:-translate-y-0.5 flex flex-col justify-between group"
                >
                  <div className="relative h-60 w-full bg-zinc-50 border-b border-zinc-100 overflow-hidden">
                    {product.badge && (
                      <span className="absolute top-3 left-3 z-10 text-[10px] font-bold uppercase tracking-[0.12em] text-[#9F6A21] bg-white/95 backdrop-blur-sm border border-[#B87D2B]/35 px-2.5 py-1 rounded shadow-sm pointer-events-none">
                        {product.badge}
                      </span>
                    )}

                    <button
                      type="button"
                      onClick={() => toggleWishlist(product.id)}
                      className="absolute top-3 right-3 z-20 p-2 rounded-md bg-white/95 backdrop-blur-sm border border-zinc-200 text-zinc-500 hover:text-[#B87D2B] transition-colors shadow-sm"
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

                    <div className="absolute inset-x-3 bottom-3 z-10 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <button
                        type="button"
                        onClick={() => setQuickViewProduct(product)}
                        className="bg-white/95 hover:bg-[#B87D2B] text-zinc-900 hover:text-white px-3.5 py-2 rounded-md border border-zinc-200 hover:border-[#B87D2B] text-[11px] font-bold uppercase tracking-[0.1em] inline-flex items-center gap-1.5 transition-colors shadow-md"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>Quick View</span>
                      </button>
                    </div>
                  </div>

                  <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-[0.08em] text-zinc-500 truncate">
                        {product.categoryName} · {product.strain}
                      </p>

                      <Link href={`/products/${product.slug}`} className="block mt-1.5">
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
        )}
      </section>

      <Footer />
      <CartDrawer />
      <SearchOverlay />
      <AgeGateModal />
      <ProductModal product={quickViewProduct} onClose={() => setQuickViewProduct(null)} />
      <Toast />
    </div>
  );
}
