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
import { getGuideBySlug, SEO_GUIDES } from '@/lib/seo-keywords';
import { ArrowLeft, ArrowRight } from 'lucide-react';

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://torchcarts.com';

export function generateStaticParams() {
  return SEO_GUIDES.map((guide) => ({ slug: guide.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);
  if (!guide) {
    return { title: 'Guide Not Found' };
  }

  return {
    title: guide.metaTitle,
    description: guide.metaDescription,
    keywords: guide.keywords,
    alternates: {
      canonical: `/guides/${guide.slug}`,
    },
    openGraph: {
      title: guide.metaTitle,
      description: guide.metaDescription,
      url: `${SITE_URL}/guides/${guide.slug}`,
      type: 'article',
    },
    twitter: {
      card: 'summary_large_image',
      title: guide.metaTitle,
      description: guide.metaDescription,
    },
  };
}

export default async function GuideDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);

  if (!guide) {
    notFound();
  }

  const relatedGuides = SEO_GUIDES.filter((item) => item.slug !== guide.slug).slice(0, 3);

  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Guides', item: `${SITE_URL}/guides` },
          {
            '@type': 'ListItem',
            position: 3,
            name: guide.title,
            item: `${SITE_URL}/guides/${guide.slug}`,
          },
        ],
      },
      {
        '@type': 'Article',
        headline: guide.title,
        description: guide.metaDescription,
        keywords: guide.keywords.join(', '),
        mainEntityOfPage: `${SITE_URL}/guides/${guide.slug}`,
        publisher: {
          '@type': 'Organization',
          name: 'Torch Carts',
          url: SITE_URL,
          logo: {
            '@type': 'ImageObject',
            url: `${SITE_URL}/assets/aistudio/images_edee2a51.png`,
            width: 738,
            height: 228,
          },
        },
      },
      {
        '@type': 'FAQPage',
        mainEntity: guide.faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer,
          },
        })),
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

      <section className="border-b border-zinc-200 bg-zinc-50 py-12 sm:py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 text-xs text-zinc-500 mb-5"
          >
            <Link href="/" className="hover:text-[#B87D2B] transition-colors">
              Home
            </Link>
            <span>/</span>
            <Link href="/guides" className="hover:text-[#B87D2B] transition-colors">
              Guides
            </Link>
            <span>/</span>
            <span className="text-zinc-900 font-semibold">{guide.category}</span>
          </nav>

          <p className="text-xs text-zinc-500 mb-3">
            <span>{guide.category}</span>
            <span aria-hidden="true" className="mx-2">·</span>
            <span>{guide.readTime}</span>
          </p>
          <h1 className="text-2xl sm:text-4xl font-bold tracking-tight text-zinc-900 leading-tight max-w-3xl">
            {guide.title}
          </h1>
          <p className="text-sm sm:text-base text-zinc-600 mt-4 leading-relaxed max-w-2xl">
            {guide.summary}
          </p>
        </div>
      </section>

      <main className="flex-1 max-w-4xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-12 space-y-12">
        <article className="space-y-10">
          {guide.sections.map((section) => (
            <section key={section.heading} className="space-y-3">
              <h2 className="text-xl sm:text-2xl font-bold text-zinc-900 tracking-tight">
                {section.heading}
              </h2>
              <div className="space-y-3 text-sm sm:text-base text-zinc-700 leading-relaxed max-w-[70ch]">
                {section.body.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
            </section>
          ))}
        </article>

        {/* Frequently Asked Questions */}
        <section className="border-t border-zinc-200 pt-10 space-y-5">
          <h2 className="text-xl sm:text-2xl font-bold text-zinc-900 tracking-tight">
            Frequently Asked Questions
          </h2>
          <div className="divide-y divide-zinc-200 border border-zinc-200 rounded-lg bg-zinc-50">
            {guide.faqs.map((faq) => (
              <div key={faq.question} className="p-5 sm:p-6 space-y-2">
                <h3 className="text-sm sm:text-base font-bold text-zinc-900">
                  {faq.question}
                </h3>
                <p className="text-sm text-zinc-600 leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Call to Action */}
        <section className="border border-zinc-200 bg-zinc-50 rounded-lg p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <h2 className="text-lg font-bold text-zinc-900">Explore Official Torch Carts</h2>
            <p className="text-sm text-zinc-600">
              Shop lab-tested 510 cartridges, disposables, gummies, and Torch5 editions.
            </p>
          </div>
          <Link
            href={guide.ctaHref}
            className="inline-flex items-center justify-center gap-2 bg-[#B87D2B] hover:bg-[#9F6A21] text-white font-semibold text-sm px-6 py-3 rounded transition-colors whitespace-nowrap shrink-0"
          >
            <span>{guide.ctaLabel}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </section>

        {/* Related Guides */}
        <section className="border-t border-zinc-200 pt-10 space-y-5">
          <div className="flex items-center justify-between gap-4">
            <h2 className="text-lg font-bold text-zinc-900">More Guides</h2>
            <Link
              href="/guides"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-600 hover:text-[#B87D2B] transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>All guides</span>
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {relatedGuides.map((related) => (
              <Link
                key={related.slug}
                href={`/guides/${related.slug}`}
                className="border border-zinc-200 hover:border-[#B87D2B] rounded-lg p-4 transition-colors space-y-1.5"
              >
                <p className="text-xs text-zinc-500">{related.category}</p>
                <p className="text-sm font-bold text-zinc-900 leading-snug">
                  {related.title}
                </p>
              </Link>
            ))}
          </div>
        </section>
      </main>

      <Footer />
      <CartDrawer />
      <SearchOverlay />
      <AgeGateModal />
      <Toast />
    </div>
  );
}
