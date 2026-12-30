/*
 * Site copy in two languages.
 *
 * English is the default (route `/`), Polish lives at `/pl/`. Everything,
 * including the skip link and form messages, sits here, so adding a language
 * never means touching a component. The Polish copy leaves here with hard spaces
 * after one-letter words and between a number and what it counts, so a line never
 * ends on them.
 */

export type Language = 'en' | 'pl';

export type Package = {
  name: string;
  price: string;
  text: string;
  terms: string[];
  marked?: boolean;
};

export type Content = {
  htmlLang: string;
  path: string;
  skipLink: string;
  nav: { packages: string; how: string; results: string; faq: string; cta: string };
  support: { label: string; lead: string; install: string; newTab: string; hint: string; gh: string; bc: string };
  menu: { open: string; close: string; label: string; labelMobile: string };
  language: { label: string; other: string; otherHref: string; otherLang: string };
  hero: {
    title: string;
    text: string;
    ctaMain: string;
    ctaSecond: string;
    cardIntro: string;
    cardTitle: string;
    cardMark: string;
    cardRatings: [string, number][];
    cardConclusion: string;
  };
  packages: { title: string; text: string; marked: string; order: string; orderSr: string };
  packageList: Package[];
  how: { title: string; text: string; steps: { title: string; text: string }[] };
  results: { title: string; paragraph1: string; paragraph2: string };
  figures: { label: string; value: string; text: string }[];
  faq: { title: string; questions: { question: string; answer: string }[] };
  contact: {
    title: string;
    text: string;
    name: string;
    email: string;
    message: string;
    hint: string;
    send: string;
    errors: { name: string; email: string; message: string };
    success: string;
  };
  footer: { text: string; site: string; contact: string; hours: string; city: string; rights: string; author: string };
  match: {
    alt: string;
    caption: string;
    notes: { title: string; text?: string; see: string; why: string; report: string }[];
    panel: { hint: string; pin: string; arrow: string; see: string; why: string; report: string; previous: string; next: string; count: string; close: string };
  };
  sample: { title: string; text: string; conclusion: string; map: string; mapAlt: string; markingAlt: string };
  keeperAlt: string;
};

