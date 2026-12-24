/* Renders longer texts: headings, lists, tables and drawings made from the examples. */
import { Fragment } from 'react';
import type { Block, Figure, Source } from '@/content/blocks';
import { textsOf } from '@/content';
import { Heat, Marks, Pitch } from '@/components/pitch/Pitch';
import { exampleReport } from '@/lib/examples';
import type { MatchEvent, Spot } from '@/lib/events';
import type { Locale } from '@/lib/i18n';
import { ROUTES, pathOf, type PageKey } from '@/lib/routes';
import { isProgressive } from '@/lib/stats';

/** Turns [words](page-key) into links. */
export function Text({ text, locale }: { text: string; locale: Locale }) {
  return text.split(/(\[[^\]]+\]\([a-z0-9-]+\))/).map((part, index) => {
    const link = part.match(/^\[([^\]]+)\]\(([a-z0-9-]+)\)$/);
    if (!link) return <Fragment key={index}>{part}</Fragment>;
    if (!(link[2] in ROUTES)) throw new Error(`No page called ${link[2]}`);
    return (
      <a key={index} href={pathOf(link[2] as PageKey, locale)}>
        {link[1]}
      </a>
    );
  });
}

/** Four passes for the page about definitions: which of them move the ball on? */
const PASSES: [Spot, Spot][] = [
  [
    [40, 16],
    [58, 22],
  ],
  [
    [52, 34],
    [57, 46],
  ],
  [
    [84, 58],
    [92, 44],
  ],
  [
    [70, 26],
    [58, 14],
  ],
];

export function Drawing({ figure }: { figure: Figure }) {
  if (figure.kind === 'progress')
    return (
      <Pitch>
        <Marks
          events={PASSES.map(([spot, to], index) => {
            const event: MatchEvent = { id: index + 1, type: 'pass', at: 0, spot, to, ok: true };
            /* The ones that count get a ring. */
            return isProgressive(event) ? { ...event, goal: true } : event;
          })}
        />
      </Pitch>
    );
  const { events } = exampleReport(figure.of);
  if (figure.kind === 'events')
    return (
      <Pitch>
        <Marks events={events.filter((event) => !figure.only || event.type === figure.only)} />
      </Pitch>
    );
  const part = (from: number, to: number) => (
    <Pitch pale>
      <Heat events={events.filter(({ at }) => at >= from * 60 && at <= to * 60)} />
    </Pitch>
  );
  if (figure.kind === 'heat') return part(figure.from ?? 0, figure.to ?? 130);
  return (
    <div className="figure__two">
      {part(0, figure.at[0])}
      {part(figure.at[1], 130)}
    </div>
  );
}

export function Article({ blocks, locale }: { blocks: Block[]; locale: Locale }) {
  return blocks.map((block, index) => {
    if ('h' in block) return <h2 key={index}>{block.h}</h2>;
    if ('p' in block)
      return (
        <p key={index}>
          <Text text={block.p} locale={locale} />
        </p>
      );
    if ('list' in block || 'steps' in block) {
      const items = 'list' in block ? block.list : block.steps;
      const List = 'list' in block ? 'ul' : 'ol';
      return (
        <List key={index}>
          {items.map((item) => (
            <li key={item}>
              <Text text={item} locale={locale} />
            </li>
          ))}
        </List>
      );
    }
    if ('table' in block) {
      const { head, rows, caption } = block.table;
      return (
        <div
          key={index}
          className="scroll"
          tabIndex={0}
          role="region"
          aria-label={`${caption}. ${textsOf(locale).common.scroll}`}
        >
          <table>
            <caption>{caption}</caption>
            <thead>
              <tr>
                {head.map((cell) => (
                  <th scope="col" key={cell}>
                    {cell}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row[0]}>
                  {row.map((cell, at) =>
                    at ? (
                      <td key={at}>{cell}</td>
                    ) : (
                      <th scope="row" key={at}>
                        {cell}
                      </th>
                    ),
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    }
    return (
      <figure key={index} className="figure">
        <Drawing figure={block.figure} />
        <figcaption>{block.caption}</figcaption>
      </figure>
    );
  });
}

export function Faq({ items, title }: { items: [string, string][]; title: string }) {
  return (
    <section className="faq">
      <h2>{title}</h2>
      {items.map(([question, answer]) => (
        <details key={question} className="fold">
          <summary>{question}</summary>
          <p>{answer}</p>
        </details>
      ))}
    </section>
  );
}

export function Sources({ items, title }: { items?: Source[]; title: string }) {
  if (!items?.length) return null;
  return (
    <section className="sources">
      <h2>{title}</h2>
      <ul>
        {items.map((item) => (
          <li key={item.text}>{item.href ? <a href={item.href}>{item.text}</a> : item.text}</li>
        ))}
      </ul>
    </section>
  );
}
