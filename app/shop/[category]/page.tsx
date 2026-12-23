import type { Metadata } from 'next';
import React, { Suspense } from 'react';
import { notFound } from 'next/navigation';
import { PRODUCT_CATEGORIES } from '@/lib/products';
import { ShopCatalogClient } from '@/components/shop-catalog-client';

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://torchcarts.com';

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
    openGraph: {
      title: `${categoryObj.name} | Torch Carts`,
      description: categoryObj.description,
      url: `${SITE_URL}/shop/${categoryObj.id}`,
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: `${categoryObj.name} | Torch Carts`,
      description: categoryObj.description,
    },
  };
}

export default async function ShopCategoryPage({ params }: CategoryPageProps) {
  const { category } = await params;
  const categoryObj = PRODUCT_CATEGORIES.find((c) => c.id === category);

  if (!categoryObj) {
    notFound();
  }

  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Shop', item: `${SITE_URL}/shop` },
          {
            '@type': 'ListItem',
            position: 3,
            name: categoryObj.name,
            item: `${SITE_URL}/shop/${categoryObj.id}`,
          },
        ],
      },
      {
        '@type': 'CollectionPage',
        name: categoryObj.name,
        description: categoryObj.description,
        url: `${SITE_URL}/shop/${categoryObj.id}`,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, '\\u003c'),
        }}
      />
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
    </>
  );
}
