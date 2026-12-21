import type { Metadata } from 'next';
import Link from 'next/link';
import { PRODUCTS } from '@/lib/products';
import { AnnouncementBar } from '@/components/announcement-bar';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { CartDrawer } from '@/components/cart-drawer';
import { SearchOverlay } from '@/components/search-overlay';
import { AgeGateModal } from '@/components/age-gate-modal';
import { Toast } from '@/components/toast';
import { ShieldCheck, FileText, ArrowRight } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Lab Results & Batch COAs',
  description:
    'Verify independent 3rd-party Certificate of Analysis (COA) batch reports for every Torch Carts disposable, cartridge, Torch5 drop, and gummy.',
  alternates: {
    canonical: '/lab-results',
  },
};

export default function LabResultsPage() {
  return (
    <div className="min-h-screen bg-white text-zinc-900 flex flex-col">
      <AnnouncementBar />
      <Header />

      <section className="border-b border-zinc-200 bg-zinc-50 py-14 sm:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-zinc-500 mb-6">
            <Link href="/" className="hover:text-[#B87D2B] transition-colors">
              Home
            </Link>
            <span>/</span>
            <span className="text-zinc-900 font-bold">Lab Results &amp; Batch COAs</span>
          </nav>

          <p className="text-xs font-bold uppercase tracking-[0.18em] text-emerald-700 mb-3 inline-flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4" />
            3rd-Party Verified Purity
          </p>
          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-zinc-900">
            Lab Results &amp; Batch COAs
          </h1>
          <p className="text-sm sm:text-base text-zinc-600 mt-4 max-w-2xl leading-relaxed">
            Every Torch Carts product is batch-tested by ISO-accredited third-party laboratories for
            potency accuracy and 2018 Farm Bill compliance.
          </p>
        </div>
      </section>

      <main className="flex-1 py-14">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white border border-zinc-200 rounded-xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-zinc-50 border-b border-zinc-200 text-[11px] font-bold uppercase tracking-[0.12em] text-zinc-500">
                    <th className="py-3.5 px-5">Product</th>
                    <th className="py-3.5 px-5">Category</th>
                    <th className="py-3.5 px-5">Batch ID</th>
                    <th className="py-3.5 px-5">Potency</th>
                    <th className="py-3.5 px-5 text-right">Details</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-200 text-xs sm:text-sm">
                  {PRODUCTS.map((product) => (
                    <tr key={product.id} className="hover:bg-zinc-50 transition-colors">
                      <td className="py-3.5 px-5 font-bold text-zinc-900">
                        <Link
                          href={`/products/${product.slug}`}
                          className="hover:text-[#B87D2B] transition-colors"
                        >
                          {product.name}
                        </Link>
                      </td>
                      <td className="py-3.5 px-5 text-zinc-600">{product.categoryName}</td>
                      <td className="py-3.5 px-5 font-bold text-emerald-700">{product.labBatch}</td>
                      <td className="py-3.5 px-5 text-zinc-600">{product.thcContent}</td>
                      <td className="py-3.5 px-5 text-right whitespace-nowrap">
                        <Link
                          href={`/products/${product.slug}`}
                          className="inline-flex items-center gap-1 text-xs font-bold text-[#B87D2B] hover:underline"
                        >
                          <FileText className="w-3.5 h-3.5" />
                          <span>View Product</span>
                          <ArrowRight className="w-3 h-3" />
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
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
