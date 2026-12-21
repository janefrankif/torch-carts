import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { AnnouncementBar } from '@/components/announcement-bar';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { CartDrawer } from '@/components/cart-drawer';
import { SearchOverlay } from '@/components/search-overlay';
import { AgeGateModal } from '@/components/age-gate-modal';
import { Toast } from '@/components/toast';

interface LegalDoc {
  slug: string;
  title: string;
  eyebrow: string;
  updated: string;
  sections: { heading: string; body: string }[];
}

const LEGAL_DOCS: Record<string, LegalDoc> = {
  privacy: {
    slug: 'privacy',
    title: 'Privacy Policy',
    eyebrow: 'Data & Customer Protection',
    updated: 'December 2026',
    sections: [
      {
        heading: 'Information We Collect',
        body: 'We collect only the billing, shipping, and contact information needed to process orders, provide tracking notifications, and respond to customer support requests.',
      },
      {
        heading: 'How We Use Information',
        body: 'Customer details are used exclusively for order fulfillment, age-verification compliance, discreet shipping delivery, and optional subscriber updates when opted in.',
      },
      {
        heading: 'Privacy & Discretion',
        body: 'Torch Carts never sells customer lists to third parties. All packages ship in plain, unmarked mailers without external brand or product labels.',
      },
    ],
  },
  terms: {
    slug: 'terms',
    title: 'Terms of Service',
    eyebrow: 'Storefront Agreement',
    updated: 'December 2026',
    sections: [
      {
        heading: '21+ Age Eligibility',
        body: 'By accessing Torch Carts or placing an order, you confirm that you are at least 21 years of age and legally permitted to purchase hemp-derived products in your jurisdiction.',
      },
      {
        heading: 'Orders & Availability',
        body: 'All catalog items, including limited Torch5 Anniversary drops, are subject to availability. Orders are confirmed via email once submitted through checkout.',
      },
      {
        heading: 'Local Compliance',
        body: 'Buyers are responsible for verifying state and local regulations governing hemp-derived cannabinoids prior to ordering.',
      },
    ],
  },
  'farm-bill': {
    slug: 'farm-bill',
    title: '2018 Farm Bill Compliance',
    eyebrow: 'Federal Hemp Standards',
    updated: 'December 2026',
    sections: [
      {
        heading: 'Hemp-Derived Formulation',
        body: 'Every Torch Carts product is derived exclusively from legally cultivated U.S. industrial hemp containing less than 0.3% Delta-9 THC on a dry-weight basis in accordance with the 2018 U.S. Farm Bill.',
      },
      {
        heading: 'Independent Lab Testing',
        body: 'All batches undergo third-party laboratory testing for cannabinoid compliance, potency, and purity. Batch COA references are published on every product page.',
      },
    ],
  },
  'age-policy': {
    slug: 'age-policy',
    title: '21+ Age Verification Policy',
    eyebrow: 'Responsible Retail',
    updated: 'December 2026',
    sections: [
      {
        heading: 'Strict Adult-Only Access',
        body: 'Torch Carts strictly restricts storefront purchases to adults 21 years of age and older. Age confirmation is required upon entering the storefront and at checkout.',
      },
      {
        heading: 'Delivery Verification',
        body: 'Where required by federal PACT Act or local carrier policy, adult signature verification may be requested upon package delivery.',
      },
    ],
  },
};

interface LegalPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return Object.keys(LEGAL_DOCS).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: LegalPageProps): Promise<Metadata> {
  const { slug } = await params;
  const doc = LEGAL_DOCS[slug];
  if (!doc) return { title: 'Policy Not Found' };

  return {
    title: doc.title,
    description: `${doc.title} for Torch Carts Official Store.`,
    alternates: { canonical: `/legal/${doc.slug}` },
  };
}

export default async function LegalPage({ params }: LegalPageProps) {
  const { slug } = await params;
  const doc = LEGAL_DOCS[slug];

  if (!doc) notFound();

  return (
    <div className="min-h-screen bg-white text-zinc-900 flex flex-col">
      <AnnouncementBar />
      <Header />

      <section className="border-b border-zinc-200 bg-zinc-50 py-14 sm:py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-zinc-500 mb-6">
            <Link href="/" className="hover:text-[#B87D2B] transition-colors">
              Home
            </Link>
            <span>/</span>
            <span className="text-zinc-900 font-bold">{doc.title}</span>
          </nav>

          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#B87D2B] mb-2">
            {doc.eyebrow}
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold text-zinc-900">{doc.title}</h1>
          <p className="text-xs text-zinc-500 mt-2">Last Updated: {doc.updated}</p>
        </div>
      </section>

      <main className="flex-1 py-12 sm:py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          {doc.sections.map((sec) => (
            <section
              key={sec.heading}
              className="bg-white border border-zinc-200 rounded-xl p-6 space-y-2"
            >
              <h2 className="text-lg font-bold text-zinc-900">{sec.heading}</h2>
              <p className="text-sm text-zinc-600 leading-relaxed">{sec.body}</p>
            </section>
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