const EN: Content = {
  htmlLang: 'en',
  path: '/',
  skipLink: 'Skip to main content',
  nav: { packages: 'Packages', how: 'How we work', results: 'Results', faq: 'FAQ', cta: 'Order a report' },
  support: { label: 'Support', lead: 'Like it? Support development', install: 'Install app', newTab: '(opens in a new tab)', hint: 'On iPhone or iPad, tap Share, then Add to Home Screen.', gh: 'monthly or one-time', bc: 'one-time tip in PLN' },
  menu: { open: 'Menu', close: 'Close', label: 'Main', labelMobile: 'Main (mobile)' },
  language: { label: 'Language', other: 'PL', otherHref: '/pl/', otherLang: 'pl' },
  hero: {
    title: 'A report that says whether he is worth buying',
    text:
      'We collect match data by hand, minute by minute, and the conclusions are written by the ' +
      'analyst who watched the game. You get a PDF with a rating, a tactical profile and a plain ' +
      'recommendation within 48 hours.',
    ctaMain: 'See the packages',
    ctaSecond: 'How we work',
    cardIntro: 'Player report',
    cardTitle: 'Centre-back, 21',
    cardMark: 'Recommended',
    cardRatings: [['Aerial duels', 86], ['Progression on the ball', 71], ['Positioning off the ball', 64], ['One-v-one defending', 78]],
    cardConclusion:
      'Dominant in the air and reads crosses well. Loses his shape against a high press; ready ' +
      'now for a side defending deep, needs a season for one pressing high.',
  },
  packages: {
    title: 'Packages',
    text: 'Each package states a number of matches watched and a delivery format. No subscription: you pay for the report you order.',
    marked: 'Most popular',
    order: 'Order',
    orderSr: 'the {n} package',
  },
  packageList: [
    { name: 'Screening', price: '£65', text: 'One match, one page of conclusions. Useful when you need to thin a shortlist quickly.',
      terms: ['1 match watched', 'Rating across 6 categories', 'PDF, 1 page', 'Delivered in 48 h'] },
    { name: 'Report', price: '£170', text: 'A full player profile from three matches in the last two months.',
      terms: ['3 matches watched', 'Tactical profile and position map', 'Comparison against the league', 'PDF, 8–10 pages', 'Delivered in 5 days'], marked: true },
    { name: 'Matchday', price: '£410', text: 'Opposition analysis before a specific fixture: patterns, set pieces, weak points.',
      terms: ['5 opposition matches', 'Build-up and press-resistance patterns', 'Set pieces', 'Recorded walkthrough (25 min)', 'Delivered in 7 days'] },
    { name: 'Club', price: 'from £520', text: 'An ongoing arrangement: a watchlist of players and a monthly report.',
      terms: ['Up to 10 players tracked', 'Monthly report', 'Phone consultations', 'Archive of previous ratings'] },
  ],
  how: {
    title: 'How we work',
    text: 'Three steps, one lead analyst and a deadline we state before accepting the job.',
    steps: [
      { title: 'Enquiry', text: 'You give us the name, the club and the date you need the report by. If the player is not playing in the coming weeks, we say so immediately.' },
      { title: 'Observation', text: 'The analyst watches the agreed number of matches and logs events minute by minute: duels, passes under pressure, positioning off the ball.' },
      { title: 'Report', text: 'You get a PDF with a rating, a tactical profile and an unambiguous recommendation. No charts that cannot be turned into a decision.' },
    ],
  },
  results: {
    title: 'Results',
    paragraph1: 'A report is worth whatever decision it enables. So after every transfer we worked on, we go back to the player a season later and check whether the rating held up.',
    paragraph2: 'We also publish the cases we got wrong, together with the reason. Scouting without misses does not exist; scouting that learns from them does. The figures here are sample data of a portfolio project.',
  },
  figures: [
    { label: 'Reports', value: '340+', text: 'Delivered since 2023 to clubs and agents.' },
    { label: 'Delivery', value: '48 h', text: 'For the Screening package, from confirmation.' },
    { label: 'Accuracy', value: '71%', text: 'Of recommendations confirmed a season after transfer.' },
    { label: 'Clubs', value: '18', text: 'Working with us regularly, second and third tier.' },
  ],
  faq: {
    title: 'Frequently asked questions',
    questions: [
      { question: 'Where does the data come from?', answer: 'From match footage the analyst watches in full. Public statistics are used to compare against the league, but the rating comes from observation, not a spreadsheet.' },
      { question: 'Do I get the report in an editable format?', answer: 'A PDF as standard. On request we add a sheet of raw events (CSV) if you want to compute your own metrics.' },
      { question: 'What if the player does not feature by the agreed date?', answer: 'We move the date and tell you in advance. If the break runs longer than a month, we refund in full.' },
      { question: 'Do you only work with clubs?', answer: 'No. Screening and Report are most often ordered by agents and by players themselves, who want to know how they compare to the league.' },
      { question: 'How does payment work?', answer: 'An invoice with seven-day terms. For a first commission we ask for half up front.' },
    ],
  },
  contact: {
    title: 'Order a report',
    text: 'Tell us who to watch and by when. We answer within one working day with a date and a quote.',
    name: 'Full name',
    email: 'Email',
    message: 'Who should we watch',
    hint: 'Name, club, position and the date you need the report by.',
    send: 'Send enquiry',
    errors: {
      name: 'Enter a name, at least two characters.',
      email: 'Enter a valid email address.',
      message: 'Describe the job in at least 20 characters.',
    },
    success: 'Thank you, the form passed validation. This is a demonstration build, so nothing is actually sent.',
  },
  footer: {
    text: 'Scouting reports and match analysis. Data collected by hand, conclusions written by an analyst, not by a generator.',
    site: 'Site',
    contact: 'Contact',
    hours: 'Monday to Friday, 9:00 – 17:00',
    city: 'Rzeszów, Poland',
    rights: 'EzScout. Portfolio project, demonstration site.',
    author: 'Built by',
  },
  match: {
    alt: 'A friendly match seen from the stand: defenders in red and white stripes and forwards in yellow in front of the goal, the goalkeeper by the near post.',
    caption: 'Photo: a friendly in Algiers, 2018. U.S. Navy, public domain.',
    notes: [
      {
        title: 'Marking',
        text: 'Number 3 stands between his man and the goal. We note how much room he leaves each time the ball goes wide.',
        see: 'Number 3 stands right beside number 19, on the side of the goal.',
        why: 'Marked this closely, a forward has no time to turn. One step too late is enough for a shot.',
        report: 'How much room the defender leaves and who wins the duel, with the minute. This is where the one-v-one rating comes from.',
      },
      {
        title: 'Run into the box',
        text: 'A forward and a defender set off together. We note who sees the ball first and who only follows the other.',
        see: 'A defender in red and white runs a step ahead of a forward in yellow. The forward is looking up.',
        why: 'Whoever judges the flight of the ball first gets to it first. The other can only chase.',
        report: 'Who set off first and whether the defender kept his man in sight. It counts towards positioning off the ball.',
      },
      {
        title: 'Goalkeeper',
        text: 'He covers the near post. We note where he stands when the cross comes in and when he decides to leave his line.',
        see: 'The goalkeeper is running close to the post, with his back to the stand.',
        why: 'By one post he leaves the rest of the goal open, so it matters how soon he is back in the middle.',
        report: 'Where he stands when the cross comes in, and whether he leaves his line or stays on it.',
      },
      {
        title: 'Recovery run',
        see: 'A player in red and white runs from deep towards the goal area. The arrow shows where he is heading.',
        why: 'One more defender in front of goal closes the space for a rebound.',
        report: 'When he starts to run, whether he gets there in time and whom he picks up. We log it with the minute.',
      },
    ],
    panel: {
      hint: 'Pick a number or the arrow',
      pin: '{n}: {title}, open the note',
      arrow: 'Arrow: {title}, open the note',
      see: 'What we see',
      why: 'Why it matters',
      report: 'What goes into the report',
      previous: 'Previous note',
      next: 'Next note',
      count: '{n} of {total}',
      close: 'Close the note',
    },
  },
  sample: {
    title: 'What you get',
    text: 'A page from a sample report. The player is invented, the layout is the one you receive.',
    conclusion: 'Conclusion',
    map: 'Where he wins his duels',
    mapAlt: 'Drawing of a half pitch marking where the centre-back stands and the duels he wins in front of his goal.',
    markingAlt: 'A defender with number 3 stands between a forward with number 19 and the goal.',
  },
  keeperAlt: 'A goalkeeper in blue moves towards his near post.',
};

