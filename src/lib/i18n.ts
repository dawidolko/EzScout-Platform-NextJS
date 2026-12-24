/*
 * Languages. English lives at the root and Polish under /pl/. Month names are kept here and
 * not taken from Intl, because Node and browsers do not always write them alike, and one
 * different comma would make React throw the built page away.
 */
export type Locale = 'en' | 'pl';
export const LOCALES: Locale[] = ['en', 'pl'];
export type Localized<T = string> = Record<Locale, T>;

const MONTHS: Localized<string[]> = {
  en: 'January February March April May June July August September October November December'.split(
    ' ',
  ),
  pl: 'stycznia lutego marca kwietnia maja czerwca lipca sierpnia września października listopada grudnia'.split(
    ' ',
  ),
};

const MONTH_HEADS: Localized<string[]> = {
  en: MONTHS.en,
  pl: 'styczeń luty marzec kwiecień maj czerwiec lipiec sierpień wrzesień październik listopad grudzień'.split(
    ' ',
  ),
};
export const WEEKDAYS: Localized<string[]> = {
  en: 'Monday Tuesday Wednesday Thursday Friday Saturday Sunday'.split(' '),
  pl: 'poniedziałek wtorek środa czwartek piątek sobota niedziela'.split(' '),
};

export const isDay = (value: unknown): value is string =>
  typeof value === 'string' &&
  /^\d{4}-\d{2}-\d{2}$/.test(value) &&
  !Number.isNaN(Date.parse(value)) &&
  new Date(Date.parse(value)).toISOString().slice(0, 10) === value;

/** 18 April 2027, from 2027-04-18. */
export function longDate(day: string, locale: Locale) {
  const [year, month, date] = day.split('-').map(Number);
  return `${date} ${MONTHS[locale][month - 1]} ${year}`;
}

/** April 2027, from 2027-04. */
export function monthName(month: string, locale: Locale) {
  const [year, index] = month.split('-').map(Number);
  return `${MONTH_HEADS[locale][index - 1]} ${year}`;
}

/** One decimal at most, with a comma in Polish. */
export function number(value: number, locale: Locale, digits = 1) {
  const text = String(Number(value.toFixed(digits)));
  return locale === 'pl' ? text.replace('.', ',') : text;
}

/** Polish needs three forms: 1 podanie, 2 podania, 5 podań. */
export function plural(count: number, locale: Locale, forms: string[]) {
  const whole = Math.abs(count);
  if (locale === 'en') return whole === 1 ? forms[0] : forms[1];
  if (whole === 1) return forms[0];
  const last = whole % 10;
  return last >= 2 && last <= 4 && !(whole % 100 >= 12 && whole % 100 <= 14) ? forms[1] : forms[2];
}
