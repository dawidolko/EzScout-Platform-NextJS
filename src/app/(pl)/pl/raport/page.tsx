/* /pl/raport/ */
import { ReportPage } from '@/components/pages/ToolPages';
import { metadataOf } from '@/lib/seo';

export const metadata = metadataOf('report', 'pl');

export default function Page() {
  return <ReportPage locale="pl" />;
}
