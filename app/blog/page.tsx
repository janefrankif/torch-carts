import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { BLOG_POSTS } from '@/lib/products';
import { AnnouncementBar } from '@/components/announcement-bar';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { CartDrawer } from '@/components/cart-drawer';
import { SearchOverlay } from '@/components/search-overlay';
import { AgeGateModal } from '@/components/age-gate-modal';
import { Toast } from '@/components/toast';
import { Calendar, Clock, ArrowRight } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Blog & Terpene Education',
  description:
    'Read guides on THC-A live resin extraction, ceramic coil care, terpene profiles, and Farm Bill compliance from Torch Carts.',
  alternates: {
    canonical: '/blog',
  },
};

export default function BlogIndexPage() {
  return (
    <div className="min-h-screen bg-white text-zinc-900 flex flex-col">
      <AnnouncementBar />
      <Header />

      <section className="border-b border-zinc-200 bg-zinc-50 py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-zinc-500 mb-6">
            <Link href="/" className="hover:text-[#B87D2B] transition-colors">
              Home
            </Link>
            <span>/</span>
            <span className="text-zinc-900 font-bold">Blog</span>
          </nav>

          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#B87D2B] mb-3">
            Journal &amp; Guides
          </p>
          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-zinc-900">
            Terpene &amp; Extraction Notes
          </h1>
          <p className="text-sm sm:text-base text-zinc-600 mt-4 max-w-2xl leading-relaxed">
            Deep dives into cannabinoid chemistry, hardware maintenance, and lab-tested formulation
            standards.
          </p>
        </div>
      </section>

      <main className="flex-1 py-14 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-8">
          {BLOG_POSTS.map((post) => (
            <article
              key={post.id}
              id={post.slug}
              className="group bg-white border border-zinc-200 hover:border-[#B87D2B] rounded-xl overflow-hidden transition-all flex flex-col justify-between"
            >
              <Link
                href={`/blog/${post.slug}`}
                className="relative h-60 w-full bg-zinc-100 border-b border-zinc-100 block overflow-hidden"
              >
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <span className="absolute top-3 left-3 bg-white/95 border border-zinc-200 text-[#9F6A21] text-[10px] font-bold px-2.5 py-1 rounded uppercase">
                  {post.category}
                </span>
              </Link>

              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div>
                  <div className="flex items-center gap-4 text-xs text-zinc-500 mb-2">
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-[#B87D2B]" />
                      {post.date}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-[#B87D2B]" />
                      {post.readTime}
                    </span>
                  </div>

                  <Link href={`/blog/${post.slug}`}>
                    <h2 className="text-xl font-bold text-zinc-900 group-hover:text-[#B87D2B] transition-colors">
                      {post.title}
                    </h2>
                  </Link>
                  <p className="text-sm text-zinc-600 mt-2 leading-relaxed">{post.excerpt}</p>
                </div>

                <div className="pt-4 border-t border-zinc-100 flex items-center justify-between text-xs">
                  <span className="text-zinc-500">{post.author}</span>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="inline-flex items-center gap-1 font-bold text-[#B87D2B] hover:text-zinc-900 transition-colors"
                  >
                    Read Article <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </article>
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
