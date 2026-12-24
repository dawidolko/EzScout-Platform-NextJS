/*
 * The pitch that takes events. A mouse can drag a pass or click its two ends; a finger taps,
 * so the page still scrolls over the pitch; with the keyboard a cross walks over the grass.
 */
'use client';

import { useId, useMemo, useRef, useState } from 'react';
import { fromDrawing, lying, standing } from '@/components/pitch/marks';
import { Heat, Marks, Pitch } from '@/components/pitch/Pitch';
import { zoneText, type Dictionary } from '@/content';
import {
  TYPES,
  distanceTo,
  toSpot,
  type EventType,
  type MatchEvent,
  type Spot,
} from '@/lib/events';

/** A shorter stroke than this, in metres, is a click with a shaky hand. */
const STROKE = 2;

export function Field({
  t,
  tall,
  events,
  heat,
  type,
  start,
  chosen,
  onSpot,
  onCancel,
  onType,
  onFlip,
}: {
  t: Dictionary;
  tall: boolean;
  events: MatchEvent[];
  heat: boolean;
  type: EventType;
  /** Where a pass that is not finished yet began. */
  start: Spot | null;
  chosen: number | null;
  onSpot: (spot: Spot) => void;
  onCancel: () => void;
  onType: (type: EventType) => void;
  onFlip: () => void;
}) {
  const id = useId();
  const root = useRef<HTMLDivElement>(null);
  const pointer = useRef('mouse');
  const press = useRef<{ spot: Spot; began: boolean } | null>(null);
  const [cross, setCross] = useState<Spot>([53, 34]);
  const [byKeys, setByKeys] = useState(false);
  const [hover, setHover] = useState<Spot | null>(null);
  const [heard, setHeard] = useState('');
  const place = tall ? standing : lying;

  const spotAt = (event: React.MouseEvent): Spot => {
    const drawing = root.current!.querySelector<SVGSVGElement>('.pitch')!;
    const matrix = drawing.getScreenCTM()!.inverse();
    const { x, y } = new DOMPoint(event.clientX, event.clientY).matrixTransform(matrix);
    return toSpot(...fromDrawing([x, y], tall));
  };

  const marks = useMemo(
    () =>
      heat ? (
        <Heat events={events} tall={tall} />
      ) : (
        <Marks events={events} tall={tall} chosen={chosen} />
      ),
    [heat, events, tall, chosen],
  );

  function onKeyDown(event: React.KeyboardEvent) {
    if (event.metaKey || event.ctrlKey || event.altKey) return;
    const steps: Record<string, Spot> = {
      ArrowLeft: [-1, 0],
      ArrowRight: [1, 0],
      ArrowUp: [0, -1],
      ArrowDown: [0, 1],
    };
    const step = steps[event.key];
    const kind = TYPES[Number(event.key) - 1];
    if (step) {
      const far = event.shiftKey ? 5 : 1;
      const [x, y] = place(cross);
      const next = toSpot(...fromDrawing([x + step[0] * far, y + step[1] * far], tall));
      setCross(next);
      setByKeys(true);
      setHeard(t.desk.spot(next[0], next[1], zoneText(next, t)));
    } else if (event.key === 'Enter' || event.key === ' ') {
      setByKeys(true);
      onSpot(cross);
    } else if (event.key === 'Escape' && start) onCancel();
    else if (kind) onType(kind);
    else if (event.key.toLowerCase() === 'x') onFlip();
    else return;
    event.preventDefault();
  }

  const end = byKeys ? cross : hover;
  const [crossX, crossY] = place(cross);

  return (
    <div className="field-of-play" data-tall={tall || undefined}>
      <div
        ref={root}
        className="field-of-play__ground"
        role="application"
        tabIndex={0}
        aria-label={tall ? t.desk.pitchTall : t.desk.pitch}
        aria-describedby={`${id}-help`}
        onKeyDown={onKeyDown}
        onBlur={() => setByKeys(false)}
        onPointerDown={(event) => {
          pointer.current = event.pointerType;
          if (event.pointerType === 'touch' || event.button !== 0) return;
          event.currentTarget.setPointerCapture(event.pointerId);
          setByKeys(false);
          const spot = spotAt(event);
          press.current = { spot, began: type === 'pass' && !start };
          if (press.current.began) onSpot(spot);
        }}
        onPointerMove={(event) => {
          if (event.pointerType !== 'touch' && start) setHover(spotAt(event));
        }}
        onPointerUp={(event) => {
          const from = press.current;
          press.current = null;
          if (!from) return;
          const spot = spotAt(event);
          if (!from.began || distanceTo(from.spot, spot) > STROKE) onSpot(spot);
          setHover(null);
        }}
        onPointerCancel={() => {
          press.current = null;
        }}
        onClick={(event) => {
          if (pointer.current !== 'touch') return;
          setByKeys(false);
          onSpot(spotAt(event));
        }}
      >
        <Pitch tall={tall} pale={heat}>
          {marks}
        </Pitch>
        <svg
          className="field-of-play__over"
          viewBox={tall ? '-3 -3 74 111' : '-3 -3 111 74'}
          aria-hidden="true"
        >
          {start && (
            <g className="draft">
              {end && <path d={`M${place(start).join(' ')}L${place(end).join(' ')}`} />}
              <circle cx={place(start)[0]} cy={place(start)[1]} r="1.6" />
            </g>
          )}
          {byKeys && (
            <g className="cross">
              <path d={`M${crossX - 4} ${crossY}h8M${crossX} ${crossY - 4}v8`} />
              <circle cx={crossX} cy={crossY} r="1.7" />
            </g>
          )}
        </svg>
      </div>
      <p id={`${id}-help`} className="sr">
        {t.desk.helpMouse}
      </p>
      <p className="sr" aria-live="polite">
        {heard}
      </p>
    </div>
  );
}
