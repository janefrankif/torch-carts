'use client';

import React, { useState, useEffect } from 'react';
import { Tag, Truck, ShieldCheck, Flame, ChevronLeft, ChevronRight } from 'lucide-react';

const ANNOUNCEMENTS = [
  {
    icon: Tag,
    text: 'Save 20% on your first order with code TORCH20',
    highlight: 'TORCH20',
  },
  {
    icon: Truck,
    text: 'Complimentary expedited US shipping on orders over $50',
    highlight: 'FREE SHIPPING',
  },
  {
    icon: ShieldCheck,
    text: 'Minimum order requirement is $100 on all orders',
    highlight: '$100 MINIMUM',
  },
  {
    icon: ShieldCheck,
    text: '2018 Farm Bill compliant & 3rd-party batch COA verified',
    highlight: 'LAB VERIFIED',
  },
  {
    icon: Flame,
    text: 'Torch5 5-Year Anniversary Collection now available in limited quantities',
    highlight: 'TORCH5',
  },
];

export function AnnouncementBar() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % ANNOUNCEMENTS.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const current = ANNOUNCEMENTS[currentIndex];
  const Icon = current.icon;

  return (
    <div
      id="announcement-bar"
      className="bg-zinc-50 text-zinc-800 text-xs h-9 px-4 border-b border-zinc-200 flex items-center"
    >
      <div className="max-w-7xl mx-auto w-full flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={() =>
            setCurrentIndex((prev) => (prev === 0 ? ANNOUNCEMENTS.length - 1 : prev - 1))
          }
          className="text-zinc-400 hover:text-[#B87D2B] transition-colors p-1 hidden sm:block focus:outline-none"
          aria-label="Previous announcement"
        >
          <ChevronLeft className="w-3.5 h-3.5" />
        </button>

        <div className="flex-1 text-center flex items-center justify-center gap-2.5 min-w-0">
          <Icon className="w-3.5 h-3.5 shrink-0 text-[#B87D2B]" />
          <span className="truncate font-bold tracking-wide text-[11px] sm:text-xs text-zinc-800">
            {current.text}
          </span>
          <span className="hidden md:inline-block text-[10px] font-bold uppercase tracking-[0.14em] text-[#B87D2B] pl-2 border-l border-zinc-300">
            {current.highlight}
          </span>
        </div>

        <button
          type="button"
          onClick={() => setCurrentIndex((prev) => (prev + 1) % ANNOUNCEMENTS.length)}
          className="text-zinc-400 hover:text-[#B87D2B] transition-colors p-1 hidden sm:block focus:outline-none"
          aria-label="Next announcement"
        >
          <ChevronRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}
