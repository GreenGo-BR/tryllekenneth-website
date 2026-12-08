import type { ReactNode } from 'react';
import { routeMetadataGenerator } from '@/lib/seo-routes';

// Per-page title, description, canonical and hreflang (the page itself is a client component).
export const generateMetadata = routeMetadataGenerator('christmas');

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
