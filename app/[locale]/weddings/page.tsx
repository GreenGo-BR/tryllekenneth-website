import type { Metadata } from 'next';
import { buildRouteMetadata } from '@/lib/seo-routes';
import { WeddingClient } from '../bryllupper/wedding-client';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return buildRouteMetadata('weddings', locale);
}

export default function WeddingPage() {
  return <WeddingClient />;
}
