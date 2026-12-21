import { permanentRedirect } from 'next/navigation';

interface LegacyProductRedirectProps {
  params: Promise<{ slug: string }>;
}

export default async function LegacyProductRedirect({
  params,
}: LegacyProductRedirectProps) {
  const { slug } = await params;
  permanentRedirect(`/products/${slug}`);
}
