/* /desk/ */
import { DeskPage } from '@/components/pages/ToolPages';
import { metadataOf } from '@/lib/seo';

export const metadata = metadataOf('desk', 'en');

export default function Page() {
  return <DeskPage locale="en" />;
}
