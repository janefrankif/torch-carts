'use client';

import React, { useState } from 'react';
import { FeaturedProducts } from '@/components/featured-products';
import { ProductModal } from '@/components/product-modal';
import type { Product } from '@/lib/products';

export function HomeFeaturedClient() {
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);

  return (
    <>
      <FeaturedProducts onQuickView={(product) => setQuickViewProduct(product)} />
      <ProductModal product={quickViewProduct} onClose={() => setQuickViewProduct(null)} />
    </>
  );
}
