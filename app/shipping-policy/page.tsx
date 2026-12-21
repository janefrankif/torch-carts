import type { Metadata } from 'next';
import Link from 'next/link';
import { AnnouncementBar } from '@/components/announcement-bar';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { CartDrawer } from '@/components/cart-drawer';
import { SearchOverlay } from '@/components/search-overlay';
import { AgeGateModal } from '@/components/age-gate-modal';
import { Toast } from '@/components/toast';
import {
  Truck,
  PackageCheck,
  ShieldCheck,
  Clock,
  MapPin,
  FileCheck2,
  HelpCircle,
  ArrowRight,
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'Shipping Policy',
  description:
    'Learn about Torch Carts discreet packaging, 24–48 hour order dispatch, free expedited US shipping over $50, 21+ age verification, and delivery protection.',
  alternates: {
    canonical: '/shipping-policy',
  },
};

const SHIPPING_TIERS = [
  {
    name: 'Complimentary Expedited Shipping',
    eligibility: 'Orders $50.00 and above',
    rate: 'FREE',
    transit: '2 – 4 Business Days',
    carrier: 'USPS Priority Mail / UPS Ground',
  },
  {
    name: 'Standard Discreet Shipping',
    eligibility: 'Orders under $50.00',
    rate: '$4.99',
    transit: '3 – 5 Business Days',
    carrier: 'USPS Ground Advantage',
  },
];

const POLICY_SECTIONS = [
  {
    icon: Clock,
    title: 'Order Processing & Dispatch',
    paragraphs: [
      'All orders placed before 2:00 PM PST (Monday through Friday, excluding federal holidays) enter fulfillment the same day and typically ship within 24 to 48 business hours.',
      'Once your order leaves our climate-controlled facility, an automated dispatch confirmation with a live carrier tracking number is sent to the email address provided at checkout.',
    ],
  },
  {
    icon: PackageCheck,
    title: 'Discreet & Protective Packaging',
    paragraphs: [
      'Every Torch Carts shipment arrives in a plain, unmarked matte mailer or sturdy corrugated box with zero external product logos, strain names, or hemp references on the exterior label.',
      'Glass 510 cartridges, disposables, and jars are cushioned in shock-absorbent internal sleeves to guard against transit temperature shifts and impact.',
    ],
  },
  {
    icon: ShieldCheck,
    title: '21+ Adult Verification & Regulatory Compliance',
    paragraphs: [
      'All hemp-derived THC-A, live resin, and edible products sold by Torch Carts are strictly for adults aged 21 and older and comply with the 2018 U.S. Farm Bill (<0.3% Delta-9 THC by dry weight).',
      'Orders containing vaporization hardware may require adult age verification prior to fulfillment and, where required by federal PACT Act or local carrier rules, an adult signature (21+) upon delivery.',
    ],
  },
  {
    icon: MapPin,
    title: 'Domestic Coverage & State Restrictions',
    paragraphs: [
      'We ship nationwide across the United States where hemp-derived cannabinoids are permitted by state and local law. At this time, we do not ship internationally or to APO/FPO military boxes.',
      'Customers are responsible for ensuring compliance with local and state ordinances prior to placing an order. If an order is placed to a restricted jurisdiction, it will be canceled and refunded promptly.',
    ],
  },
  {
    icon: FileCheck2,
    title: 'Tracking, Lost, or Damaged Packages',
    paragraphs: [
      'Tracking numbers generally register their first carrier scan within 12–24 hours of label creation. Please verify your shipping address carefully during checkout, as carrier rerouting cannot always be guaranteed once dispatched.',
      'If your package arrives damaged, missing an item, or shows no carrier movement for more than 7 business days, reach out to our support team within 72 hours of the delivery scan with your order number and photos so we can issue a prompt replacement.',
    ],
  },
];

