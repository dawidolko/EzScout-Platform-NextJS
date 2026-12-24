import localFont from 'next/font/local';

/*
 * Self-hosted woff2 subsets with Polish coverage, so the build needs no network
 * and the site makes no external request: a slab serif for headings and names,
 * a sans for everything that is read or compared.
 */
const serif = localFont({
  src: './fonts/besley-var-pl.woff2',
  weight: '400 800',
  display: 'swap',
  variable: '--font-besley',
  adjustFontFallback: 'Times New Roman',
  fallback: ['Georgia', 'Cambria', 'serif'],
});

const sans = localFont({
  src: './fonts/public-sans-var-pl.woff2',
  weight: '100 900',
  display: 'swap',
  variable: '--font-public-sans',
  adjustFontFallback: 'Arial',
  fallback: ['Helvetica Neue', 'Arial', 'sans-serif'],
});

export const fontVariables = `${serif.variable} ${sans.variable}`;
