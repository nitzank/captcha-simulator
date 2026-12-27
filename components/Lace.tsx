'use client';

import { memo, useId, useMemo, useSyncExternalStore } from 'react';
import { INKS, lace, type Ink, type Layer } from '@/lib/lace';

const PHONE = '(max-width: 719px)';

/** null until the browser has told us, so the server never draws the wrong pattern. */
export function usePhone(): boolean | null {
  return useSyncExternalStore(
    (onChange) => {
      const query = matchMedia(PHONE);
      query.addEventListener('change', onChange);
      return () => query.removeEventListener('change', onChange);
    },
    () => matchMedia(PHONE).matches,
    () => null,
  );
}

type Props = { layers: Layer[]; size: number; className?: string };

export function Lace({ layers, size, className }: Props) {
  const id = useId();
  const half = size / 2;
  return (
    <svg
      aria-hidden="true"
      className={className}
      viewBox={`${-half} ${-half} ${size} ${size}`}
      fill="none"
    >
      <defs>
        {(Object.keys(INKS) as Ink[]).map((ink) => {
          const x = ink === 'a' ? -half : half;
          return (
            <linearGradient
              key={ink}
              id={id + ink}
              gradientUnits="userSpaceOnUse"
              x1={x}
              y1={-half}
              x2={-x}
              y2={half}
            >
              <stop offset="0.15" stopColor={INKS[ink].from} />
              <stop offset="0.85" stopColor={INKS[ink].to} />
            </linearGradient>
          );
        })}
      </defs>
      {layers.map((layer, i) => (
        <Weave key={i} spec={JSON.stringify(layer.ring)} paint={`url(#${id}${layer.ink})`} stroke={layer.stroke} opacity={layer.opacity} />
      ))}
    </svg>
  );
}

// Takes the ring as a string so a layer already on screen is never worked out twice.
const Weave = memo(function Weave(props: { spec: string; paint: string; stroke: number; opacity: number }) {
  const d = useMemo(() => lace(JSON.parse(props.spec)), [props.spec]);
  return <path className="weave" d={d} stroke={props.paint} strokeWidth={props.stroke} opacity={props.opacity} />;
});
