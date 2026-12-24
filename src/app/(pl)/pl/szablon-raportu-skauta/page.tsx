/* /pl/szablon-raportu-skauta/ */
import { TemplatePage } from '@/components/pages/ToolPages';
import { metadataOf } from '@/lib/seo';

export const metadata = metadataOf('template', 'pl');

export default function Page() {
  return <TemplatePage locale="pl" />;
}
