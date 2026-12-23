import type { Metadata } from 'next';
import { AnnouncementBar } from '@/components/announcement-bar';
import { Header } from '@/components/header';
import { Hero } from '@/components/hero';
import { CategoryGrid } from '@/components/category-grid';
import { HomeFeaturedClient } from '@/components/home-page-client';
import { TrustpilotReviews } from '@/components/trustpilot-reviews';
import { HomepageFaqs } from '@/components/faqs-accordion';
import { SeoOverview } from '@/components/seo-overview';
import { BlogPreview } from '@/components/blog-preview';
import { Footer } from '@/components/footer';
import { CartDrawer } from '@/components/cart-drawer';
import { SearchOverlay } from '@/components/search-overlay';
import { AgeGateModal } from '@/components/age-gate-modal';
import { Toast } from '@/components/toast';

export const metadata: Metadata = {
  title: {
    absolute: 'Torch Carts | Official THC-A Vape Carts & Disposables',
  },
  description:
    'Shop official Torch Carts THC-A liquid diamond disposables, 510 vape carts, and gummies. Lab-tested, 2018 Farm Bill compliant, discreet US shipping.',
  alternates: {
    canonical: '/',
  },
};

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white text-zinc-900 flex flex-col font-sans selection:bg-[#B87D2B] selection:text-white">
      <AnnouncementBar />
      <Header />
      <main className="flex-1">
        <Hero />
        <CategoryGrid />
        <HomeFeaturedClient />
        <TrustpilotReviews />
        <HomepageFaqs />
        <SeoOverview />
        <BlogPreview />
      </main>
      <Footer />

      <CartDrawer />
      <SearchOverlay />
      <AgeGateModal />
      <Toast />
    </div>
  );
}
