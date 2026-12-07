import { MetadataRoute } from 'next'
import { ROUTES, routeUrl, type RouteKey } from '@/lib/seo-routes'

// Every page in both languages, with the same URLs the pages declare as canonical.
const pages: { key: RouteKey; priority: number; changeFrequency: 'weekly' | 'monthly' | 'yearly' }[] = [
  { key: 'home', priority: 1.0, changeFrequency: 'weekly' },
  { key: 'standup', priority: 0.9, changeFrequency: 'yearly' },
  { key: 'closeup', priority: 0.9, changeFrequency: 'yearly' },
  { key: 'children', priority: 0.9, changeFrequency: 'yearly' },
  { key: 'birthday', priority: 0.9, changeFrequency: 'yearly' },
  { key: 'weddings', priority: 0.85, changeFrequency: 'monthly' },
  { key: 'corporate', priority: 0.85, changeFrequency: 'monthly' },
  { key: 'christmas', priority: 0.85, changeFrequency: 'monthly' },
  { key: 'santa', priority: 0.85, changeFrequency: 'monthly' },
  { key: 'gallery', priority: 0.7, changeFrequency: 'monthly' },
  { key: 'contact', priority: 0.8, changeFrequency: 'monthly' },
  { key: 'faq', priority: 0.75, changeFrequency: 'monthly' },
]

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = []

  for (const page of pages) {
    if (!ROUTES[page.key]) continue
    const languages = {
      da: routeUrl(page.key, 'da'),
      en: routeUrl(page.key, 'en'),
      'x-default': routeUrl(page.key, 'en'),
    }
    for (const locale of ['da', 'en'] as const) {
      entries.push({
        url: routeUrl(page.key, locale),
        lastModified: new Date(),
        changeFrequency: page.changeFrequency,
        priority: page.priority,
        alternates: { languages },
      })
    }
  }

  return entries
}
