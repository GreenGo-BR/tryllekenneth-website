import type { Metadata } from 'next';

/**
 * Single source of truth for page URLs and per-page SEO metadata.
 *
 * The site is served from https://www.tryllekenneth.dk (the bare domain
 * redirects there), so every canonical, hreflang and sitemap URL uses www.
 */
export const SITE_URL = 'https://www.tryllekenneth.dk';

export type Locale = 'da' | 'en';

export type RouteKey =
  | 'home'
  | 'standup'
  | 'closeup'
  | 'children'
  | 'birthday'
  | 'weddings'
  | 'corporate'
  | 'christmas'
  | 'santa'
  | 'gallery'
  | 'contact'
  | 'faq';

type RouteSeo = {
  /** Path after the locale prefix, per language ('' = homepage). */
  path: Record<Locale, string>;
  title: Record<Locale, string>;
  description: Record<Locale, string>;
};

export const ROUTES: Record<RouteKey, RouteSeo> = {
  home: {
    path: { da: '', en: '' },
    title: {
      da: 'TrylleKenneth | Professionel Tryllekunstner i København',
      en: 'TrylleKenneth | Professional Magician in Copenhagen',
    },
    description: {
      da: 'Eksklusiv tryllekunst til firmaevents, bryllupper, julefrokoster og private arrangementer i hele Danmark.',
      en: 'Premium magic entertainment for corporate events, weddings and private celebrations across Denmark.',
    },
  },
  standup: {
    path: { da: '/services/standup', en: '/services/standup' },
    title: {
      da: 'Trylleri for Voksne | Stand-up Trylleri til Firmafester og Private Events',
      en: 'Stand-up Magic for Adults | Corporate and Private Event Magician',
    },
    description: {
      da: 'Professionel stand-up trylleri og magisk underholdning for voksne til firmafester, private events, bryllupper og særlige arrangementer i hele Danmark.',
      en: 'Professional stand-up magic and interactive entertainment for adult audiences, corporate events, private parties, weddings and special occasions in Denmark.',
    },
  },
  closeup: {
    path: { da: '/services/naermagi', en: '/services/closeup' },
    title: {
      da: 'Nærmagi til Events i København | TrylleKenneth',
      en: 'Close-up Magic for Events in Copenhagen | TrylleKenneth',
    },
    description: {
      da: 'Professionel nærmagi til firmaarrangementer, bryllup og events i København. Trylleri på tæt hold ved bordene og personlige magiske øjeblikke.',
      en: 'Professional close-up magic for corporate events, weddings and celebrations in Copenhagen. Personal magical moments with sleight of hand at the tables.',
    },
  },
  children: {
    path: { da: '/services/boernetrylleri', en: '/services/childrens' },
    title: {
      da: 'Børnetrylleri | Tryllekunstner til Børn | TrylleKenneth',
      en: "Children's Magic Shows in Copenhagen | TrylleKenneth",
    },
    description: {
      da: 'Børnetrylleri og interaktiv magisk underholdning til børnefødselsdage, skoler og familiebegivenheder i København og resten af Danmark.',
      en: "Children's magic and interactive entertainment for birthday parties, schools and family events in Copenhagen and across Denmark.",
    },
  },
  birthday: {
    path: { da: '/services/boernefoedselsdag', en: '/services/birthday-parties' },
    title: {
      da: 'Tryllekunstner til Børnefødselsdag | TrylleKenneth',
      en: "Magician for Children's Birthday Parties | TrylleKenneth",
    },
    description: {
      da: 'Book en tryllekunstner til børnefødselsdagen. Et interaktivt trylleshow, hvor fødselaren og gæsterne er med i magien – i København og hele Danmark.',
      en: "Book a magician for your child's birthday party. An interactive magic show where the birthday child and guests take part – in Copenhagen and across Denmark.",
    },
  },
  weddings: {
    path: { da: '/bryllupper', en: '/weddings' },
    title: {
      da: 'Tryllekunstner til Bryllup i København | TrylleKenneth',
      en: 'Wedding Entertainment | Elegant Magic for Weddings in Copenhagen',
    },
    description: {
      da: 'Magisk underholdning til bryllup i København – nærmagi ved bordene eller et elegant show. Skaber uforglemmelige minder på bryllupsdagen.',
      en: 'Professional magic entertainment for weddings in Copenhagen - close-up magic or elegant performances. Create unforgettable memories on your wedding day.',
    },
  },
  corporate: {
    path: { da: '/firmaarrangementer', en: '/corporate-events' },
    title: {
      da: 'Tryllekunstner til Firmafest i København | TrylleKenneth',
      en: 'Magician for Corporate Events in Denmark | TrylleKenneth',
    },
    description: {
      da: 'Magisk underholdning til firmaarrangementer, konferencer og teambuilding i København. Show med energi eller nærmagi – tilpasset jeres arrangement.',
      en: 'Magic entertainment for corporate events, conferences and team building in Copenhagen. High-energy shows or close-up magic tailored to your event.',
    },
  },
  christmas: {
    // /en/christmas-party redirects to /en/julefrokost, so that is the live English URL.
    path: { da: '/julefrokost', en: '/julefrokost' },
    title: {
      da: 'Underholdning til Julefrokost | Tryllekunstner TrylleKenneth',
      en: 'Christmas Party Magician in Copenhagen | TrylleKenneth',
    },
    description: {
      da: 'Festlig underholdning til firmajulefrokosten i København – nærmagi, stand-up show eller julemand, der skaber glæde blandt medarbejderne.',
      en: 'Festive Christmas entertainment for your company party in Copenhagen - magic that creates joy and memorable moments for your team.',
    },
  },
  santa: {
    path: { da: '/services/santa', en: '/services/santa' },
    title: {
      da: 'Julemand og Sæsonunderholdning til Arrangementer | TrylleKenneth',
      en: 'Santa Claus & Seasonal Shows in Denmark | TrylleKenneth',
    },
    description: {
      da: 'Professionel julemand og magisk sæsonunderholdning til jul, Halloween, fastelavn og andre arrangementer i Danmark.',
      en: 'Santa and magical entertainment for Christmas, Halloween, Fastelavn and special events in Denmark.',
    },
  },
  gallery: {
    path: { da: '/galleri', en: '/gallery' },
    title: {
      da: 'Galleri – Se Kenneth i Aktion | TrylleKenneth',
      en: 'Gallery – Kenneth in Action | TrylleKenneth',
    },
    description: {
      da: 'Se tryllekunstner Kenneth i aktion. Billeder af nærmagi, børnetrylleri og stand-up til firmaarrangementer, fester og bryllupper.',
      en: "See Kenneth in action at events, parties and performances. Photos of close-up magic, children's entertainment and stand-up performances.",
    },
  },
  contact: {
    path: { da: '/contact', en: '/contact' },
    title: {
      da: 'Kontakt og Booking af Tryllekunstner | TrylleKenneth',
      en: 'Contact & Book Magician Kenneth | TrylleKenneth',
    },
    description: {
      da: 'Kontakt tryllekunstner Kenneth direkte. Ring +45 40 85 27 28 eller send en forespørgsel via kontaktformularen.',
      en: 'Contact magician Kenneth directly. Call +45 40 85 27 28 or send an inquiry through the contact form.',
    },
  },
  faq: {
    path: { da: '/faq', en: '/faq' },
    title: {
      da: 'Ofte Stillede Spørgsmål om Booking | TrylleKenneth',
      en: 'FAQ – Booking a Magician | TrylleKenneth',
    },
    description: {
      da: 'Svar på ofte stillede spørgsmål om booking af tryllekunstner Kenneth, priser, varighed og muligheder for magisk underholdning til dit arrangement.',
      en: 'Answers to frequently asked questions about booking magician Kenneth, pricing, duration and magic entertainment options for your event.',
    },
  },
};