export default function ShippingPolicyPage() {
  return (
    <div className="min-h-screen bg-white text-zinc-900 flex flex-col">
      <AnnouncementBar />
      <Header />

      {/* Page Hero */}
      <section className="border-b border-zinc-200 bg-zinc-50 py-14 sm:py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 text-xs text-zinc-500 mb-6"
          >
            <Link href="/" className="hover:text-[#B87D2B] transition-colors">
              Home
            </Link>
            <span>/</span>
            <span className="text-zinc-900 font-bold">Shipping Policy</span>
          </nav>

          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#B87D2B] mb-3">
            Fulfillment &amp; Delivery Standards
          </p>
          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-zinc-900 max-w-2xl">
            Shipping Policy
          </h1>
          <p className="text-sm sm:text-base text-zinc-600 mt-4 max-w-2xl leading-relaxed">
            Fast, discreet, climate-protected delivery across the United States. Every Torch Carts
            order is carefully inspected, sealed, and dispatched with full tracking visibility.
          </p>

          {/* Key Highlights Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-10 pt-8 border-t border-zinc-200">
            <div className="bg-white border border-zinc-200 rounded-lg p-5">
              <Truck className="w-5 h-5 text-[#B87D2B] mb-3" />
              <p className="text-base font-bold text-zinc-900">Free Over $50</p>
              <p className="text-xs text-zinc-600 mt-1">
                Complimentary expedited shipping on qualifying US orders.
              </p>
            </div>
            <div className="bg-white border border-zinc-200 rounded-lg p-5">
              <Clock className="w-5 h-5 text-[#B87D2B] mb-3" />
              <p className="text-base font-bold text-zinc-900">24–48 Hr Dispatch</p>
              <p className="text-xs text-zinc-600 mt-1">
                Packed and handed to carriers Monday through Friday.
              </p>
            </div>
            <div className="bg-white border border-zinc-200 rounded-lg p-5">
              <PackageCheck className="w-5 h-5 text-[#B87D2B] mb-3" />
              <p className="text-base font-bold text-zinc-900">Plain Mailer</p>
              <p className="text-xs text-zinc-600 mt-1">
                Unmarked exterior packaging for complete buyer privacy.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <main className="flex-1 py-14 sm:py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {/* Shipping Rates Table */}
          <section className="space-y-4">
            <div>
              <h2 className="text-2xl font-bold text-zinc-900">
                Domestic Shipping Rates &amp; Transit Times
              </h2>
              <p className="text-sm text-zinc-600 mt-1">
                Estimated transit windows begin once your package receives its initial carrier scan.
              </p>
            </div>

            <div className="bg-white border border-zinc-200 rounded-lg overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-zinc-200 bg-zinc-50 text-[11px] font-bold uppercase tracking-[0.12em] text-zinc-600">
                      <th className="py-3.5 px-5">Method</th>
                      <th className="py-3.5 px-5">Eligibility</th>
                      <th className="py-3.5 px-5">Carrier</th>
                      <th className="py-3.5 px-5">Est. Transit</th>
                      <th className="py-3.5 px-5 text-right">Rate</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-200 text-sm">
                    {SHIPPING_TIERS.map((tier) => (
                      <tr key={tier.name} className="hover:bg-zinc-50 transition-colors">
                        <td className="py-4 px-5 font-bold text-zinc-900">{tier.name}</td>
                        <td className="py-4 px-5 text-zinc-600">{tier.eligibility}</td>
                        <td className="py-4 px-5 text-zinc-600">{tier.carrier}</td>
                        <td className="py-4 px-5 text-zinc-700 text-xs">{tier.transit}</td>
                        <td className="py-4 px-5 text-right font-bold text-[#B87D2B] tabular-nums">
                          {tier.rate}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </section>

          {/* Policy Details */}
          <section className="grid grid-cols-1 gap-6">
            {POLICY_SECTIONS.map((section) => {
              const Icon = section.icon;
              return (
                <article
                  key={section.title}
                  className="bg-white border border-zinc-200 rounded-lg p-6 sm:p-8 space-y-3"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-md bg-zinc-50 border border-zinc-200 flex items-center justify-center shrink-0">
                      <Icon className="w-4 h-4 text-[#B87D2B]" />
                    </div>
                    <h2 className="text-lg sm:text-xl font-bold text-zinc-900">
                      {section.title}
                    </h2>
                  </div>
                  <div className="space-y-3 pl-0 sm:pl-12 text-sm text-zinc-600 leading-relaxed">
                    {section.paragraphs.map((text, idx) => (
                      <p key={idx}>{text}</p>
                    ))}
                  </div>
                </article>
              );
            })}
          </section>

          {/* Support CTA */}
          <section className="bg-zinc-50 border border-zinc-200 rounded-lg p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-md bg-amber-50 border border-[#B87D2B]/30 flex items-center justify-center shrink-0">
                <HelpCircle className="w-5 h-5 text-[#B87D2B]" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-zinc-900">
                  Questions about your delivery?
                </h3>
                <p className="text-sm text-zinc-600 mt-1">
                  Ready to browse our lab-tested collections or need help with an active shipment?
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Link
                href="/shop"
                className="inline-flex items-center gap-2 bg-[#B87D2B] hover:bg-[#9F6A21] text-white font-bold text-xs uppercase tracking-[0.1em] px-5 py-3 rounded-md transition-colors"
              >
                <span>Shop Collection</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/cart"
                className="inline-flex items-center gap-2 bg-white border border-zinc-300 hover:border-[#B87D2B] text-zinc-800 hover:text-[#B87D2B] font-bold text-xs uppercase tracking-[0.1em] px-5 py-3 rounded-md transition-colors"
              >
                <span>View Cart</span>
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
