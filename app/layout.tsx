import type { Metadata, Viewport } from 'next';
import { Comic_Neue } from 'next/font/google';
import './globals.css';
import { CartProvider } from '@/lib/cart-context';
import { PRODUCTS, HOMEPAGE_FAQS } from '@/lib/products';
import { ALL_SEO_KEYWORDS } from '@/lib/seo-keywords';

const comicNeue = Comic_Neue({
  subsets: ['latin'],
  weight: ['300', '400', '700'],
  variable: '--font-comic-neue',
  display: 'swap',
});

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://torchcarts.com';
const SITE_NAME = 'Torch Carts';
const SITE_TITLE = 'Torch Carts | Premium THC-A Live Resin Vapes, Carts & Disposables';
const SITE_DESCRIPTION =
  'Shop official Torch Carts THC-A liquid diamond disposables, 510 cartridges, Torch5 Anniversary editions, and gummies. Lab-tested & discreet US shipping.';

export const viewport: Viewport = {
  themeColor: '#FFFFFF',
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_TITLE,
    template: '%s | Torch Carts',
  },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  keywords: ALL_SEO_KEYWORDS,
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  alternates: {
    canonical: '/',
  },
  verification: {
    google: 'LK47J9AEVY3ke0yTsJhJ9uX3FA263IjdlZYc5WG003w',
  },
  icons: {
    icon: [
      { url: '/assets/aistudio/images_edee2a51.png', type: 'image/png' },
    ],
    shortcut: '/assets/aistudio/images_edee2a51.png',
    apple: '/assets/aistudio/images_edee2a51.png',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: SITE_URL,
    siteName: SITE_NAME,
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [
      {
        url: '/assets/aistudio/images_edee2a51.png',
        width: 738,
        height: 228,
        alt: 'Torch Carts Official Logo',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: ['/assets/aistudio/images_edee2a51.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

function buildGoogleSearchStructuredData() {
  const featuredEight = PRODUCTS.slice(0, 8);

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': `${SITE_URL}/#organization`,
        name: SITE_NAME,
        url: SITE_URL,
        logo: {
          '@type': 'ImageObject',
          url: `${SITE_URL}/assets/aistudio/images_edee2a51.png`,
          width: 738,
          height: 228,
        },
        image: `${SITE_URL}/assets/aistudio/images_edee2a51.png`,
        description: SITE_DESCRIPTION,
      },
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        url: SITE_URL,
        name: SITE_NAME,
        description: SITE_DESCRIPTION,
        publisher: {
          '@id': `${SITE_URL}/#organization`,
        },
        potentialAction: {
          '@type': 'SearchAction',
          target: {
            '@type': 'EntryPoint',
            urlTemplate: `${SITE_URL}/shop?q={search_term_string}`,
          },
          'query-input': 'required name=search_term_string',
        },
      },
      {
        '@type': 'Store',
        '@id': `${SITE_URL}/#store`,
        name: 'Torch Carts Official Store',
        url: SITE_URL,
        image: `${SITE_URL}/assets/aistudio/images_edee2a51.png`,
        priceRange: '$$',
        paymentAccepted: 'Apple Pay, Venmo, Chime',
        currenciesAccepted: 'USD',
        aggregateRating: {
          '@type': 'AggregateRating',
          ratingValue: '4.9',
          reviewCount: '14820',
          bestRating: '5',
          worstRating: '1',
        },
      },
      {
        '@type': 'ItemList',
        '@id': `${SITE_URL}/#featured-products`,
        name: 'Featured Torch Carts Products',
        numberOfItems: featuredEight.length,
        itemListElement: featuredEight.map((product, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          item: {
            '@type': 'Product',
            name: product.name,
            image: product.image,
            description: product.description,
            sku: product.labBatch,
            brand: {
              '@type': 'Brand',
              name: SITE_NAME,
            },
            offers: {
              '@type': 'Offer',
              url: `${SITE_URL}/products/${product.slug}`,
              priceCurrency: 'USD',
              price: product.price.toFixed(2),
              availability: 'https://schema.org/InStock',
              itemCondition: 'https://schema.org/NewCondition',
            },
            aggregateRating: {
              '@type': 'AggregateRating',
              ratingValue: String(product.rating),
              reviewCount: String(product.reviewsCount),
              bestRating: '5',
              worstRating: '1',
            },
          },
        })),
      },
      {
        '@type': 'FAQPage',
        '@id': `${SITE_URL}/#faq`,
        mainEntity: HOMEPAGE_FAQS.map((faq) => ({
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
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const structuredData = buildGoogleSearchStructuredData();

  return (
    <html lang="en" className={comicNeue.variable}>
      <body
        className="bg-white text-zinc-900 min-h-screen flex flex-col font-sans antialiased selection:bg-[#B87D2B] selection:text-white"
        suppressHydrationWarning
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData).replace(/</g, '\\u003c'),
          }}
        />
        <CartProvider>{children}</CartProvider>
      </body>
    </html>
  );
}
