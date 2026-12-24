/* The shape of longer texts. Links inside a text are written [words](page-key). */
import type { ExampleId } from '@/lib/events';

export type Figure =
  | { kind: 'heat'; of: ExampleId; from?: number; to?: number }
  | { kind: 'events'; of: ExampleId; only?: 'pass' | 'shot' | 'duel' | 'touch' }
  | { kind: 'two'; of: ExampleId; at: [number, number] }
  | { kind: 'progress' };

export type Block =
  | { h: string }
  | { p: string }
  | { list: string[] }
  | { steps: string[] }
  | { table: { head: string[]; rows: string[][]; caption: string } }
  | { figure: Figure; caption: string };

export type Source = { text: string; href?: string };
export type Article = {
  h1: string;
  lead: string;
  body: Block[];
  faq: [string, string][];
  sources?: Source[];
};
