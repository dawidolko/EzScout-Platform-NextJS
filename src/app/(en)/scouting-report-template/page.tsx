/* /scouting-report-template/ */
import { TemplatePage } from '@/components/pages/ToolPages';
import { metadataOf } from '@/lib/seo';

export const metadata = metadataOf('template', 'en');

export default function Page() {
  return <TemplatePage locale="en" />;
}
