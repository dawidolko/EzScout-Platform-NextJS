/* Small real pictures of the tools, drawn from the example reports. */
import { Heat, Marks, Pitch } from '@/components/pitch/Pitch';
import { exampleReport } from '@/lib/examples';
import type { PageKey } from '@/lib/routes';

const seven = exampleReport('winger-7').events;
const eleven = exampleReport('winger-11').events;

export function Thumb({ page }: { page: PageKey }) {
  return (
    <span className="thumb">
      {page === 'desk' && (
        <Pitch>
          <Marks events={seven.slice(0, 34)} />
        </Pitch>
      )}
      {page === 'report' && (
        <Pitch pale>
          <Heat events={seven} />
        </Pitch>
      )}
      {page === 'compare' && (
        <Pitch pale>
          <Heat events={[...eleven, ...seven]} />
        </Pitch>
      )}
      {page === 'template' && <Pitch pale />}
    </span>
  );
}
