/*
 * Every page of the site: its address in both languages, its search texts and its place in
 * the tree. The sitemap, the menus, the breadcrumbs, the share pictures and the tests all
 * read this one list.
 */
import type { Locale, Localized } from './i18n';

export const SITE = 'https://ezscout.dawidolko.pl';

export type PageKey =
  | 'home'
  | 'desk'
  | 'report'
  | 'compare'
  | 'template'
  | 'guides'
  | 'guide-report'
  | 'guide-heatmap'
  | 'guide-positions'
  | 'guide-events'
  | 'about';

export type Route = {
  path: Localized;
  /** Search title, under 60 characters, the phrase first. */
  title: Localized;
  /** Under 155 characters. */
  description: Localized;
  /** Short name for menus and breadcrumbs. */
  name: Localized;
  parent?: PageKey;
  updated: string;
};

const UPDATED = '2026-12-24';

export const ROUTES: Record<PageKey, Route> = {
  home: {
    path: { en: '/', pl: '/pl/' },
    title: {
      en: 'Football scouting report made in the browser | EzScout',
      pl: 'Raport skautingowy z meczu w przeglądarce | EzScout',
    },
    description: {
      en: 'Record passes, shots, duels and touches on a pitch. EzScout turns them into a heat map, figures and a scouting report to print. A demonstration project.',
      pl: 'Zaznaczaj na boisku podania, strzały, pojedynki i kontakty. EzScout zamienia je w mapę ciepła, liczby i raport skautingowy do druku. Projekt pokazowy.',
    },
    name: { en: 'Home', pl: 'Start' },
    updated: UPDATED,
  },
  desk: {
    path: { en: '/desk/', pl: '/pl/stanowisko/' },
    title: {
      en: 'Football match event recorder with heat map | EzScout',
      pl: 'Zapis zdarzeń meczowych i mapa ciepła gracza | EzScout',
    },
    description: {
      en: 'A pitch to record one player: passes, shots, duels and touches by mouse, finger or keyboard, with a match clock, a timeline, a heat map and undo.',
      pl: 'Boisko do zapisu gry jednego zawodnika: podania, strzały, pojedynki i kontakty myszą, palcem lub z klawiatury. Zegar, oś czasu i mapa ciepła.',
    },
    name: { en: 'Scouting desk', pl: 'Stanowisko' },
    updated: UPDATED,
  },
  report: {
    path: { en: '/report/', pl: '/pl/raport/' },
    title: {
      en: 'Player scouting report from match events | EzScout',
      pl: 'Raport skautingowy zawodnika ze zdarzeń | EzScout',
    },
    description: {
      en: 'The scouting report of one player: key figures, pitch, heat map, activity through the match, ratings and a verdict. Print it or save it as JSON or CSV.',
      pl: 'Raport o jednym zawodniku: liczby, boisko, mapa ciepła, aktywność w czasie meczu, oceny i wniosek. Wydrukuj go albo zapisz jako JSON lub CSV.',
    },
    name: { en: 'Player report', pl: 'Raport' },
    updated: UPDATED,
  },
  compare: {
    path: { en: '/compare/', pl: '/pl/porownanie/' },
    title: {
      en: 'Compare two football players side by side | EzScout',
      pl: 'Porównanie dwóch piłkarzy na podstawie meczu | EzScout',
    },
    description: {
      en: 'Two scouting reports next to each other: figures per 90 minutes, two heat maps and two sets of ratings, with a warning when a sample is too small.',
      pl: 'Dwa raporty obok siebie: liczby na 90 minut, dwie mapy ciepła i dwa zestawy ocen, z ostrzeżeniem, gdy próba jest za mała.',
    },
    name: { en: 'Comparison', pl: 'Porównanie' },
    updated: UPDATED,
  },
  template: {
    path: { en: '/scouting-report-template/', pl: '/pl/szablon-raportu-skauta/' },
    title: {
      en: 'Football scouting report template to print | EzScout',
      pl: 'Szablon raportu skauta piłkarskiego do druku | EzScout',
    },
    description: {
      en: 'A one page football scouting report template with a pitch, tally boxes, ratings and room for notes. Print it for the stand or fill it in on the desk.',
      pl: 'Jednostronicowy szablon raportu skauta: boisko, tabela do kresek, oceny i miejsce na notatki. Wydrukuj go na trybuny albo wypełnij na ekranie.',
    },
    name: { en: 'Report template', pl: 'Szablon raportu' },
    updated: UPDATED,
  },
  guides: {
    path: { en: '/guides/', pl: '/pl/poradnik/' },
    title: {
      en: 'Football scouting guides for beginners | EzScout',
      pl: 'Poradnik początkującego skauta piłkarskiego | EzScout',
    },
    description: {
      en: 'Four short guides: how to write a scouting report, how to read a heat map, what to watch by position and what each match event means here.',
      pl: 'Cztery krótkie teksty: jak napisać raport skautingowy, jak czytać mapę ciepła, na co patrzeć na każdej pozycji i co znaczą zdarzenia.',
    },
    name: { en: 'Guides', pl: 'Poradnik' },
    updated: UPDATED,
  },
  'guide-report': {
    path: {
      en: '/guides/how-to-write-a-scouting-report/',
      pl: '/pl/poradnik/jak-napisac-raport-skautingowy/',
    },
    title: {
      en: 'How to write a football scouting report | EzScout',
      pl: 'Jak napisać raport skautingowy piłkarza | EzScout',
    },
    description: {
      en: 'What belongs in a football scouting report, in what order, and how to keep what you saw apart from what you think. With an example paragraph.',
      pl: 'Co powinno znaleźć się w raporcie skautingowym, w jakiej kolejności i jak oddzielić to, co widzisz, od tego, co sądzisz. Z przykładowym akapitem.',
    },
    name: { en: 'How to write a report', pl: 'Jak napisać raport' },
    parent: 'guides',
    updated: UPDATED,
  },
  'guide-heatmap': {
    path: { en: '/guides/how-to-read-a-heat-map/', pl: '/pl/poradnik/jak-czytac-mape-ciepla/' },
    title: {
      en: 'How to read a football heat map | EzScout',
      pl: 'Jak czytać mapę ciepła piłkarza | EzScout',
    },
    description: {
      en: 'What a football heat map shows and what it hides, how this one is drawn, and three mistakes that turn a pretty picture into a wrong conclusion.',
      pl: 'Co pokazuje mapa ciepła piłkarza, a co ukrywa, jak powstaje ta na stronie i jakie trzy błędy zamieniają ładny obrazek w zły wniosek.',
    },
    name: { en: 'How to read a heat map', pl: 'Jak czytać mapę ciepła' },
    parent: 'guides',
    updated: UPDATED,
  },
  'guide-positions': {
    path: { en: '/guides/what-scouts-look-for/', pl: '/pl/poradnik/na-co-patrzy-skaut/' },
    title: {
      en: 'What football scouts look for by position | EzScout',
      pl: 'Na co patrzy skaut na każdej pozycji | EzScout',
    },
    description: {
      en: 'What to watch in a goalkeeper, full-back, centre-back, midfielder, winger and striker, and which of it a pitch full of events can show.',
      pl: 'Na co patrzeć u bramkarza, bocznego i środkowego obrońcy, pomocnika, skrzydłowego i napastnika oraz co z tego widać na boisku ze zdarzeniami.',
    },
    name: { en: 'What scouts look for', pl: 'Na co patrzy skaut' },
    parent: 'guides',
    updated: UPDATED,
  },
  'guide-events': {
    path: {
      en: '/guides/match-event-definitions/',
      pl: '/pl/poradnik/definicje-zdarzen-meczowych/',
    },
    title: {
      en: 'Progressive pass, duel, touch: definitions | EzScout',
      pl: 'Podanie progresywne, pojedynek: definicje | EzScout',
    },
    description: {
      en: 'How EzScout counts a pass, a progressive pass, a shot on target, a duel and a touch, why other sources count differently, and what per 90 means.',
      pl: 'Jak EzScout liczy podanie, podanie progresywne, strzał celny, pojedynek i kontakt, dlaczego inni liczą inaczej i co znaczy na 90 minut.',
    },
    name: { en: 'Event definitions', pl: 'Definicje zdarzeń' },
    parent: 'guides',
    updated: UPDATED,
  },
  about: {
    path: { en: '/about/', pl: '/pl/o-projekcie/' },
    title: {
      en: 'About EzScout, a demonstration project',
      pl: 'O projekcie EzScout: czym jest, a czym nie',
    },
    description: {
      en: 'EzScout is a portfolio project by Dawid Olko. What works, what is made up, how the figures are counted and what happens to the reports you make.',
      pl: 'EzScout to projekt do portfolio Dawida Olko. Co działa, co jest zmyślone, jak liczone są liczby i co dzieje się z raportami, które zrobisz.',
    },
    name: { en: 'About', pl: 'O projekcie' },
    updated: UPDATED,
  },
};

export const PAGE_KEYS = Object.keys(ROUTES) as PageKey[];
export const GUIDES = PAGE_KEYS.filter((key) => ROUTES[key].parent === 'guides') as GuideKey[];
export type GuideKey = Extract<PageKey, `guide-${string}`>;

export const pathOf = (key: PageKey, locale: Locale) => ROUTES[key].path[locale];
export const nameOf = (key: PageKey, locale: Locale) => ROUTES[key].name[locale];
export const shareOf = (key: PageKey, locale: Locale) => `/og/${locale}/${key}.jpg`;

/** From the home page down to the page itself. */
export function trail(key: PageKey): PageKey[] {
  const { parent } = ROUTES[key];
  if (key === 'home') return ['home'];
  return [...(parent ? trail(parent) : (['home'] as PageKey[])), key];
}

/** The last part of an address, for the pages that are made from a list. */
export const slugOf = (key: PageKey, locale: Locale) =>
  pathOf(key, locale).split('/').filter(Boolean).pop()!;
