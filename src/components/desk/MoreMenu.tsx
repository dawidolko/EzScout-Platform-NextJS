/* The rarer actions behind one button: files, clearing, deleting, bringing examples back. */
'use client';

import { useEffect, useRef, useState } from 'react';
import { Icon, type IconName } from '@/components/ui/Icon';

export type Action = { name: string; icon: IconName; off?: boolean; run: () => void };

export function MoreMenu({ label, actions }: { label: string; actions: Action[] }) {
  const root = useRef<HTMLDivElement>(null);
  const opener = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const outside = (event: PointerEvent) => {
      if (!root.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener('pointerdown', outside);
    return () => document.removeEventListener('pointerdown', outside);
  }, [open]);

  return (
    <div
      ref={root}
      className="menu-button"
      onKeyDown={(event) => {
        if (event.key !== 'Escape' || !open) return;
        setOpen(false);
        opener.current?.focus();
      }}
      onBlur={(event) => {
        if (event.relatedTarget && !root.current?.contains(event.relatedTarget as Node))
          setOpen(false);
      }}
    >
      <button
        ref={opener}
        type="button"
        className="button button--line"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        {label}
        <Icon name="chevron" size={16} />
      </button>
      {open && (
        <ul className="popup menu-button__list">
          {actions.map(({ name, icon, off, run }) => (
            <li key={name}>
              <button
                type="button"
                disabled={off}
                onClick={() => {
                  opener.current?.focus();
                  setOpen(false);
                  run();
                }}
              >
                <Icon name={icon} size={18} />
                {name}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
