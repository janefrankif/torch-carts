'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Product } from '@/lib/products';
import { useCart } from '@/lib/cart-context';
import { X, Star, ShoppingBag, FileText, Heart, ArrowUpRight } from 'lucide-react';

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
}

export function ProductModal({ product, onClose }: ProductModalProps) {
  const { addToCart, toggleWishlist, isInWishlist } = useCart();
  const [selectedFlavor, setSelectedFlavor] = useState<string>('');
  const [activeImg, setActiveImg] = useState<string>('');
  const [quantity, setQuantity] = useState<number>(1);

  if (!product) return null;

  const currentImg = activeImg || product.image;
  const currentFlavor =
    selectedFlavor ||
    (product.flavors && product.flavors[0]) ||
    product.strainFlavor.split(' - ')[0];

  const handleAddToCart = () => {
    addToCart(product, currentFlavor, quantity);
    onClose();
  };

  const inWishlist = isInWishlist(product.id);

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-zinc-950/55 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6">
      <div className="absolute inset-0" onClick={onClose} />

      <div className="relative w-full max-w-3xl bg-white border border-zinc-200 rounded-xl shadow-2xl overflow-hidden z-10 grid grid-cols-1 md:grid-cols-12">
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2 rounded-md text-zinc-500 hover:text-zinc-900 bg-white border border-zinc-200 transition-colors"
          aria-label="Close modal"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Image Panel */}
        <div className="md:col-span-5 bg-zinc-50 p-6 flex flex-col justify-between border-b md:border-b-0 md:border-r border-zinc-200">
          <div>
            <div className="relative h-64 md:h-72 w-full rounded-lg overflow-hidden border border-zinc-200 bg-white">
              <Image
                src={currentImg}
                alt={product.name}
                fill
                sizes="(max-width: 768px) 100vw, 400px"
                className="object-contain p-5"
                referrerPolicy="no-referrer"
              />
              <span className="absolute top-3 left-3 bg-white/95 backdrop-blur-sm border border-[#B87D2B]/35 text-[#9F6A21] text-[10px] font-bold px-2.5 py-1 rounded uppercase tracking-[0.1em]">
                {product.capacity}
              </span>
            </div>

            {product.galleryImages && product.galleryImages.length > 1 && (
              <div className="flex gap-2 mt-3 overflow-x-auto pb-1">
                {product.galleryImages.map((img, idx) => (
                  <button
                    type="button"
                    key={idx}
                    onClick={() => setActiveImg(img)}
                    className={`relative w-14 h-14 rounded-md overflow-hidden border shrink-0 bg-white transition-colors ${
                      currentImg === img
                        ? 'border-[#B87D2B]'
                        : 'border-zinc-200 hover:border-zinc-400'
                    }`}
                  >
                    <Image
                      src={img}
                      alt={`${product.name} view ${idx + 1}`}
                      fill
                      sizes="56px"
                      className="object-contain p-1"
                      referrerPolicy="no-referrer"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="mt-4 p-3.5 rounded-lg bg-white border border-zinc-200 space-y-1.5 text-xs">
            <div className="flex justify-between gap-2 text-zinc-500">
              <span>Potency:</span>
              <span className="text-[#B87D2B] font-bold text-right">{product.thcContent}</span>
            </div>
            <div className="flex justify-between gap-2 text-zinc-500">
              <span>Batch COA:</span>
              <span className="text-emerald-700 font-bold">{product.labBatch}</span>
            </div>
          </div>
        </div>

        {/* Details Panel */}
        <div className="md:col-span-7 p-6 sm:p-8 space-y-5 flex flex-col justify-between bg-white">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-zinc-500 mb-2">
              {product.categoryName} · {product.strain}
            </p>

            <Link
              href={`/products/${product.slug}`}
              onClick={onClose}
              className="block hover:text-[#B87D2B] transition-colors"
            >
              <h2 className="text-2xl font-bold text-zinc-900 hover:text-[#B87D2B] transition-colors leading-tight">
                {product.name}
              </h2>
            </Link>

            <p className="text-xs font-bold text-[#B87D2B] mt-1">{product.strainFlavor}</p>

            <div className="flex items-center gap-2 mt-3">
              <div className="flex text-[#B87D2B]">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-[#B87D2B] text-[#B87D2B]" />
                ))}
              </div>
              <span className="text-xs font-bold text-zinc-900 tabular-nums">
                {product.rating.toFixed(1)}
              </span>
              <span className="text-xs text-zinc-500 tabular-nums">
                ({product.reviewsCount} reviews)
              </span>
            </div>

            <div className="flex items-baseline gap-2.5 mt-4 tabular-nums">
              <span className="text-3xl font-bold text-zinc-900">
                ${product.price.toFixed(2)}
              </span>
              {product.originalPrice > product.price && (
                <span className="text-sm text-zinc-400 line-through">
                  ${product.originalPrice.toFixed(2)}
                </span>
              )}
            </div>

            {product.flavors && product.flavors.length > 0 && (
              <div className="mt-5 space-y-2">
                <label className="text-xs font-bold text-zinc-700 block">
                  Strain / Flavor Profile
                </label>
                <div className="flex flex-wrap gap-2">
                  {product.flavors.map((flv) => (
                    <button
                      type="button"
                      key={flv}
                      onClick={() => setSelectedFlavor(flv)}
                      className={`px-3 py-1.5 text-xs font-bold rounded-md border transition-colors ${
                        currentFlavor === flv
                          ? 'bg-[#B87D2B] text-white border-[#B87D2B]'
                          : 'bg-zinc-50 text-zinc-700 border-zinc-200 hover:border-zinc-400'
                      }`}
                    >
                      {flv}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <p className="text-xs text-zinc-600 mt-4 leading-relaxed line-clamp-3">
              {product.description}
            </p>

            {product.terpenes && product.terpenes.length > 0 && (
              <div className="mt-4 pt-3.5 border-t border-zinc-100">
                <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-zinc-500 mb-2">
                  Terpene Profile
                </p>
                <div className="flex flex-wrap gap-2">
                  {product.terpenes.map((terp) => (
                    <span
                      key={terp.name}
                      className="bg-zinc-50 border border-zinc-200 rounded px-2.5 py-1 text-[11px] text-zinc-700"
                    >
                      {terp.name}: <strong className="text-[#B87D2B]">{terp.percentage}</strong>
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="pt-4 border-t border-zinc-200 space-y-3">
            <div className="flex items-center gap-3">
              <div className="flex items-center bg-zinc-50 border border-zinc-300 rounded-md">
                <button
                  type="button"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-3 py-2.5 text-zinc-600 hover:text-zinc-900 font-bold"
                >
                  -
                </button>
                <span className="px-3 text-sm font-bold text-zinc-900 tabular-nums">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity(quantity + 1)}
                  className="px-3 py-2.5 text-zinc-600 hover:text-zinc-900 font-bold"
                >
                  +
                </button>
              </div>

              <button
                type="button"
                onClick={handleAddToCart}
                className="flex-1 bg-[#B87D2B] hover:bg-[#9F6A21] text-white font-bold text-xs uppercase tracking-[0.1em] py-3.5 rounded-md transition-colors inline-flex items-center justify-center gap-2 tabular-nums"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Add to Cart — ${(product.price * quantity).toFixed(2)}</span>
              </button>

              <button
                type="button"
                onClick={() => toggleWishlist(product.id)}
                className={`p-3 rounded-md border transition-colors ${
                  inWishlist
                    ? 'bg-amber-50 text-[#B87D2B] border-[#B87D2B]'
                    : 'bg-zinc-50 text-zinc-500 border-zinc-300 hover:text-zinc-900'
                }`}
                aria-label="Wishlist"
              >
                <Heart className={`w-4 h-4 ${inWishlist ? 'fill-[#B87D2B]' : ''}`} />
              </button>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-zinc-600">
              <Link
                href={`/products/${product.slug}`}
                onClick={onClose}
                className="text-zinc-900 hover:text-[#B87D2B] hover:underline inline-flex items-center gap-1 font-bold"
              >
                <span>View Full Product Page</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#B87D2B]" />
              </Link>
              <Link
                href={product.coaUrl}
                onClick={onClose}
                className="text-[#B87D2B] hover:underline inline-flex items-center gap-1.5 font-bold"
              >
                <FileText className="w-3.5 h-3.5 text-emerald-600" />
                <span>Official Lab COA</span>
              </Link>
              <span className="text-emerald-700 font-bold">In Stock · Ships 24–48h</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
