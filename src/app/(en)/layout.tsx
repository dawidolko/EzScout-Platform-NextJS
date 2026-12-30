import type { Metadata } from 'next';
import '../globals.css';
import { fontVariables } from '../fonts';
import { CONTENT_SECURITY_POLICY } from '../csp';
import { CONTENT } from '@/components/content';
import { OldAnchors } from '@/components/OldAnchors';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';

const t = CONTENT['en'];

const OG_ALT = 'The home page of EzScout: A report that says whether he is worth buying, above a match with three numbered moments';

export const metadata: Metadata = {
  metadataBase: new URL('https://ezscout.dawidolko.pl'),
  title: { default: 'Scouting reports and match analysis | EzScout', template: '%s | EzScout' },
  description: 'Scouting reports and match analysis for clubs, agents and coaching staff. Data collected by hand, conclusions written by an analyst, delivered in 48 hours.',
  keywords: ['football scouting', 'scouting report', 'match analysis', 'player analysis', 'opposition analysis'],
  authors: [{ name: 'Dawid Olko', url: 'https://dawidolko.pl' }],
  icons: { icon: [{ url: '/favicon.svg', type: 'image/svg+xml' }] },
  openGraph: {
    type: 'website',
    locale: 'en_GB',
    alternateLocale: 'pl_PL',
    url: 'https://ezscout.dawidolko.pl/',
    siteName: 'EzScout',
    title: 'Scouting reports and match analysis | EzScout',
    description: 'Scouting reports and match analysis for clubs, agents and coaching staff. Data collected by hand, conclusions written by an analyst, delivered in 48 hours.',
    images: [{ url: 'https://ezscout.dawidolko.pl/og-image.png', width: 1200, height: 630, alt: OG_ALT }],
  },
  twitter: { card: 'summary_large_image', title: 'Scouting reports and match analysis | EzScout', description: 'Scouting reports and match analysis for clubs, agents and coaching staff. Data collected by hand, conclusions written by an analyst, delivered in 48 hours.', images: ['https://ezscout.dawidolko.pl/og-image.png'] },
  alternates: {
    canonical: 'https://ezscout.dawidolko.pl/',
    languages: {
      en: 'https://ezscout.dawidolko.pl/',
      pl: 'https://ezscout.dawidolko.pl/pl/',
      'x-default': 'https://ezscout.dawidolko.pl/',
    },
  },
  robots: { index: true, follow: true },
  referrer: 'strict-origin-when-cross-origin',
};

const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      name: 'EzScout',
      url: 'https://ezscout.dawidolko.pl/',
      description: 'Scouting reports and match analysis for clubs, agents and coaching staff. Data collected by hand, conclusions written by an analyst, delivered in 48 hours.',
      inLanguage: 'en',
      author: { '@type': 'Person', name: 'Dawid Olko', url: 'https://dawidolko.pl' },
    },
    {
      '@type': 'Service',
      name: 'Football scouting and match analysis',
      url: 'https://ezscout.dawidolko.pl/',
      description: 'Scouting reports and match analysis for clubs, agents and coaching staff. Data collected by hand, conclusions written by an analyst, delivered in 48 hours.',
      serviceType: 'Football scouting and match analysis',
      areaServed: 'PL',
      provider: { '@type': 'Person', name: 'Dawid Olko', url: 'https://dawidolko.pl' },
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={fontVariables}>
      <head>
        <meta httpEquiv="Content-Security-Policy" content={CONTENT_SECURITY_POLICY} />
        <script src="/a11y/a11y-panel.js" data-accent="#17583c" defer></script>
        <link rel="manifest" href="/site.webmanifest" />
        <meta name="theme-color" content="#ffffff" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <script src="/pwa.js" defer></script>
        <script src="/support/support-button.js" defer></script>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </head>
      <body>
        <a className="skip-link" href="#main-content">
          {t.skipLink}
        </a>
        <SiteHeader t={t} />
        <main id="main-content">{children}</main>
        <SiteFooter t={t} />
        <OldAnchors />
      </body>
    </html>
  );
}
