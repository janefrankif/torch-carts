import type { Metadata } from 'next';
import React, { Suspense } from 'react';
import { ShopCatalogClient } from '@/components/shop-catalog-client';

export const metadata: Metadata = {
  title: 'Shop All Products',
  description:
    'Browse the complete Torch Carts catalog of THC-A live resin disposables, 510 liquid diamond carts, Torch5 Anniversary drops, and gummies.',
  alternates: {
    canonical: '/shop',
  },
};

export default function ShopPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-white text-zinc-900 flex items-center justify-center p-8">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-zinc-500">
            Loading Torch Carts Catalog...
          </p>
        </div>
      }
    >
      <ShopCatalogClient />
    </Suspense>
  );
}
