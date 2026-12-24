/* /pl/porownanie/ */
import { ComparePage } from '@/components/pages/ToolPages';
import { metadataOf } from '@/lib/seo';

export const metadata = metadataOf('compare', 'pl');

export default function Page() {
  return <ComparePage locale="pl" />;
}
