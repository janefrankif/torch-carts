import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { AnnouncementBar } from '@/components/announcement-bar';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { CartDrawer } from '@/components/cart-drawer';
import { SearchOverlay } from '@/components/search-overlay';
import { AgeGateModal } from '@/components/age-gate-modal';
import { Toast } from '@/components/toast';
import { ArrowRight } from 'lucide-react';

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://torchcarts.com';

export const metadata: Metadata = {
  title: 'About Torch Carts',
  description:
    'Learn about Torch Carts craftsmanship, 3rd-party lab-tested THC-A liquid diamonds, ceramic vaporization hardware, and 2018 Farm Bill compliance.',
  alternates: {
    canonical: '/about',
  },
  openGraph: {
    title: 'About Torch Carts',
    description:
      'Discover how Torch Carts engineers anti-clog ceramic hardware and lab-tested THC-A liquid diamond extracts.',
    url: `${SITE_URL}/about`,
    type: 'website',
    images: [
      {
        url: '/images/torch-hardware-craft.jpg',
        width: 1280,
        height: 720,
        alt: 'Torch Carts brushed gold and obsidian glass 510-thread vape cartridges',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'About Torch Carts',
    description:
      'Discover how Torch Carts engineers anti-clog ceramic hardware and lab-tested THC-A liquid diamond extracts.',
    images: ['/images/torch-hardware-craft.jpg'],
  },
};

export default function AboutPage() {
  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'About', item: `${SITE_URL}/about` },
        ],
      },
      {
        '@type': 'AboutPage',
        name: 'About Torch Carts',
        url: `${SITE_URL}/about`,
        description:
          'Brand story, ceramic vaporization engineering, and independent laboratory testing standards at Torch Carts.',
        primaryImageOfPage: `${SITE_URL}/images/torch-hardware-craft.jpg`,
      },
    ],
  };

  return (
    <div className="min-h-screen bg-white text-zinc-900 flex flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, '\\u003c'),
        }}
      />
      <AnnouncementBar />
      <Header />

      <section className="border-b border-zinc-200 bg-zinc-50 py-14 sm:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-zinc-500 mb-6">
            <Link href="/" className="hover:text-[#B87D2B] transition-colors">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-zinc-900 font-semibold">About</span>
          </nav>

          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#B87D2B] mb-3">
            Our Craft &amp; Standards
          </p>
          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-zinc-900 max-w-2xl [text-wrap:balance]">
            About Torch Carts
          </h1>
          <p className="text-base sm:text-lg text-zinc-600 mt-5 max-w-2xl leading-relaxed">
            Torch Carts was created to set a higher standard for hemp-derived vaporization hardware
            and botanical extracts. Every cartridge, disposable, and gummy combines clean US-grown
            hemp, true-to-strain terpenes, and dependable engineering built for everyday adult
            enjoyment.
          </p>
        </div>
      </section>

      <main className="flex-1 py-16 sm:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20 sm:space-y-24">
          {/* Split 1: Hardware & Craft */}
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-5 space-y-4">
              <p className="text-xs text-zinc-500">01 · Hardware Engineering</p>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-900 [text-wrap:balance]">
                Engineered for Clean Flavor
              </h2>
              <p className="text-sm sm:text-base text-zinc-700 leading-relaxed max-w-[65ch]">
                From universal 510-thread live resin cartridges to our Torch5 Anniversary collection
                and rechargeable disposables, each device is built around anti-clog ceramic heating
                cores and calibrated airflow. Rather than cutting corners with generic shells or
                harsh fillers, we match thick THC-A liquid diamonds with cold-cured terpene profiles
                so Sativa, Indica, and Hybrid blends taste crisp from start to finish.
              </p>
            </div>

            <div className="lg:col-span-7">
              <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl border border-zinc-200 bg-zinc-950">
                <Image
                  src="/images/torch-hardware-craft.jpg"
                  alt="Torch Carts brushed gold and matte obsidian glass 510-thread vape cartridges arranged on dark basalt stone"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </section>

          {/* Split 2: Purity & Lab Testing */}
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-6 order-2 lg:order-1">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-zinc-200 bg-zinc-100">
                <Image
                  src="/images/torch-brand-lab.jpg"
                  alt="Analytical hemp testing laboratory displaying golden liquid diamond oil vials beside a brushed-steel microscope"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>

            <div className="lg:col-span-6 order-1 lg:order-2 space-y-4">
              <p className="text-xs text-zinc-500">02 · Transparency &amp; Compliance</p>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-900 [text-wrap:balance]">
                Verified Purity, Every Batch
              </h2>
              <p className="text-sm sm:text-base text-zinc-700 leading-relaxed max-w-[65ch]">
                Transparency defines everything we release. Every Torch Carts production run
                undergoes independent third-party laboratory testing for cannabinoid potency, heavy
                metals, pesticides, and residual solvents, with public Certificates of Analysis
                linked straight from our site. All formulas remain 2018 U.S. Farm Bill compliant
                with less than 0.3% Delta-9 THC by dry weight and ship discreetly to verified
                adults aged 21 and older.
              </p>
            </div>
          </section>

          {/* Closing Promise */}
          <section className="bg-zinc-50 border border-zinc-200 rounded-xl p-8 sm:p-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
            <div className="space-y-3 max-w-2xl">
              <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-zinc-900">
                Our Promise to Every Customer
              </h2>
              <p className="text-sm sm:text-base text-zinc-700 leading-relaxed">
                Whether you prefer bold Torch gummies, pocket-ready disposables, or classic 510
                carts, Torch Carts delivers consistent potency, honest pricing, and responsive
                US-based customer support. We believe great hemp products should feel
                straightforward, reliable, and transparently made—every batch, every order, every
                time you reach for Torch.
              </p>
            </div>

            <div className="flex flex-wrap gap-3 shrink-0">
              <Link
                href="/shop"
                className="inline-flex items-center gap-2 bg-[#B87D2B] hover:bg-[#9F6A21] text-white font-semibold text-xs uppercase tracking-[0.1em] px-6 py-3 rounded-md transition-colors whitespace-nowrap"
              >
                <span>Shop All Products</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/lab-results"
                className="inline-flex items-center gap-2 bg-white border border-zinc-300 hover:border-[#B87D2B] text-zinc-800 hover:text-[#B87D2B] font-semibold text-xs uppercase tracking-[0.1em] px-6 py-3 rounded-md transition-colors whitespace-nowrap"
              >
                <span>View Lab COAs</span>
              </Link>
            </div>
          </section>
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