const PL: Content = {
  htmlLang: 'pl',
  path: '/pl/',
  skipLink: 'Przejdź do treści głównej',
  nav: { packages: 'Oferta', how: 'Jak działamy', results: 'Skuteczność', faq: 'FAQ', cta: 'Zamów raport' },
  support: { label: 'Wesprzyj', lead: 'Podoba Ci się? Wesprzyj rozwój', install: 'Zainstaluj aplikację', newTab: '(otwiera się w nowej karcie)', hint: 'Na iPhonie lub iPadzie stuknij Udostępnij, a potem „Do ekranu początkowego”.', gh: 'co miesiąc lub jednorazowo', bc: 'jednorazowo, BLIK lub kartą' },
  menu: { open: 'Menu', close: 'Zamknij', label: 'Główna', labelMobile: 'Główna (telefon)' },
  language: { label: 'Wersja językowa', other: 'EN', otherHref: '/', otherLang: 'en' },
  hero: {
    title: 'Raport, który mówi, czy warto go kupić',
    text:
      'Zbieramy dane z meczów ręcznie, minuta po minucie, a wnioski pisze analityk, który ten mecz ' +
      'obejrzał. Dostajesz PDF z oceną zawodnika, profilem taktycznym i konkretną rekomendacją ' +
      'w 48 godzin.',
    ctaMain: 'Zobacz pakiety',
    ctaSecond: 'Jak pracujemy',
    cardIntro: 'Raport zawodnika',
    cardTitle: 'Środkowy obrońca, 21 lat',
    cardMark: 'Rekomendacja: tak',
    cardRatings: [['Gra w powietrzu', 86], ['Wyprowadzenie piłki', 71], ['Ustawienie bez piłki', 64], ['Pojedynki 1v1', 78]],
    cardConclusion:
      'Dominuje w powietrzu i czyta dośrodkowania. Przy wysokim pressingu gubi ustawienie; do ' +
      'zespołu grającego niską linią gotowy od razu, do gry wysoko potrzebuje sezonu.',
  },
  packages: {
    title: 'Pakiety',
    text: 'Każdy pakiet to konkretna liczba obejrzanych meczów i konkretny format dostawy. Bez abonamentu: płacisz za raport, który zamawiasz.',
    marked: 'Najczęściej wybierany',
    order: 'Zamów',
    orderSr: 'pakiet {n}',
  },
  packageList: [
    { name: 'Podgląd', price: '299 zł', text: 'Jeden mecz, jedna strona wniosków. Dobry, gdy chcesz szybko odsiać nazwiska.',
      terms: ['1 obejrzany mecz', 'Ocena w 6 kategoriach', 'PDF, 1 strona', 'Dostawa 48 h'] },
    { name: 'Raport', price: '790 zł', text: 'Pełny profil zawodnika na podstawie trzech meczów z ostatnich dwóch miesięcy.',
      terms: ['3 obejrzane mecze', 'Profil taktyczny i mapa pozycji', 'Porównanie do ligi', 'PDF, 8–10 stron', 'Dostawa 5 dni'], marked: true },
    { name: 'Sztab', price: '1 900 zł', text: 'Analiza przeciwnika przed konkretnym meczem: schematy, stałe fragmenty, słabe punkty.',
      terms: ['5 meczów przeciwnika', 'Schematy wyjścia z pressingu', 'Stałe fragmenty gry', 'Nagranie omówienia (25 min)', 'Dostawa 7 dni'] },
    { name: 'Klub', price: 'od 2 400 zł', text: 'Stała współpraca: lista obserwowanych zawodników i raport miesięczny.',
      terms: ['Do 10 zawodników w obserwacji', 'Raport miesięczny', 'Konsultacje telefoniczne', 'Archiwum poprzednich ocen'] },
  ],
  how: {
    title: 'Jak działamy',
    text: 'Trzy kroki, jeden analityk prowadzący i termin, który podajemy przed przyjęciem zlecenia.',
    steps: [
      { title: 'Zgłoszenie', text: 'Podajesz nazwisko, klub i termin, na kiedy potrzebujesz raportu. Jeśli zawodnik nie gra w najbliższych tygodniach, mówimy o tym od razu.' },
      { title: 'Obserwacja', text: 'Analityk ogląda ustaloną liczbę meczów i notuje zdarzenia minuta po minucie: pojedynki, podania pod presją, ustawienie bez piłki.' },
      { title: 'Raport', text: 'Dostajesz PDF z oceną, profilem taktycznym i jednoznaczną rekomendacją. Bez wykresów, których nie da się przełożyć na decyzję.' },
    ],
  },
  results: {
    title: 'Skuteczność',
    paragraph1: 'Raport jest wart tyle, ile decyzja, którą pozwala podjąć. Dlatego po każdym transferze, przy którym pracowaliśmy, wracamy do zawodnika po sezonie i sprawdzamy, czy ocena się obroniła.',
    paragraph2: 'Publikujemy też przypadki, w których się pomyliliśmy, razem z powodem. Skauting bez pomyłek nie istnieje; istnieje skauting, który się z nich uczy. Liczby obok to dane przykładowe projektu portfolio.',
  },
  figures: [
    { label: 'Raportów', value: '340+', text: 'Wydanych od 2023 roku dla klubów i agentów.' },
    { label: 'Czas dostawy', value: '48 h', text: 'Dla pakietu Podgląd, liczone od potwierdzenia.' },
    { label: 'Trafność', value: '71%', text: 'Rekomendacji potwierdzonych po sezonie od transferu.' },
    { label: 'Klubów', value: '18', text: 'Współpracujących regularnie, II i III liga.' },
  ],
  faq: {
    title: 'Najczęstsze pytania',
    questions: [
      { question: 'Skąd bierzecie dane?', answer: 'Z nagrań meczów, które analityk ogląda w całości. Statystyki publiczne służą do porównania z ligą, ale ocena powstaje z obserwacji, nie z arkusza.' },
      { question: 'Czy raport dostanę w formie edytowalnej?', answer: 'Standardowo PDF. Na życzenie dokładamy arkusz z surowymi zdarzeniami (CSV), jeśli chcesz przeliczyć wskaźniki po swojemu.' },
      { question: 'Co jeśli zawodnik nie zagra w umówionym terminie?', answer: 'Przesuwamy termin i informujemy o tym z wyprzedzeniem. Jeśli przerwa jest dłuższa niż miesiąc, zwracamy wpłatę w całości.' },
      { question: 'Czy pracujecie tylko z klubami?', answer: 'Nie. Pakiety Podgląd i Raport zamawiają najczęściej agenci i sami zawodnicy, którzy chcą wiedzieć, jak wypadają na tle ligi.' },
      { question: 'Jak wygląda płatność?', answer: 'Faktura z siedmiodniowym terminem. Przy pierwszym zleceniu prosimy o połowę kwoty z góry.' },
    ],
  },
  contact: {
    title: 'Zamów raport',
    text: 'Napisz, kogo mamy obejrzeć i na kiedy. Odpowiadamy w jeden dzień roboczy z terminem i wyceną.',
    name: 'Imię i nazwisko',
    email: 'E-mail',
    message: 'Kogo mamy obejrzeć',
    hint: 'Nazwisko, klub, pozycja i termin, na kiedy potrzebujesz raportu.',
    send: 'Wyślij zapytanie',
    errors: {
      name: 'Podaj imię, co najmniej dwa znaki.',
      email: 'Podaj poprawny adres e-mail.',
      message: 'Opisz zlecenie w co najmniej 20 znakach.',
    },
    success: 'Dziękujemy, formularz przeszedł walidację. To wersja demonstracyjna, więc wiadomość nie jest nigdzie wysyłana.',
  },
  footer: {
    text: 'Raporty skautingowe i analizy meczowe. Dane zbierane ręcznie, wnioski pisane przez analityka, nie przez generator.',
    site: 'Serwis',
    contact: 'Kontakt',
    hours: 'Poniedziałek – piątek, 9:00 – 17:00',
    city: 'Rzeszów, Polska',
    rights: 'EzScout. Projekt portfolio, serwis demonstracyjny.',
    author: 'Autor:',
  },
  match: {
    alt: 'Mecz towarzyski widziany z trybuny: obrońcy w biało-czerwonych pasach i napastnicy na żółto przed bramką, bramkarz przy bliższym słupku.',
    caption: 'Zdjęcie: mecz towarzyski w Algierze, 2018. U.S. Navy, domena publiczna.',
    notes: [
      {
        title: 'Krycie',
        text: 'Numer 3 stoi między rywalem a bramką. Notujemy, ile zostawia mu miejsca za każdym razem, gdy piłka idzie do boku.',
        see: 'Numer 3 stoi tuż obok zawodnika z numerem 19, od strony bramki.',
        why: 'Przy tak bliskim kryciu napastnik nie ma czasu się odwrócić. Krok spóźnienia wystarczy, żeby oddał strzał.',
        report: 'Ile miejsca zostawia obrońca i kto wygrywa pojedynek, z zapisaną minutą. Stąd bierze się ocena pojedynków 1v1.',
      },
      {
        title: 'Wejście w pole',
        text: 'Napastnik i obrońca ruszają razem. Notujemy, kto pierwszy widzi piłkę, a kto tylko biegnie za rywalem.',
        see: 'Obrońca w biało-czerwonej koszulce biegnie krok przed napastnikiem w żółtej. Napastnik patrzy w górę.',
        why: 'Kto pierwszy oceni lot piłki, ten pierwszy do niej dojdzie. Drugi może już tylko gonić.',
        report: 'Kto ruszył pierwszy i czy obrońca nie stracił rywala z oczu. To część oceny ustawienia bez piłki.',
      },
      {
        title: 'Bramkarz',
        text: 'Pilnuje bliższego słupka. Notujemy, gdzie stoi przy dośrodkowaniu i kiedy decyduje się wyjść z linii.',
        see: 'Bramkarz biegnie tuż przy słupku, odwrócony plecami do trybuny.',
        why: 'Stojąc przy jednym słupku, odsłania resztę bramki. Liczy się więc, jak szybko wróci na środek.',
        report: 'Gdzie stoi w chwili dośrodkowania i czy wychodzi z linii, czy na niej zostaje.',
      },
      {
        title: 'Powrót pod bramkę',
        see: 'Zawodnik w biało-czerwonej koszulce biegnie z głębi w stronę pola bramkowego. Strzałka pokazuje, dokąd zmierza.',
        why: 'Jeszcze jeden obrońca przed bramką zamyka miejsce na dobitkę.',
        report: 'Kiedy zaczyna bieg, czy zdąży i kogo przejmuje. Zapisujemy to razem z minutą meczu.',
      },
    ],
    panel: {
      hint: 'Wybierz numer albo strzałkę',
      pin: '{n}: {title}, otwórz notatkę',
      arrow: 'Strzałka: {title}, otwórz notatkę',
      see: 'Co widać',
      why: 'Dlaczego to ważne',
      report: 'Co trafia do raportu',
      previous: 'Poprzednia notatka',
      next: 'Następna notatka',
      count: '{n} z {total}',
      close: 'Zamknij notatkę',
    },
  },
  sample: {
    title: 'Co dostajesz',
    text: 'Strona z przykładowego raportu. Zawodnik jest zmyślony, układ jest taki, jaki dostaniesz.',
    conclusion: 'Wniosek',
    map: 'Gdzie wygrywa pojedynki',
    mapAlt: 'Rysunek połowy boiska z miejscem, w którym stoi środkowy obrońca, i pojedynkami wygranymi przed jego bramką.',
    markingAlt: 'Obrońca z numerem 3 stoi między napastnikiem z numerem 19 a bramką.',
  },
  keeperAlt: 'Bramkarz w niebieskim stroju przesuwa się w stronę bliższego słupka.',
};

function hardSpaces<T>(value: T): T {
  if (typeof value === 'string') {
    return value
      .replace(/(?<![\p{L}\p{N}])([aiouwz]) /giu, '$1\u00a0')
      .replace(/(\d) (?=[\p{L}\d])/gu, '$1\u00a0') as T;
  }
  if (Array.isArray(value)) return value.map(hardSpaces) as T;
  if (value && typeof value === 'object') {
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, hardSpaces(v)])) as T;
  }
  return value;
}

export const CONTENT: Record<Language, Content> = { en: EN, pl: hardSpaces(PL) };
