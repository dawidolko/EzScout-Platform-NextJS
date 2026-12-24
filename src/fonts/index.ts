/*
 * The two faces of the site: Besley, a sturdy slab from the age of printed match programmes,
 * for headings and figures, and Libre Franklin for everything else.
 */
import localFont from 'next/font/local';

const display = localFont({
  src: './besley-var-pl.woff2',
  weight: '400 900',
  variable: '--font-display',
  display: 'swap',
  adjustFontFallback: 'Times New Roman',
});

const text = localFont({
  src: './franklin-subset.woff2',
  weight: '400 750',
  variable: '--font-text',
  display: 'swap',
  adjustFontFallback: 'Arial',
});

export const fontVariables = `${display.variable} ${text.variable}`;
