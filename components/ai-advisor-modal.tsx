'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useCart } from '@/lib/cart-context';
import { PRODUCTS, Product } from '@/lib/products';
import { X, Sparkles, Send, ShoppingBag, Flame, ArrowRight, Zap } from 'lucide-react';

export function AiAdvisorModal() {
  const { isAiAdvisorOpen, setIsAiAdvisorOpen, addToCart } = useCart();
  const [userEffect, setUserEffect] = useState<string>('Heavy Relaxation & Sleep');
  const [userFormat, setUserFormat] = useState<string>('5G Disposable');
  const [loading, setLoading] = useState<boolean>(false);
  const [recommendedProduct, setRecommendedProduct] = useState<Product | null>(null);
  const [aiNote, setAiNote] = useState<string>('');

  if (!isAiAdvisorOpen) return null;

  const handleGetRecommendation = async () => {
    setLoading(true);
    setRecommendedProduct(null);

    try {
      const res = await fetch('/api/ai-recommendation', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ effect: userEffect, format: userFormat }),
      });
      const data = await res.json();
      
      if (data.productId) {
        const found = PRODUCTS.find((p) => p.id === data.productId) || PRODUCTS[0];
        setRecommendedProduct(found);
        setAiNote(data.note || 'Tailored specifically for your desired effect and format preference.');
      } else {
        // Fallback
        const fallback = PRODUCTS[0];
        setRecommendedProduct(fallback);
        setAiNote('Our top-rated 5G Nitro Liquid Diamond Disposable delivers intense potency and smooth terpene profiles.');
      }
    } catch (err) {
      console.error(err);
      const fallback = PRODUCTS[0];
      setRecommendedProduct(fallback);
      setAiNote('Formulated for deep relaxation with pure THC-A liquid diamonds.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 animate-in fade-in duration-200">
      
      <div className="relative w-full max-w-2xl bg-[#0a0a0a] border-2 border-orange-500 shadow-2xl p-6 sm:p-8 space-y-6">
        
        {/* Close button */}
        <button
          onClick={() => setIsAiAdvisorOpen(false)}
          className="absolute top-4 right-4 p-2 text-white/60 hover:text-white bg-[#111] border border-white/20"
          aria-label="Close AI advisor"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 text-xs font-black text-orange-500 tracking-[0.2em] uppercase bg-orange-600/10 border border-orange-500/30 px-3 py-1">
            <Sparkles className="w-4 h-4 text-orange-500 animate-pulse" />
            GEMINI POWERED CART FINDER
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-white uppercase tracking-tight">
            Find Your Ideal Torch Cart Strain
          </h2>
          <p className="text-xs text-white/60 leading-relaxed">
            Select your desired mood, experience, and format preference. Our AI model will analyze terpene ratios and cannabinoid potency to select your perfect strain match.
          </p>
        </div>

        {/* Selector Form */}
        <div className="space-y-4 bg-[#111111] border border-white/10 p-5">
          {/* Desired Effect */}
          <div className="space-y-2">
            <label className="text-xs font-black text-white/80 uppercase tracking-wider block">
              1. What vibe or effect are you targeting?
            </label>
            <div className="grid grid-cols-2 gap-2">
              {[
                'Heavy Relaxation & Sleep',
                'Creative Focus & Energy',
                'Social Euphoria & Uplift',
                'Balanced Chill & Unwind'
              ].map((eff) => (
                <button
                  key={eff}
                  onClick={() => setUserEffect(eff)}
                  className={`p-3 text-left text-xs font-bold uppercase tracking-wider border transition-all ${
                    userEffect === eff
                      ? 'bg-orange-600 text-white border-orange-500'
                      : 'bg-[#0a0a0a] text-white/70 border-white/15 hover:border-white/30'
                  }`}
                >
                  {eff}
                </button>
              ))}
            </div>
          </div>

          {/* Format Preference */}
          <div className="space-y-2 pt-2 border-t border-white/10">
            <label className="text-xs font-black text-white/80 uppercase tracking-wider block">
              2. Preferred Hardware Format:
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {['5G Disposable', '3.5G Disposable', '510 Vape Cart', 'Gummies 3500mg'].map((fmt) => (
                <button
                  key={fmt}
                  onClick={() => setUserFormat(fmt)}
                  className={`p-2.5 text-center text-xs font-bold uppercase tracking-wider border transition-all ${
                    userFormat === fmt
                      ? 'bg-orange-600 text-white border-orange-500'
                      : 'bg-[#0a0a0a] text-white/70 border-white/15 hover:border-white/30'
                  }`}
                >
                  {fmt}
                </button>
              ))}
            </div>
          </div>

          <button
            onClick={handleGetRecommendation}
            disabled={loading}
            className="w-full mt-2 bg-orange-600 hover:bg-orange-500 text-white font-black text-xs uppercase tracking-widest py-3.5 transition-all flex items-center justify-center gap-2"
          >
            {loading ? (
              <span>Analyzing Terpene Profile...</span>
            ) : (
              <>
                <Zap className="w-4 h-4 fill-white" />
                <span>MATCH MY STRAIN</span>
              </>
            )}
          </button>
        </div>

        {/* Recommendation Result Display */}
        {recommendedProduct && (
          <div className="bg-[#111111] border-2 border-orange-500 p-5 space-y-4 animate-in fade-in duration-300">
            <div className="flex items-center justify-between border-b border-white/10 pb-2">
              <span className="text-[10px] font-black text-orange-500 uppercase tracking-widest">
                YOUR AI MATCHED PRODUCT
              </span>
              <span className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 text-[9px] font-black px-2 py-0.5 uppercase">
                {recommendedProduct.strain}
              </span>
            </div>

            <div className="flex gap-4 items-center">
              <div className="relative w-20 h-24 bg-[#0a0a0a] border border-white/10 shrink-0">
                <Image
                  src={recommendedProduct.image}
                  alt={recommendedProduct.name}
                  fill
                  sizes="100px"
                  className="object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>

              <div className="flex-1 min-w-0">
                <h4 className="font-extrabold text-white text-sm uppercase truncate">
                  {recommendedProduct.name}
                </h4>
                <p className="text-xs text-orange-500 font-bold truncate mt-0.5">
                  {recommendedProduct.strainFlavor}
                </p>
                <p className="text-xs text-white/60 mt-1 line-clamp-2">
                  {aiNote}
                </p>
                <p className="text-sm font-black text-white mt-2 font-mono">
                  ${recommendedProduct.price.toFixed(2)}
                </p>
              </div>
            </div>

            <div className="flex gap-2 pt-2 border-t border-white/10">
              <button
                onClick={() => {
                  addToCart(recommendedProduct);
                  setIsAiAdvisorOpen(false);
                }}
                className="flex-1 bg-orange-600 hover:bg-orange-500 text-white font-black text-xs uppercase tracking-widest py-3 flex items-center justify-center gap-2"
              >
                <ShoppingBag className="w-4 h-4 fill-white" />
                ADD MATCH TO CART
              </button>

              <Link
                href={`/product/${recommendedProduct.slug}`}
                onClick={() => setIsAiAdvisorOpen(false)}
                className="px-4 py-3 bg-[#0a0a0a] hover:bg-white/10 text-white border border-white/20 font-black text-xs uppercase tracking-widest flex items-center"
              >
                View
              </Link>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
