/* Opens the print dialog of the browser. */
'use client';

import { Icon } from '@/components/ui/Icon';

export const PrintButton = ({ label }: { label: string }) => (
  <button type="button" className="button button--main button--big" onClick={() => window.print()}>
    <Icon name="print" size={18} />
    {label}
  </button>
);
