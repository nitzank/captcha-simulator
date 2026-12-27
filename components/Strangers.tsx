'use client';

import { useState } from 'react';
import { makeCertificate } from '@/lib/certificate';
import type { Answer } from '@/lib/rounds';
import { Lace, usePhone } from './Lace';

const answer = (picks: number[], ms: number, doubts = 0): Answer => ({ picks, ms, doubts });

// Made-up visitors, run through the same code as real ones.
const FIRST: Answer[][] = [
  [answer([1, 3, 7], 9120), answer([1, 2, 4, 6, 9], 14370), answer([1, 8], 22410), answer([4], 18030), answer([2, 5], 16240)],
  [answer([1, 3, 5, 7], 12480), answer([1, 3, 5, 7, 9], 8260), answer([2, 4, 7], 94310), answer([2, 7], 30750), answer([3], 41090)],
  [answer([1, 7], 7350), answer([3, 5, 8], 19640), answer([9], 27880), answer([1, 5, 6], 23510), answer([1, 6], 52170)],
];

// Each certificate shows a different one of its findings.
const FINDING = [0, 1, 3];

export function Strangers() {
  const ready = usePhone() !== null;
  const [visitors, setVisitors] = useState(FIRST);

  return (
    <div className="strangers">
      <ul>
        {visitors.map((answers, i) => {
          const { layers, findings } = makeCertificate(answers);
          return (
            <li key={i}>
              <div className="stranger-lace">
                {ready && <Lace key={answers[0].ms} size={500} layers={layers} />}
              </div>
              <span>{findings[FINDING[i]]}</span>
            </li>
          );
        })}
      </ul>
      <button type="button" className="again" onClick={() => setVisitors(FIRST.map(stranger))}>
        Draw three more people
      </button>
    </div>
  );
}

function stranger(): Answer[] {
  return FIRST[0].map(() =>
    answer(
      [1, 2, 3, 4, 5, 6, 7, 8, 9].filter(() => Math.random() < 0.35),
      4000 + Math.random() * 60_000,
      Math.floor(Math.random() * 3),
    ),
  );
}
