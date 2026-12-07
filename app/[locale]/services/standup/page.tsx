import type { Metadata } from 'next';
import { buildRouteMetadata } from '@/lib/seo-routes';
import { StandUpMagicClient } from './standup-client';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return buildRouteMetadata('standup', locale);
}

export default function StandUpMagicPage() {
  return <StandUpMagicClient />;
}
