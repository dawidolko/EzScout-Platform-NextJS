/*
 * Inline drawings. They cost no request, inherit the page colours and stay
 * sharp at any width.
 * MatchMarks: Marks over the match photograph, in the coordinates of its 1300 x 560 crop.
 */

export function PositionMap({ label }: { label: string }) {
  return (
    <svg className="pitch" viewBox="0 0 320 214" role="img" aria-label={label} focusable="false">
      <rect width="320" height="214" className="pitch-grass" />
      <path d="M0 0h64v214H0zM128 0h64v214h-64zM256 0h64v214h-64z" className="pitch-mow" />
      <path d="M12 12h296v190H12zM88 202v-74h144v74M128 202v-30h64v30M130 128a34 34 0 0 0 60 0" className="pitch-line" />
      <ellipse cx="147" cy="96" rx="62" ry="29" className="pitch-zone" />
      {[[127, 93], [157, 77], [179, 99], [109, 109], [139, 84], [168, 114]].map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r="3.6" className="pitch-duel" />
      ))}
      <circle cx="147" cy="112" r="8" className="pitch-player" />
    </svg>
  );
}

export function MatchMarks() {
  return (
    <svg className="match-marks" viewBox="0 0 1300 560" aria-hidden="true" focusable="false">
      <path d="M446 424C520 392 566 356 628 318" className="match-run" />
      <path d="M612 318l18-2-7 17" className="match-run match-run--head" />
      {[[697, 176], [592, 70], [866, 98]].map(([x, y], index) => (
        <g key={x} className="match-pin" data-pin={index + 1}>
          <circle cx={x} cy={y} r="19" />
          <text x={x} y={y + 7}>{index + 1}</text>
        </g>
      ))}
    </svg>
  );
}
