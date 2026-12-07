import type { ReactNode } from 'react';
import { routeMetadataGenerator } from '@/lib/seo-routes';
import { StructuredData } from '@/components/structured-data';
import { FAQSchema } from '@/lib/structured-data';

// Per-page title, description, canonical and hreflang (the page itself is a client component).
export const generateMetadata = routeMetadataGenerator('faq');

export default async function Layout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  // FAQ structured data belongs only on the page that shows the questions.
  return (
    <>
      <StructuredData data={FAQSchema(locale)} />
      {children}
    </>
  );
}
