'use client';

import React, { useState } from 'react';
import { TRUSTPILOT_REVIEWS } from '@/lib/products';
import { Star, CheckCircle2, ShieldCheck, ChevronLeft, ChevronRight } from 'lucide-react';

export function TrustpilotReviews() {
  const [activeIndex, setActiveIndex] = useState(0);

  const nextReview = () => {
    setActiveIndex((prev) => (prev + 1) % TRUSTPILOT_REVIEWS.length);
  };

  const prevReview = () => {
    setActiveIndex((prev) => (prev === 0 ? TRUSTPILOT_REVIEWS.length - 1 : prev - 1));
  };

  return (
    <section
      id="trustpilot-reviews-section"
      className="py-16 sm:py-20 bg-white border-b border-zinc-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Trust Summary Banner */}
        <div className="bg-zinc-50 border border-zinc-200 rounded-xl p-6 sm:p-10 mb-12">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            <div className="md:col-span-5 text-center md:text-left space-y-3 border-b md:border-b-0 md:border-r border-zinc-200 pb-6 md:pb-0 md:pr-8">
              <div className="inline-flex items-center gap-2 text-emerald-700 text-xs font-bold uppercase tracking-[0.14em]">
                <ShieldCheck className="w-4 h-4" />
                <span>Verified Customer Rating</span>
              </div>

              <div className="flex items-center justify-center md:justify-start gap-4">
                <span className="text-5xl sm:text-6xl font-bold text-zinc-900 tracking-tight tabular-nums">
                  4.9
                </span>
                <div>
                  <div className="flex items-center gap-1 text-[#B87D2B]">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-[#B87D2B] text-[#B87D2B]" />
                    ))}
                  </div>
                  <p className="text-xs text-zinc-600 mt-1.5">
                    Based on <strong className="text-zinc-900">14,820+ verified orders</strong>
                  </p>
                </div>
              </div>

              <p className="text-xs text-zinc-600 leading-relaxed">
                Rated 5 stars by 98.4% of buyers for discreet dispatch speed, clog-free ceramic
                hardware, and authentic live resin flavor.
              </p>
            </div>

            {/* Key Metrics */}
            <div className="md:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="bg-white rounded-lg p-5 border border-zinc-200">
                <p className="text-3xl font-bold text-[#B87D2B] tabular-nums">99.8%</p>
                <p className="text-xs text-zinc-600 mt-1">Anti-Clog Hardware</p>
              </div>

              <div className="bg-white rounded-lg p-5 border border-zinc-200">
                <p className="text-3xl font-bold text-zinc-900 tabular-nums">24–48h</p>
                <p className="text-xs text-zinc-600 mt-1">Average US Dispatch</p>
              </div>

              <div className="bg-white rounded-lg p-5 border border-zinc-200">
                <p className="text-3xl font-bold text-emerald-700 tabular-nums">100%</p>
                <p className="text-xs text-zinc-600 mt-1">3rd-Party Lab COA</p>
              </div>
            </div>
          </div>
        </div>

        {/* Reviews Header */}
        <div className="flex items-center justify-between mb-8 pb-4 border-b border-zinc-200">
          <div>
            <h3 className="text-2xl font-bold text-zinc-900 tracking-tight">
              Verified Buyer Reviews
            </h3>
            <p className="text-xs text-zinc-600 mt-1">
              Authentic feedback from confirmed Torch Carts customers
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={prevReview}
              className="p-2.5 rounded-md bg-white hover:bg-zinc-100 border border-zinc-300 text-zinc-700 hover:text-zinc-950 transition-colors"
              aria-label="Previous review"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={nextReview}
              className="p-2.5 rounded-md bg-white hover:bg-zinc-100 border border-zinc-300 text-zinc-700 hover:text-zinc-950 transition-colors"
              aria-label="Next review"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {TRUSTPILOT_REVIEWS.map((review, idx) => (
            <div
              key={review.id}
              className={`bg-white border rounded-xl p-6 flex flex-col justify-between space-y-4 transition-colors ${
                idx === activeIndex
                  ? 'border-[#B87D2B] shadow-sm'
                  : 'border-zinc-200 hover:border-zinc-300'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-0.5 text-[#B87D2B]">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-[#B87D2B] text-[#B87D2B]" />
                    ))}
                  </div>
                  <span className="text-[11px] text-zinc-500">{review.date}</span>
                </div>

                <h4 className="font-bold text-zinc-900 text-sm line-clamp-1 mb-2">
                  &quot;{review.title}&quot;
                </h4>

                <p className="text-xs text-zinc-600 leading-relaxed line-clamp-4">
                  {review.content}
                </p>
              </div>

              <div className="pt-3.5 border-t border-zinc-100">
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-bold text-zinc-900">{review.author}</span>
                  {review.verified && (
                    <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      Verified
                    </span>
                  )}
                </div>
                <p className="text-[11px] text-[#B87D2B] mt-1 truncate font-bold">
                  {review.productName}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
