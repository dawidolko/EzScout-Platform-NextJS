/* The sections had Polish ids before 2.2.0. A link with one of those still leads to its section: the old hash
   is swapped for the new one when the page loads. */
'use client';

import { useEffect } from 'react';

const RENAMED: Record<string, string> = {
  '#oferta': '#packages',
  '#jak-dzialamy': '#how-we-work',
  '#skutecznosc': '#results',
  '#kontakt': '#contact',
};

export function OldAnchors() {
  useEffect(() => {
    const swap = () => {
      const next = RENAMED[window.location.hash];
      if (next) window.location.replace(next);
    };
    swap();
    window.addEventListener('hashchange', swap);
    return () => window.removeEventListener('hashchange', swap);
  }, []);

  return null;
}
