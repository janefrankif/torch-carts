import type { Metadata } from 'next';
import Link from 'next/link';
import { AnnouncementBar } from '@/components/announcement-bar';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { CartDrawer } from '@/components/cart-drawer';
import { SearchOverlay } from '@/components/search-overlay';
import { AgeGateModal } from '@/components/age-gate-modal';
import { Toast } from '@/components/toast';
import { ContactForm } from '@/components/contact-form';
import { Mail, Clock, Truck } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Contact Support',
  description:
    'Contact Torch Carts customer support for order assistance, shipping questions, wholesale inquiries, or batch COA requests.',
  alternates: {
    canonical: '/contact',
  },
};

export default function ContactPage() {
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
            <span className="text-zinc-900 font-bold">Contact</span>
          </nav>

          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#B87D2B] mb-3">
            Customer Support
          </p>
          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-zinc-900">
            Contact Torch Carts
          </h1>
          <p className="text-sm sm:text-base text-zinc-600 mt-4 max-w-2xl leading-relaxed">
            Questions about an order, batch lab results, or shipping? Send our support team a
            message and we will reply within 24 business hours.
          </p>
        </div>
      </section>

      <main className="flex-1 py-14 sm:py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-4 space-y-4">
            <div className="bg-zinc-50 border border-zinc-200 rounded-xl p-5 space-y-2">
              <Mail className="w-5 h-5 text-[#B87D2B]" />
              <h2 className="font-bold text-zinc-900 text-sm">Email Support</h2>
              <p className="text-xs text-zinc-600">support@torchcarts.com</p>
            </div>
            <div className="bg-zinc-50 border border-zinc-200 rounded-xl p-5 space-y-2">
              <Clock className="w-5 h-5 text-[#B87D2B]" />
              <h2 className="font-bold text-zinc-900 text-sm">Response Hours</h2>
              <p className="text-xs text-zinc-600">Monday – Friday, 9:00 AM – 6:00 PM PST</p>
            </div>
            <div className="bg-zinc-50 border border-zinc-200 rounded-xl p-5 space-y-2">
              <Truck className="w-5 h-5 text-[#B87D2B]" />
              <h2 className="font-bold text-zinc-900 text-sm">Shipping Info</h2>
              <p className="text-xs text-zinc-600">
                Looking for transit times?{' '}
                <Link href="/shipping-policy" className="text-[#B87D2B] font-bold hover:underline">
                  Read Shipping Policy
                </Link>
              </p>
            </div>
          </div>

          <div className="lg:col-span-8">
            <ContactForm />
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
