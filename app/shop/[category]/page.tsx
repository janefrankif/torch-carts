import type { Metadata } from 'next';
import React, { Suspense } from 'react';
import { notFound } from 'next/navigation';
import { PRODUCT_CATEGORIES } from '@/lib/products';
import { ShopCatalogClient } from '@/components/shop-catalog-client';

interface CategoryPageProps {
  params: Promise<{ category: string }>;
}

export async function generateStaticParams() {
  return PRODUCT_CATEGORIES.map((cat) => ({
    category: cat.id,
  }));
}

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
  const { category } = await params;
  const categoryObj = PRODUCT_CATEGORIES.find((c) => c.id === category);

  if (!categoryObj) {
    return { title: 'Category Not Found' };
  }

  return {
    title: categoryObj.name,
    description: categoryObj.description,
    alternates: {
      canonical: `/shop/${categoryObj.id}`,
    },
  };
}

export default async function ShopCategoryPage({ params }: CategoryPageProps) {
  const { category } = await params;
  const categoryObj = PRODUCT_CATEGORIES.find((c) => c.id === category);

  if (!categoryObj) {
    notFound();
  }

  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-white text-zinc-900 flex items-center justify-center p-8">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-zinc-500">
            Loading {categoryObj.name}...
          </p>
        </div>
      }
    >
      <ShopCatalogClient routeCategory={categoryObj.id} />
    </Suspense>
  );
}
