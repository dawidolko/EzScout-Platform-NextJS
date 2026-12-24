/* The mark: the centre circle with the halfway line, and one event marked off centre. */
export function Logo() {
  return (
    <span className="logo">
      <svg viewBox="0 0 32 32" width="32" height="32" aria-hidden="true" focusable="false">
        <path d="M16 1v30" stroke="currentColor" strokeWidth="2.6" />
        <circle cx="16" cy="16" r="10.5" fill="none" stroke="currentColor" strokeWidth="2.6" />
        <circle cx="23.4" cy="8.6" r="5.6" fill="#9bd3f0" stroke="var(--head)" strokeWidth="2.2" />
      </svg>
      <span>EzScout</span>
    </span>
  );
}
