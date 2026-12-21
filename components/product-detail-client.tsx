'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Product } from '@/lib/products';
import { useCart } from '@/lib/cart-context';
import {
  Star,
  ShoppingBag,
  Heart,
  FileText,
  CheckCircle2,
  Truck,
  ShieldCheck,
  ArrowRight,
  Minus,
  Plus,
} from 'lucide-react';

interface ProductDetailClientProps {
  product: Product;
  relatedProducts: Product[];
}

export function ProductDetailClient({
  product,
  relatedProducts,
}: ProductDetailClientProps) {
  const router = useRouter();
  const { addToCart, toggleWishlist, isInWishlist } = useCart();

  const initialFlavor =
    (product.flavors && product.flavors[0]) || product.strainFlavor.split(' - ')[0];
  const [selectedFlavor, setSelectedFlavor] = useState<string>(initialFlavor);
  const [activeImage, setActiveImage] = useState<string>(product.image);
  const [quantity, setQuantity] = useState<number>(1);

  const inWishlist = isInWishlist(product.id);
  const gallery =
    product.galleryImages && product.galleryImages.length > 0
      ? product.galleryImages
      : [product.image];

  const handleBuyNow = () => {
    addToCart(product, selectedFlavor, quantity);
    router.push('/checkout');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-16">
      {/* Breadcrumb */}
      <nav
        aria-label="Breadcrumb"
        className="flex flex-wrap items-center gap-2 text-xs text-zinc-500"
      >
        <Link href="/" className="hover:text-[#B87D2B] transition-colors">
          Home
        </Link>
        <span>/</span>
        <Link href="/shop" className="hover:text-[#B87D2B] transition-colors">
          Shop
        </Link>
        <span>/</span>
        <Link
          href={`/shop/${product.category}`}
          className="hover:text-[#B87D2B] transition-colors"
        >
          {product.categoryName}
        </Link>
        <span>/</span>
        <span className="text-zinc-900 font-bold truncate max-w-[260px] sm:max-w-md">
          {product.name}
        </span>
      </nav>

      {/* Main Contiguous PDP Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Left: Sticky Gallery */}
        <div className="lg:col-span-6 space-y-4 lg:sticky lg:top-24">
          <div className="relative aspect-square w-full bg-zinc-50 border border-zinc-200 rounded-xl overflow-hidden">
            {product.badge && (
              <span className="absolute top-4 left-4 z-10 text-[11px] font-bold uppercase tracking-[0.12em] text-[#9F6A21] bg-white/95 border border-[#B87D2B]/35 px-3 py-1 rounded shadow-sm">
                {product.badge}
              </span>
            )}
            <Image
              src={activeImage}
              alt={product.name}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-contain p-8"
              referrerPolicy="no-referrer"
            />
          </div>

          {gallery.length > 1 && (
            <div className="flex items-center gap-3 overflow-x-auto pb-1">
              {gallery.map((img, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setActiveImage(img)}
                  className={`relative w-20 h-20 rounded-lg bg-zinc-50 border overflow-hidden shrink-0 transition-colors ${
                    activeImage === img
                      ? 'border-[#B87D2B]'
                      : 'border-zinc-200 hover:border-zinc-400'
                  }`}
                >
                  <Image
                    src={img}
                    alt={`${product.name} preview ${idx + 1}`}
                    fill
                    sizes="80px"
                    className="object-contain p-2"
                    referrerPolicy="no-referrer"
                  />
                </button>
              ))}
            </div>
          )}

          {/* Quick Spec Strip */}
          <div className="grid grid-cols-2 gap-3 bg-zinc-50 border border-zinc-200 rounded-xl p-4 text-xs">
            <div>
              <p className="text-zinc-500">Potency</p>
              <p className="font-bold text-zinc-900 mt-0.5">{product.thcContent}</p>
            </div>
            <div>
              <p className="text-zinc-500">Lab Batch COA</p>
              <p className="font-bold text-emerald-700 mt-0.5">{product.labBatch}</p>
            </div>
          </div>
        </div>

        {/* Right: Contiguous Purchase Module */}
        <div className="lg:col-span-6 space-y-6">
          <div className="space-y-2 border-b border-zinc-200 pb-6">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#B87D2B]">
              {product.categoryName} · {product.strain} · {product.capacity}
            </p>
            <h1 className="text-2xl sm:text-4xl font-bold text-zinc-900 leading-tight">
              {product.name}
            </h1>
            <p className="text-sm font-bold text-zinc-600">{product.strainFlavor}</p>

            <div className="flex items-center gap-2 pt-1">
              <div className="flex items-center text-[#B87D2B]">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-[#B87D2B] text-[#B87D2B]" />
                ))}
              </div>
              <span className="text-sm font-bold text-zinc-900 tabular-nums">
                {product.rating.toFixed(1)}
              </span>
              <span className="text-xs text-zinc-500 tabular-nums">
                ({product.reviewsCount} verified reviews)
              </span>
            </div>

            <div className="flex items-baseline gap-3 pt-3 tabular-nums">
              <span className="text-3xl font-bold text-zinc-900">
                ${product.price.toFixed(2)}
              </span>
              {product.originalPrice > product.price && (
                <span className="text-base text-zinc-400 line-through">
                  ${product.originalPrice.toFixed(2)}
                </span>
              )}
              <span className="text-xs font-bold text-emerald-700 ml-auto">In Stock</span>
            </div>
          </div>

          {/* Flavor / Strain Selection */}
          {product.flavors && product.flavors.length > 0 && (
            <div className="space-y-2.5">
              <label className="text-xs font-bold uppercase tracking-[0.12em] text-zinc-700 block">
                Selected Strain / Flavor:{' '}
                <span className="text-[#B87D2B]">{selectedFlavor}</span>
              </label>
              <div className="flex flex-wrap gap-2">
                {product.flavors.map((flavor) => (
                  <button
                    key={flavor}
                    type="button"
                    onClick={() => setSelectedFlavor(flavor)}
                    className={`px-3.5 py-2 text-xs font-bold rounded-md border transition-colors ${
                      selectedFlavor === flavor
                        ? 'bg-[#B87D2B] text-white border-[#B87D2B]'
                        : 'bg-white text-zinc-700 border-zinc-300 hover:border-zinc-500'
                    }`}
                  >
                    {flavor}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Quantity + Primary Purchase Actions */}
          <div className="space-y-3 pt-1">
            <div className="flex flex-wrap items-center gap-3">
              <div className="inline-flex items-center bg-zinc-50 border border-zinc-300 rounded-md">
                <button
                  type="button"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="p-3 text-zinc-600 hover:text-zinc-950"
                  aria-label="Decrease quantity"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="px-4 text-sm font-bold text-zinc-900 tabular-nums">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity(quantity + 1)}
                  className="p-3 text-zinc-600 hover:text-zinc-950"
                  aria-label="Increase quantity"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              <button
                type="button"
                onClick={() => addToCart(product, selectedFlavor, quantity)}
                className="flex-1 bg-[#B87D2B] hover:bg-[#9F6A21] text-white font-bold text-xs uppercase tracking-[0.1em] py-3.5 px-6 rounded-md transition-colors inline-flex items-center justify-center gap-2 tabular-nums"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Add to Cart — ${(product.price * quantity).toFixed(2)}</span>
              </button>

              <button
                type="button"
                onClick={() => toggleWishlist(product.id)}
                className={`p-3.5 rounded-md border transition-colors ${
                  inWishlist
                    ? 'bg-amber-50 border-[#B87D2B] text-[#B87D2B]'
                    : 'bg-white border-zinc-300 text-zinc-600 hover:text-zinc-900'
                }`}
                aria-label="Toggle Wishlist"
              >
                <Heart className={`w-4 h-4 ${inWishlist ? 'fill-[#B87D2B]' : ''}`} />
              </button>
            </div>

            <button
              type="button"
              onClick={handleBuyNow}
              className="w-full bg-zinc-900 hover:bg-zinc-800 text-white font-bold text-xs uppercase tracking-[0.12em] py-3.5 rounded-md transition-colors inline-flex items-center justify-center gap-2"
            >
              <span>Express Checkout (Apple Pay · Venmo · Chime)</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Description */}
          <div className="space-y-3 pt-4 border-t border-zinc-200">
            <h2 className="text-base font-bold text-zinc-900">Product Overview</h2>
            <p className="text-sm text-zinc-600 leading-relaxed">{product.description}</p>

            {product.features && product.features.length > 0 && (
              <ul className="space-y-2 pt-2">
                {product.features.map((feat, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-sm text-zinc-700">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Terpenes */}
          {product.terpenes && product.terpenes.length > 0 && (
            <div className="space-y-2.5 pt-4 border-t border-zinc-200">
              <h2 className="text-sm font-bold text-zinc-900">Terpene Breakdown</h2>
              <div className="flex flex-wrap gap-2">
                {product.terpenes.map((terp) => (
                  <span
                    key={terp.name}
                    className="bg-zinc-50 border border-zinc-200 rounded-md px-3 py-1.5 text-xs text-zinc-700"
                  >
                    {terp.name}: <strong className="text-[#B87D2B]">{terp.percentage}</strong>
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Shipping & COA Trust Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-4 border-t border-zinc-200 text-xs">
            <Link
              href="/shipping-policy"
              className="flex items-center gap-2.5 bg-zinc-50 border border-zinc-200 rounded-lg p-3.5 hover:border-[#B87D2B] transition-colors"
            >
              <Truck className="w-4 h-4 text-[#B87D2B] shrink-0" />
              <div>
                <p className="font-bold text-zinc-900">Free Shipping Over $50</p>
                <p className="text-zinc-500">Discreet 24–48h US dispatch</p>
              </div>
            </Link>

            <Link
              href="/lab-results"
              className="flex items-center gap-2.5 bg-zinc-50 border border-zinc-200 rounded-lg p-3.5 hover:border-[#B87D2B] transition-colors"
            >
              <FileText className="w-4 h-4 text-emerald-600 shrink-0" />
              <div>
                <p className="font-bold text-zinc-900">3rd-Party Lab COA</p>
                <p className="text-zinc-500">Batch {product.labBatch}</p>
              </div>
            </Link>
          </div>

          <div className="flex items-center gap-2 text-xs text-zinc-500">
            <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>2018 Farm Bill compliant (&lt;0.3% Delta-9 THC). Adults 21+ only.</span>
          </div>
        </div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="pt-12 border-t border-zinc-200 space-y-6">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#B87D2B]">
                More From {product.categoryName}
              </p>
              <h2 className="text-2xl font-bold text-zinc-900 mt-1">Related Products</h2>
            </div>
            <Link
              href={`/shop/${product.category}`}
              className="text-xs font-bold text-[#B87D2B] hover:underline inline-flex items-center gap-1"
            >
              <span>View Category</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedProducts.map((rel) => (
              <Link
                key={rel.id}
                href={`/products/${rel.slug}`}
                className="group bg-white border border-zinc-200 hover:border-[#B87D2B] rounded-xl overflow-hidden transition-all hover:-translate-y-0.5 flex flex-col justify-between"
              >
                <div className="relative h-52 w-full bg-zinc-50 border-b border-zinc-100">
                  <Image
                    src={rel.image}
                    alt={rel.name}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-contain p-4 group-hover:scale-105 transition-transform duration-300"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="p-4 space-y-2">
                  <p className="text-[11px] text-zinc-500 truncate">
                    {rel.strain} · {rel.capacity}
                  </p>
                  <h3 className="font-bold text-sm text-zinc-900 line-clamp-2 group-hover:text-[#B87D2B] transition-colors">
                    {rel.name}
                  </h3>
                  <p className="text-base font-bold text-zinc-900 tabular-nums">
                    ${rel.price.toFixed(2)}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
