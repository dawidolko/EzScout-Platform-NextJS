/* The works the guides lean on, each opened and read before it was quoted. */
import type { Source } from './blocks';

export const SOURCES = {
  wyscout: {
    text: 'Wyscout Data Glossary, "Progressive pass" (Hudl)',
    href: 'https://dataglossary.wyscout.com/progressive_pass/',
  },
  duel: {
    text: 'Wyscout Data Glossary, "Duel" (Hudl)',
    href: 'https://dataglossary.wyscout.com/duel/',
  },
  opta: {
    text: 'Opta Analyst, "Opta football stats definitions" (Stats Perform)',
    href: 'https://theanalyst.com/articles/opta-football-stats-definitions',
  },
  field: {
    text: 'IFAB, Laws of the Game, Law 1: The Field of Play',
    href: 'https://www.theifab.com/laws/latest/the-field-of-play/',
  },
} satisfies Record<string, Source>;
