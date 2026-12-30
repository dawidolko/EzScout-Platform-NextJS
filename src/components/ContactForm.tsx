/* The order form.
   handleSubmit: Validation runs in the browser because the site is static and has nowhere to send data.
   Messages are text tied to the field with aria-describedby, since a red line alone tells nothing to someone
   who cannot see it.
   The confirmation is announced to screen readers. */
'use client';

import { useState } from 'react';
import type { Content } from './content';

type Errors = Partial<Record<'name' | 'email' | 'message', string>>;

export function ContactForm({ t }: { t: Content }) {
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const next: Errors = {};

    const name = String(data.get('name') ?? '').trim();
    const email = String(data.get('email') ?? '').trim();
    const message = String(data.get('message') ?? '').trim();

    if (name.length < 2) next.name = t.contact.errors.name;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) next.email = t.contact.errors.email;
    if (message.length < 20) next.message = t.contact.errors.message;

    setErrors(next);
    setSent(Object.keys(next).length === 0);
  }

  return (
    <form noValidate onSubmit={handleSubmit} className="order-form">
      <div className="field">
        <label htmlFor="name">
          {t.contact.name} <span className="field-mark">*</span>
        </label>
        <input
          id="name"
          name="name"
          type="text"
          autoComplete="name"
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? 'name-error' : undefined}
        />
        {errors.name && (
          <p id="name-error" className="field-error">
            {errors.name}
          </p>
        )}
      </div>

      <div className="field">
        <label htmlFor="email">
          {t.contact.email} <span className="field-mark">*</span>
        </label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? 'email-error' : undefined}
        />
        {errors.email && (
          <p id="email-error" className="field-error">
            {errors.email}
          </p>
        )}
      </div>

      <div className="field field--wide">
        <label htmlFor="message">
          {t.contact.message} <span className="field-mark">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? 'message-error' : 'message-hint'}
        />
        {errors.message ? (
          <p id="message-error" className="field-error">
            {errors.message}
          </p>
        ) : (
          <p id="message-hint" className="field-hint">
            {t.contact.hint}
          </p>
        )}
      </div>

      <div className="form-foot">
        <button type="submit" className="btn">
          {t.contact.send}
        </button>

        <p aria-live="polite" className="form-status">
          {sent && <span>{t.contact.success}</span>}
        </p>
      </div>
    </form>
  );
}
