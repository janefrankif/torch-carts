import Link from 'next/link';

export function SeoOverview() {
  return (
    <section
      id="about-torch-carts"
      aria-labelledby="seo-overview-heading"
      className="bg-zinc-50 border-t border-zinc-200 py-14 sm:py-16"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
        <h2
          id="seo-overview-heading"
          className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-900"
        >
          Official Torch Carts &amp; THC-A Vape Cartridges
        </h2>

        <p className="text-sm sm:text-base text-zinc-700 leading-relaxed">
          Looking for an authentic torch cart built for smooth flavor and reliable potency?{' '}
          <Link
            href="/shop/torch-carts"
            className="text-[#B87D2B] font-semibold hover:underline underline-offset-4"
          >
            Torch Carts
          </Link>{' '}
          delivers lab-tested THC-A liquid diamond disposables, 510-thread vape cartridges, and bold
          live resin profiles across 1g, 2g, 3.5g, and{' '}
          <Link
            href="/shop/torch5-collection"
            className="text-[#B87D2B] font-semibold hover:underline underline-offset-4"
          >
            Torch5
          </Link>{' '}
          5g releases. Every torch cart is batch-checked for purity, heavy metals, and pesticides,
          with public Certificates of Analysis so you always know what you are inhaling.
        </p>

        <p className="text-sm sm:text-base text-zinc-700 leading-relaxed">
          Whether you are exploring our Torch Carts collection, comparing{' '}
          <Link
            href="/shop/torch-disposables"
            className="text-[#B87D2B] font-semibold hover:underline underline-offset-4"
          >
            Torch Disposables
          </Link>
          , or reviewing safety standards under the{' '}
          <a
            href="https://www.law.cornell.edu/uscode/text/7/1639o"
            target="_blank"
            rel="noopener"
            className="text-[#B87D2B] font-semibold hover:underline underline-offset-4"
          >
            2018 U.S. Farm Bill
          </a>
          , orders ship discreetly across eligible states for adults 21+. Read our{' '}
          <Link
            href="/guides/torch-carts-buyers-guide"
            className="text-[#B87D2B] font-semibold hover:underline underline-offset-4"
          >
            Torch Carts Buyer Guide
          </Link>{' '}
          for sizing, pricing, and strain notes, check third-party{' '}
          <Link
            href="/lab-results"
            className="text-[#B87D2B] font-semibold hover:underline underline-offset-4"
          >
            Lab Results
          </Link>
          , or learn how hemp legality works through the{' '}
          <a
            href="https://www.ams.usda.gov/rules-regulations/hemp"
            target="_blank"
            rel="noopener"
            className="text-[#B87D2B] font-semibold hover:underline underline-offset-4"
          >
            USDA Hemp Program
          </a>{' '}
          and{' '}
          <a
            href="https://www.fda.gov/news-events/public-health-focus/fda-regulation-cannabis-and-cannabis-derived-products-including-cannabidiol-cbd"
            target="_blank"
            rel="noopener"
            className="text-[#B87D2B] font-semibold hover:underline underline-offset-4"
          >
            FDA Cannabis Regulation
          </a>
          .
        </p>
      </div>
    </section>
  );
}
