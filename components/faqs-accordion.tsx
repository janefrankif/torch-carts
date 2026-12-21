'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { HOMEPAGE_FAQS } from '@/lib/products';
import { ChevronDown, ArrowRight } from 'lucide-react';

export function HomepageFaqs() {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const toggleFaq = (idx: number) => {
    setOpenFaqIndex(openFaqIndex === idx ? null : idx);
  };

  return (
    <section
      id="homepage-faqs-section"
      className="py-16 sm:py-20 bg-zinc-50/70 border-b border-zinc-200"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#B87D2B] mb-2">
            Frequently Asked Questions
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-zinc-900 tracking-tight">
            Clear Answers &amp; Support
          </h2>
          <p className="text-sm text-zinc-600 mt-2.5">
            Everything you need to know about Torch Carts potency, Farm Bill compliance, and
            discreet shipping.
          </p>
        </div>

        {/* Accordion FAQs */}
        <div className="space-y-3">
          {HOMEPAGE_FAQS.map((faq, idx) => {
            const isOpen = openFaqIndex === idx;

            return (
              <div
                key={idx}
                className={`bg-white border rounded-xl overflow-hidden transition-colors ${
                  isOpen ? 'border-[#B87D2B]' : 'border-zinc-200'
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleFaq(idx)}
                  className="w-full text-left px-6 py-5 flex items-center justify-between gap-4 focus:outline-none hover:bg-zinc-50 transition-colors"
                  aria-expanded={isOpen}
                >
                  <span className="font-bold text-zinc-900 text-base flex items-center gap-4">
                    <span className="text-xs font-bold text-[#B87D2B] shrink-0">
                      0{idx + 1}
                    </span>
                    {faq.question}
                  </span>

                  <ChevronDown
                    className={`w-4 h-4 text-zinc-500 transition-transform duration-200 shrink-0 ${
                      isOpen ? 'rotate-180 text-[#B87D2B]' : ''
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="px-6 pb-6 pt-1 text-sm text-zinc-600 leading-relaxed border-t border-zinc-100 bg-zinc-50/50">
                    <p className="pt-3 pl-0 sm:pl-8">{faq.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Help CTA */}
        <div className="mt-10 bg-white border border-zinc-200 rounded-xl p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <p className="font-bold text-zinc-900 text-base">
              Have a question about a batch COA or delivery?
            </p>
            <p className="text-xs text-zinc-600 mt-1">
              Review our shipping timelines or reach our support specialists within 24 hours.
            </p>
          </div>
          <Link
            href="/shipping-policy"
            className="inline-flex items-center gap-2 bg-[#B87D2B] hover:bg-[#9F6A21] text-white font-bold text-xs uppercase tracking-[0.1em] px-5 py-3 rounded-md transition-colors shrink-0"
          >
            <span>Shipping Policy</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
