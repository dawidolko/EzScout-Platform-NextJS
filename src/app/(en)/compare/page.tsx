/* /compare/ */
import { ComparePage } from '@/components/pages/ToolPages';
import { metadataOf } from '@/lib/seo';

export const metadata = metadataOf('compare', 'en');

export default function Page() {
  return <ComparePage locale="en" />;
}
