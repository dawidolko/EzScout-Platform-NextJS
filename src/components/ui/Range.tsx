/*
 * Two ends of a stretch on one line: two real sliders on top of each other, so keys, touch
 * and screen readers work as with any slider.
 */
'use client';

export function Range({
  from,
  to,
  max,
  gap = 1,
  labels,
  text,
  onChange,
  children,
}: {
  from: number;
  to: number;
  max: number;
  /** The least distance between the ends. */
  gap?: number;
  labels: [string, string];
  text: (value: number) => string;
  onChange: (from: number, to: number) => void;
  children?: React.ReactNode;
}) {
  return (
    <div
      className="range"
      style={{ '--from': from / max, '--to': to / max } as React.CSSProperties}
    >
      <div className="range__line">{children}</div>
      <span className="range__rest range__rest--before" />
      <span className="range__rest range__rest--after" />
      <input
        type="range"
        min={0}
        max={max}
        value={from}
        aria-label={labels[0]}
        aria-valuetext={text(from)}
        onChange={(event) => onChange(Math.min(Number(event.target.value), to - gap), to)}
      />
      <input
        type="range"
        min={0}
        max={max}
        value={to}
        aria-label={labels[1]}
        aria-valuetext={text(to)}
        onChange={(event) => onChange(from, Math.max(Number(event.target.value), from + gap))}
      />
    </div>
  );
}
