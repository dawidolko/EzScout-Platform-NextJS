/* The site header with the navigation, the phone menu and the language link.
   Escape closes the phone menu. Without it the only way out is the button, which leaves a keyboard user with
   no way to step back.
   The link of the section in view is marked.
   languageLink: The language switch is a plain link, so it works without JavaScript and is indexed
   separately. */
'use client';

import { useEffect, useState } from 'react';
import type { Content } from './content';
import NavSupport, { NavSupportMenu } from './support/NavSupport';

export function SiteHeader({ t }: { t: Content }) {
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState('');

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  useEffect(() => {
    const sections = ['packages', 'how-we-work', 'results', 'faq', 'contact'].flatMap((id) => {
      const el = document.getElementById(id);
      return el ? [el] : [];
    });
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setCurrent(`#${entry.target.id}`);
          else setCurrent((c) => (c === `#${entry.target.id}` ? '' : c));
        }
      },
      { rootMargin: '-35% 0px -60% 0px' },
    );
    sections.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const links = [
    { href: '#packages', label: t.nav.packages },
    { href: '#how-we-work', label: t.nav.how },
    { href: '#results', label: t.nav.results },
    { href: '#faq', label: t.nav.faq },
  ];

  const languageLink = (
    <a
      href={t.language.otherHref}
      hrefLang={t.language.otherLang}
      lang={t.language.otherLang}
      aria-label={`${t.language.other}: ${t.language.label}`}
      className="lang-label"
    >
      {t.language.other}
    </a>
  );

  return (
    <header className="masthead">
      <div className="wrap masthead-row">
        <a href={t.path} className="wordmark">
          EzScout
        </a>

        <nav aria-label={t.menu.label} className="nav">
          <ul>
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} aria-current={current === l.href ? 'location' : undefined}>
                  {l.label}
                </a>
              </li>
            ))}
            <li>
              <a href="#contact" className="btn btn--small" aria-current={current === '#contact' ? 'location' : undefined}>
                {t.nav.cta}
              </a>
            </li>
          </ul>
        </nav>

        <div className="masthead-tools">
          <NavSupport text={t.support} />
          {languageLink}
          <button
            type="button"
            className="menu-toggle"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? t.menu.close : t.menu.open}
          </button>
        </div>
      </div>

      {open && (
        <nav id="mobile-menu" aria-label={t.menu.labelMobile} className="drawer">
          <ul className="wrap">
            {[...links, { href: '#contact', label: t.nav.cta }].map((l) => (
              <li key={l.href}>
                <a href={l.href} onClick={() => setOpen(false)}>
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="wrap">
            <NavSupportMenu text={t.support} />
          </div>
        </nav>
      )}
    </header>
  );
}
