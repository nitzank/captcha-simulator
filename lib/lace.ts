/** One woven ring, drawn as `count` interleaved waves around a circle. */
export type Ring = {
  radius: number;
  width: number;
  /** Waves around the ring. Must be whole, or the ring won't close. */
  lobes: number;
  count: number;
  /** How often the weave swells on its way round. Must be whole. */
  rhythm: number;
  depth: number;
  turn: number;
};

export function lace({ radius, width, lobes, count, rhythm, depth, turn }: Ring): string {
  const steps = Math.max(420, lobes * 28);
  let d = '';
  for (let k = 0; k < count; k++) {
    const phase = (k / count) * Math.PI * 2;
    for (let i = 0; i <= steps; i++) {
      const t = (i / steps) * Math.PI * 2;
      const r =
        radius +
        width * Math.sin(lobes * t + phase) * (1 - depth + depth * Math.cos(rhythm * t + turn));
      d += (i ? 'L' : 'M') + (r * Math.cos(t)).toFixed(1) + ' ' + (r * Math.sin(t)).toFixed(1);
    }
    d += 'Z';
  }
  return d;
}

/** Two inks, used alternately so neighbouring layers stay readable. */
export type Ink = 'a' | 'b';
export const INKS: Record<Ink, { from: string; to: string }> = {
  a: { from: '#5F9A84', to: '#6A62B4' },
  b: { from: '#2A2560', to: '#4E8F9A' },
};

export type Layer = { ring: Ring; ink: Ink; stroke: number; opacity: number };

export const startLayers = (phone: boolean): Layer[] => [
  {
    ring: phone
      ? { radius: 262, width: 96, lobes: 9, count: 22, rhythm: 3, depth: 0.28, turn: 0.6 }
      : { radius: 425, width: 104, lobes: 14, count: 30, rhythm: 3, depth: 0.28, turn: 0.6 },
    ink: 'a',
    stroke: phone ? 0.7 : 0.8,
    opacity: 0.85,
  },
];

// One layer per question, each with its own rhythm.
const ROUND_LAYERS: { ink: Ink; width: number; rest: Omit<Ring, 'radius' | 'width'> }[] = [
  { ink: 'a', width: 96, rest: { lobes: 20, count: 30, rhythm: 3, depth: 0.28, turn: 0.6 } },
  { ink: 'b', width: 124, rest: { lobes: 13, count: 18, rhythm: 5, depth: 0.35, turn: 1.4 } },
  { ink: 'a', width: 70, rest: { lobes: 31, count: 16, rhythm: 2, depth: 0.4, turn: 2.2 } },
  { ink: 'b', width: 112, rest: { lobes: 9, count: 14, rhythm: 7, depth: 0.45, turn: 3.1 } },
  { ink: 'a', width: 132, rest: { lobes: 24, count: 18, rhythm: 4, depth: 0.5, turn: 4.4 } },
];

export const roundLayers = (round: number, phone: boolean): Layer[] =>
  ROUND_LAYERS.slice(0, round).map(({ ink, width, rest }, i) => ({
    ink,
    stroke: phone ? 0.7 : 0.8,
    opacity: i === 0 ? 0.85 : 0.5,
    ring: phone
      ? {
          ...rest,
          radius: 330,
          width: Math.round(width * 0.84),
          lobes: Math.max(7, Math.round(rest.lobes * 0.8)),
          count: Math.round(rest.count * 0.75),
        }
      : { ...rest, radius: 585, width },
  }));
