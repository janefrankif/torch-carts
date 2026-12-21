'use client';

import React from 'react';
import { useCart } from '@/lib/cart-context';
import { CheckCircle2, X } from 'lucide-react';

export function Toast() {
  const { toastMessage, setToastMessage } = useCart();

  if (!toastMessage) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 max-w-sm bg-white border border-[#B87D2B]/60 rounded-xl text-zinc-900 shadow-2xl p-4 flex items-center justify-between gap-3">
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 rounded-md bg-amber-50 border border-[#B87D2B]/30 flex items-center justify-center shrink-0">
          <CheckCircle2 className="w-4 h-4 text-[#B87D2B]" />
        </div>
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#B87D2B]">
            Torch Carts
          </p>
          <p className="text-xs font-bold text-zinc-800 mt-0.5">{toastMessage}</p>
        </div>
      </div>

      <button
        type="button"
        onClick={() => setToastMessage(null)}
        className="p-1 text-zinc-400 hover:text-zinc-900 transition-colors"
        aria-label="Dismiss notification"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
}
