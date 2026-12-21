'use client';

import React, { useState } from 'react';
import { AnnouncementBar } from '@/components/announcement-bar';
import { Header } from '@/components/header';
import { Hero } from '@/components/hero';
import { CategoryGrid } from '@/components/category-grid';
import { FeaturedProducts } from '@/components/featured-products';
import { TrustpilotReviews } from '@/components/trustpilot-reviews';
import { HomepageFaqs } from '@/components/faqs-accordion';
import { BlogPreview } from '@/components/blog-preview';
import { Footer } from '@/components/footer';

import { CartDrawer } from '@/components/cart-drawer';
import { SearchOverlay } from '@/components/search-overlay';
import { AgeGateModal } from '@/components/age-gate-modal';
import { ProductModal } from '@/components/product-modal';
import { Toast } from '@/components/toast';

import { Product } from '@/lib/products';

export default function HomePage() {
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);

  return (
    <main className="min-h-screen bg-white text-zinc-900 flex flex-col font-sans selection:bg-[#B87D2B] selection:text-white">
      <AnnouncementBar />
      <Header />
      <Hero />
      <CategoryGrid />
      <FeaturedProducts onQuickView={(p) => setQuickViewProduct(p)} />
      <TrustpilotReviews />
      <HomepageFaqs />
      <BlogPreview />
      <Footer />

      <CartDrawer />
      <SearchOverlay />
      <AgeGateModal />
      <ProductModal product={quickViewProduct} onClose={() => setQuickViewProduct(null)} />
      <Toast />
    </main>
  );
}