export function routeUrl(key: RouteKey, locale: Locale): string {
  return `${SITE_URL}/${locale}${ROUTES[key].path[locale]}`;
}

function toLocale(value: string): Locale {
  return value === 'en' ? 'en' : 'da';
}

/**
 * Full metadata (title, description, canonical, hreflang, Open Graph, Twitter)
 * for one route. Every folder that renders the same content (for example
 * /da/corporate-events and /da/firmaarrangementer) uses the same key, so
 * duplicates point to one canonical URL.
 */
export function buildRouteMetadata(key: RouteKey, localeParam: string): Metadata {
  const locale = toLocale(localeParam);
  const route = ROUTES[key];
  const title = route.title[locale];
  const description = route.description[locale];
  const canonical = routeUrl(key, locale);

  return {
    metadataBase: new URL(SITE_URL),
    title,
    description,
    alternates: {
      canonical,
      languages: {
        da: routeUrl(key, 'da'),
        en: routeUrl(key, 'en'),
        'x-default': routeUrl(key, 'en'),
      },
    },
    openGraph: {
      title,
      description,
      type: 'website',
      url: canonical,
      locale: locale === 'da' ? 'da_DK' : 'en_US',
      alternateLocale: locale === 'da' ? ['en_US'] : ['da_DK'],
      siteName: 'TrylleKenneth',
      images: [
        {
          url: '/og-image-1200x630.png',
          width: 1200,
          height: 630,
          alt: title,
          type: 'image/png',
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: ['/og-image-1200x630.png'],
    },
  };
}

/** Helper for the small server layouts that wrap client-component pages. */
export function routeMetadataGenerator(key: RouteKey) {
  return async function generateMetadata({
    params,
  }: {
    params: Promise<{ locale: string }>;
  }): Promise<Metadata> {
    const { locale } = await params;
    return buildRouteMetadata(key, locale);
  };
}
