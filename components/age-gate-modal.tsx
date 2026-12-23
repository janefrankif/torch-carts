'use client';

import React from 'react';
import Image from 'next/image';
import { useCart } from '@/lib/cart-context';
import { CheckCircle2, Lock } from 'lucide-react';

export function AgeGateModal() {
  const { isAgeVerified, verifyAge } = useCart();
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    queueMicrotask(() => {
      setMounted(true);
    });
  }, []);

  if (!mounted || isAgeVerified) return null;

  const handleDecline = () => {
    window.location.href = 'https://www.google.com';
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-zinc-950/60 backdrop-blur-md flex items-center justify-center p-4 sm:p-6">
      <div className="max-w-md w-full bg-white border border-zinc-200 rounded-xl shadow-2xl p-7 sm:p-8 text-center space-y-6 relative overflow-hidden">
        <div className="flex justify-center">
          <Image
            src="/assets/aistudio/images_edee2a51.png"
            alt="Torch Carts Official Logo"
            width={738}
            height={228}
            className="h-10 sm:h-11 w-auto object-contain"
            referrerPolicy="no-referrer"
          />
        </div>

        <div>
          <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-[#B87D2B] mb-2">
            <Lock className="w-3.5 h-3.5" />
            <span>Age Restricted Store (21+)</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-zinc-900 tracking-tight">
            Age Verification Required
          </h2>
          <p className="text-xs sm:text-sm text-zinc-600 mt-2 leading-relaxed">
            Welcome to Torch Carts. You must be at least 21 years old to enter and purchase
            hemp-derived vaporization products.
          </p>
        </div>

        <div className="bg-zinc-50 border border-zinc-200 rounded-lg p-4 text-left space-y-2 text-xs text-zinc-700">
          <div className="flex items-center gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>2018 Farm Bill Compliant (&lt;0.3% Delta-9 THC)</span>
          </div>
          <div className="flex items-center gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>21+ Adult Verification Required at Checkout</span>
          </div>
          <div className="flex items-center gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>Discreet Plain Packaging Nationwide</span>
          </div>
        </div>

        <div className="space-y-2.5 pt-1">
          <button
            type="button"
            onClick={verifyAge}
            className="w-full bg-[#B87D2B] hover:bg-[#9F6A21] text-white font-bold text-xs uppercase tracking-[0.12em] py-3.5 rounded-md transition-colors"
            id="age-gate-verify-btn"
          >
            I Am 21 Years of Age or Older
          </button>

          <button
            type="button"
            onClick={handleDecline}
            className="w-full bg-white hover:bg-zinc-100 text-zinc-600 hover:text-zinc-900 border border-zinc-300 font-bold text-xs uppercase tracking-[0.1em] py-3 rounded-md transition-colors"
          >
            I Am Under 21 (Exit)
          </button>
        </div>

        <p className="text-[11px] text-zinc-500">
          By entering, you confirm you are 21+ and agree to our Terms of Service &amp; Privacy Policy.
        </p>
      </div>
    </div>
  );
}
