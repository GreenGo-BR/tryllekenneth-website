import { ReactNode } from 'react';
import { notFound } from 'next/navigation';
import { getMessages } from 'next-intl/server';
import { NextIntlClientProvider } from 'next-intl';
import { StructuredData, MultipleStructuredData } from '@/components/structured-data';
import {
  PersonSchema,
  LocalBusinessSchema,
  PerformerSchema,
  OrganizationSchema,
  WebsiteSchema,
} from '@/lib/structured-data';
import { buildRouteMetadata } from '@/lib/seo-routes';
import type { Metadata } from 'next';

const locales = ['en', 'da'];

type LocaleLayoutProps = {
  children: ReactNode;
  params: Promise<{ locale: string }>;
};

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: LocaleLayoutProps): Promise<Metadata> {
  const { locale } = await params;
  
  if (!locales.includes(locale)) {
    return {};
  }

  // Homepage metadata; inner pages override it with their own layout or page metadata.
  return buildRouteMetadata('home', locale);
}

export default async function LocaleLayout({
  children,
  params,
}: LocaleLayoutProps) {
  const { locale } = await params;

  if (!locales.includes(locale)) {
    notFound();
  }

  // Pass locale explicitly to getMessages
  const messages = await getMessages({ locale });

  // Generate structured data schemas for this locale
  const schemas = [
    PersonSchema(locale),
    LocalBusinessSchema(locale),
    PerformerSchema(locale),
    OrganizationSchema(locale),
    WebsiteSchema(locale),
  ];

  return (
    <NextIntlClientProvider messages={messages} locale={locale}>
      <MultipleStructuredData schemas={schemas} />
      {children}
    </NextIntlClientProvider>
  );
}

