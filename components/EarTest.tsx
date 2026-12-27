'use client';

import Image from 'next/image';
import { useState } from 'react';
import { ROUNDS } from '@/lib/rounds';

const EARS = ROUNDS[1].tiles([]);
const SHOWN = [EARS[7], EARS[0], EARS[6], EARS[5]];

export function EarTest() {
  const [checked, setChecked] = useState<string[]>([]);
  const left = SHOWN.length - checked.length;

  return (
    <div className="ears">
      <div className="ears-grid" role="group" aria-label="Batman or dog?">
        {SHOWN.map(({ src, alt, truth }) => {
          const known = checked.includes(src);
          return (
            <button
              key={src}
              type="button"
              className="tile"
              aria-label={known ? `${alt}. ${truth}` : alt}
              aria-disabled={known || undefined}
              onClick={() => !known && setChecked([...checked, src])}
            >
              <Image src={src} alt="" width={528} height={528} unoptimized loading="eager" draggable={false} />
              {known && <span className="tile-truth">{truth}</span>}
            </button>
          );
        })}
      </div>
      <p className="note" role="status">
        {left === SHOWN.length && 'Batman or dog? Tap to find out.'}
        {left > 0 && left < SHOWN.length && `${left} to go.`}
        {left === 0 && 'Same ears. Different jobs.'}
      </p>
    </div>
  );
}
