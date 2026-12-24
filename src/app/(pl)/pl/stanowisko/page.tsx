/* /pl/stanowisko/ */
import { DeskPage } from '@/components/pages/ToolPages';
import { metadataOf } from '@/lib/seo';

export const metadata = metadataOf('desk', 'pl');

export default function Page() {
  return <DeskPage locale="pl" />;
}
