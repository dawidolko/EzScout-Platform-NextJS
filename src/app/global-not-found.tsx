import type { Metadata } from 'next';
import './globals.css';
import { fontVariables } from './fonts';
import { CONTENT_SECURITY_POLICY } from './csp';

export const metadata: Metadata = {
  title: 'Page not found | EzScout',
  description: 'This address does not exist on EzScout. Go back to the home page or open the Polish version of the site.',
  robots: { index: false, follow: true },
  referrer: 'strict-origin-when-cross-origin',
};

export default function GlobalNotFound() {
  return (
    <html lang="en" className={fontVariables}>
      <head>
        <meta httpEquiv="Content-Security-Policy" content={CONTENT_SECURITY_POLICY} />
        <script src="/a11y/a11y-panel.js" data-accent="#17583c" defer></script>
      </head>
      <body>
        <main id="main-content" className="missing wrap">
          <h1>Page not found</h1>
          <p>The address may be mistyped, or the page may have moved.</p>
          <div className="hero-ways">
            <a href="/" className="btn">
              Back to the home page
            </a>
            <a href="/pl/" lang="pl" hrefLang="pl" className="btn btn--line">
              Strona główna po polsku
            </a>
          </div>
        </main>
      </body>
    </html>
  );
}
