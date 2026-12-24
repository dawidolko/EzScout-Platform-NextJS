/* Links to pages worth reading after this one. */
import { Icon } from '@/components/ui/Icon';
import { textsOf } from '@/content';
import type { Locale } from '@/lib/i18n';
import { nameOf, pathOf, type PageKey } from '@/lib/routes';

export function Related({
  keys,
  locale,
  title = textsOf(locale).common.related,
}: {
  keys: PageKey[];
  locale: Locale;
  title?: string;
}) {
  return (
    <nav className="related" aria-label={title}>
      <h2>{title}</h2>
      <ul>
        {keys.map((key) => (
          <li key={key}>
            <a href={pathOf(key, locale)}>
              <strong>{nameOf(key, locale)}</strong>
              <Icon name="arrow" size={18} />
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
