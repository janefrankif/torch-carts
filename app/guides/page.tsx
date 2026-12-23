import type { Metadata } from 'next';
import Link from 'next/link';
import { AnnouncementBar } from '@/components/announcement-bar';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { CartDrawer } from '@/components/cart-drawer';
import { SearchOverlay } from '@/components/search-overlay';
import { AgeGateModal } from '@/components/age-gate-modal';
import { Toast } from '@/components/toast';
import { ALL_SEO_KEYWORDS, SEO_GUIDES } from '@/lib/seo-keywords';
import { ArrowRight } from 'lucide-react';

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://torchcarts.com';

export const metadata: Metadata = {
  title: 'Torch Carts Guides & FAQs',
  description:
    'In-depth Torch Carts guides covering 1g–5g sizes, flavors, pricing, lab authenticity checks, E2 error troubleshooting, and welding torch cart differences.',
  keywords: ALL_SEO_KEYWORDS,
  alternates: {
    canonical: '/guides',
  },
  openGraph: {
    title: 'Torch Carts Guides & FAQs',
    description:
      'Answers on Torch Carts sizes, reviews, safety, troubleshooting, and related torch cart searches.',
    url: `${SITE_URL}/guides`,
    type: 'website',
  },
};

export default function GuidesIndexPage() {
  const collectionSchema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Torch Carts Guides & FAQs',
    description:
      'Comprehensive buyer, safety, troubleshooting, and disambiguation guides for Torch Carts.',
    url: `${SITE_URL}/guides`,
    hasPart: SEO_GUIDES.map((guide) => ({
      '@type': 'Article',
      headline: guide.title,
      description: guide.metaDescription,
      url: `${SITE_URL}/guides/${guide.slug}`,
    })),
  };

  return (
    <div className="min-h-screen bg-white text-zinc-900 flex flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(collectionSchema).replace(/</g, '\\u003c'),
        }}
      />
      <AnnouncementBar />
      <Header />

      <section className="border-b border-zinc-200 bg-zinc-50 py-14 sm:py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 text-xs text-zinc-500 mb-4"
          >
            <Link href="/" className="hover:text-[#B87D2B] transition-colors">
              Home
            </Link>
            <span>/</span>
            <span className="text-zinc-900 font-semibold">Guides</span>
          </nav>

          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-zinc-900 max-w-2xl">
            Torch Carts Guides &amp; FAQs
          </h1>
          <p className="text-sm sm:text-base text-zinc-600 mt-3 max-w-2xl leading-relaxed">
            Straightforward answers covering Torch Carts sizes, flavors, pricing, lab
            verification, troubleshooting, and common searches related to the Torch Cart name.
          </p>
        </div>
      </section>

      <main className="flex-1 max-w-5xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {SEO_GUIDES.map((guide, index) => (
            <Link
              key={guide.slug}
              href={`/guides/${guide.slug}`}
              className="group flex flex-col justify-between bg-white border border-zinc-200 hover:border-[#B87D2B] rounded-lg p-6 transition-colors"
            >
              <div className="space-y-3">
                <p className="text-xs text-zinc-500">
                  <span>{String(index + 1).padStart(2, '0')}.</span>
                  <span aria-hidden="true" className="mx-1.5">·</span>
                  <span>{guide.category}</span>
                  <span aria-hidden="true" className="mx-1.5">·</span>
                  <span>{guide.readTime}</span>
                </p>
                <h2 className="text-lg font-bold text-zinc-900 group-hover:text-[#B87D2B] transition-colors leading-snug">
                  {guide.title}
                </h2>
                <p className="text-sm text-zinc-600 leading-relaxed">
                  {guide.summary}
                </p>
              </div>

              <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold text-[#B87D2B]">
                <span>Read guide</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
              </span>
            </Link>
          ))}
        </div>
      </main>

      <Footer />
      <CartDrawer />
      <SearchOverlay />
      <AgeGateModal />
      <Toast />
    </div>
  );
}
