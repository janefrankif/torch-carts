import type { Metadata } from 'next';
import Link from 'next/link';
import { AnnouncementBar } from '@/components/announcement-bar';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { CartDrawer } from '@/components/cart-drawer';
import { SearchOverlay } from '@/components/search-overlay';
import { AgeGateModal } from '@/components/age-gate-modal';
import { Toast } from '@/components/toast';
import { ShieldCheck, Flame, Sparkles, Award, ArrowRight } from 'lucide-react';

export const metadata: Metadata = {
  title: 'About Torch Carts',
  description:
    'Learn about Torch Carts craftsmanship, 3rd-party lab-tested THC-A liquid diamonds, ceramic vaporization hardware, and 2018 Farm Bill compliance.',
  alternates: {
    canonical: '/about',
  },
};

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white text-zinc-900 flex flex-col">
      <AnnouncementBar />
      <Header />

      <section className="border-b border-zinc-200 bg-zinc-50 py-14 sm:py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-zinc-500 mb-6">
            <Link href="/" className="hover:text-[#B87D2B] transition-colors">
              Home
            </Link>
            <span>/</span>
            <span className="text-zinc-900 font-bold">About</span>
          </nav>

          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#B87D2B] mb-3">
            Our Craft &amp; Standards
          </p>
          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-zinc-900 max-w-2xl">
            About Torch Carts
          </h1>
          <p className="text-sm sm:text-base text-zinc-600 mt-4 max-w-2xl leading-relaxed">
            Torch Carts was built to raise the bar for hemp-derived vaporization hardware and
            extracts—combining cold-cured live resin terpenes, melted THC-A liquid diamonds, and
            precision ceramic coil engineering.
          </p>
        </div>
      </section>

      <main className="flex-1 py-14 sm:py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white border border-zinc-200 rounded-xl p-6 space-y-3">
              <ShieldCheck className="w-6 h-6 text-emerald-600" />
              <h2 className="text-xl font-bold text-zinc-900">Independent 3rd-Party Lab COAs</h2>
              <p className="text-sm text-zinc-600 leading-relaxed">
                Every production run is independently screened for cannabinoid potency, heavy
                metals, residual solvents, and microbial purity before release.
              </p>
            </div>

            <div className="bg-white border border-zinc-200 rounded-xl p-6 space-y-3">
              <Flame className="w-6 h-6 text-[#B87D2B]" />
              <h2 className="text-xl font-bold text-zinc-900">Anti-Clog Ceramic Hardware</h2>
              <p className="text-sm text-zinc-600 leading-relaxed">
                From universal 510 cartridges to Torch5 24K Gold Diamond 3.0 devices, our hardware
                maintains smooth airflow and consistent heat from first pull to last.
              </p>
            </div>

            <div className="bg-white border border-zinc-200 rounded-xl p-6 space-y-3">
              <Sparkles className="w-6 h-6 text-[#B87D2B]" />
              <h2 className="text-xl font-bold text-zinc-900">Authentic Strain Terpenes</h2>
              <p className="text-sm text-zinc-600 leading-relaxed">
                We preserve botanical and live resin terpene profiles so Sativa, Indica, and Hybrid
                strains deliver true-to-plant aroma and flavor.
              </p>
            </div>

            <div className="bg-white border border-zinc-200 rounded-xl p-6 space-y-3">
              <Award className="w-6 h-6 text-[#B87D2B]" />
              <h2 className="text-xl font-bold text-zinc-900">2018 Farm Bill Compliant</h2>
              <p className="text-sm text-zinc-600 leading-relaxed">
                All products are hemp-derived with less than 0.3% Delta-9 THC by dry weight and
                sold strictly to verified adults 21+.
              </p>
            </div>
          </div>

          <div className="bg-zinc-50 border border-zinc-200 rounded-xl p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div>
              <h2 className="text-xl font-bold text-zinc-900">Explore Our Collections</h2>
              <p className="text-sm text-zinc-600 mt-1">
                Browse Torch Disposables, 510 Carts, Torch5 Anniversary editions, and Gummies.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/shop"
                className="inline-flex items-center gap-2 bg-[#B87D2B] hover:bg-[#9F6A21] text-white font-bold text-xs uppercase tracking-[0.1em] px-5 py-3 rounded-md transition-colors"
              >
                <span>Shop All Products</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/lab-results"
                className="inline-flex items-center gap-2 bg-white border border-zinc-300 hover:border-[#B87D2B] text-zinc-800 hover:text-[#B87D2B] font-bold text-xs uppercase tracking-[0.1em] px-5 py-3 rounded-md transition-colors"
              >
                <span>View Lab COAs</span>
              </Link>
            </div>
          </div>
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
