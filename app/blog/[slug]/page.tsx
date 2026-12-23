import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { BLOG_POSTS } from '@/lib/products';
import { AnnouncementBar } from '@/components/announcement-bar';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { CartDrawer } from '@/components/cart-drawer';
import { SearchOverlay } from '@/components/search-overlay';
import { AgeGateModal } from '@/components/age-gate-modal';
import { Toast } from '@/components/toast';
import { Calendar, Clock, ArrowLeft, ArrowRight } from 'lucide-react';

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://torchcarts.com';

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  if (!post) return { title: 'Article Not Found' };

  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      title: post.title,
      description: post.excerpt,
      url: `${SITE_URL}/blog/${post.slug}`,
      type: 'article',
      images: post.image ? [{ url: post.image, alt: post.title }] : undefined,
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description: post.excerpt,
      images: post.image ? [post.image] : undefined,
    },
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);

  if (!post) notFound();

  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Blog', item: `${SITE_URL}/blog` },
          { '@type': 'ListItem', position: 3, name: post.title, item: `${SITE_URL}/blog/${post.slug}` },
        ],
      },
      {
        '@type': 'BlogPosting',
        headline: post.title,
        description: post.excerpt,
        image: post.image,
        author: { '@type': 'Person', name: post.author },
        datePublished: post.date,
        mainEntityOfPage: `${SITE_URL}/blog/${post.slug}`,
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

      <article className="flex-1 py-12 sm:py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-zinc-500">
            <Link href="/" className="hover:text-[#B87D2B] transition-colors">
              Home
            </Link>
            <span>/</span>
            <Link href="/blog" className="hover:text-[#B87D2B] transition-colors">
              Blog
            </Link>
            <span>/</span>
            <span className="text-zinc-900 font-bold truncate">{post.title}</span>
          </nav>

          <header className="space-y-4">
            <span className="inline-block text-xs font-bold uppercase tracking-[0.16em] text-[#B87D2B]">
              {post.category}
            </span>
            <h1 className="text-3xl sm:text-4xl font-bold text-zinc-900 leading-tight">
              {post.title}
            </h1>
            <div className="flex flex-wrap items-center gap-4 text-xs text-zinc-500">
              <span>By {post.author}</span>
              <span className="inline-flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5 text-[#B87D2B]" />
                {post.date}
              </span>
              <span className="inline-flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-[#B87D2B]" />
                {post.readTime}
              </span>
            </div>
          </header>

          <div className="relative h-72 sm:h-96 w-full rounded-xl overflow-hidden border border-zinc-200 bg-zinc-50">
            <Image
              src={post.image}
              alt={post.title}
              fill
              priority
              sizes="(max-width: 768px) 100vw, 768px"
              className="object-cover"
              referrerPolicy="no-referrer"
            />
          </div>

          <div className="space-y-5 text-sm sm:text-base text-zinc-700 leading-relaxed">
            <p className="font-bold text-zinc-900">{post.excerpt}</p>
            <p>
              Torch Carts formulates each batch using verified hemp-derived extracts paired with
              precision ceramic heating cores designed to vaporize dense THC-A liquid diamonds and
              live resin terpenes evenly without scorching.
            </p>
            <p>
              Before purchasing any vaporization cartridge or disposable, always inspect the
              corresponding 3rd-party Certificate of Analysis (COA) to confirm potency accuracy,
              terpene composition, and strict 2018 Farm Bill compliance (&lt;0.3% Delta-9 THC by dry
              weight).
            </p>
          </div>

          <div className="pt-8 border-t border-zinc-200 flex flex-wrap items-center justify-between gap-4">
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-xs font-bold text-zinc-700 hover:text-[#B87D2B] transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to All Articles
            </Link>

            <Link
              href="/shop"
              className="inline-flex items-center gap-2 bg-[#B87D2B] hover:bg-[#9F6A21] text-white font-bold text-xs uppercase tracking-[0.1em] px-5 py-3 rounded-md transition-colors"
            >
              <span>Shop Featured Catalog</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </article>

      <Footer />
      <CartDrawer />
      <SearchOverlay />
      <AgeGateModal />
      <Toast />
    </div>
  );
}
