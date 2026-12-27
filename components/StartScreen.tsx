'use client';

import Link from 'next/link';
import { useState } from 'react';
import { startLayers } from '@/lib/lace';
import { Check } from './Check';
import { Lace } from './Lace';

export function StartScreen({ phone, onStart }: { phone: boolean | null; onStart: () => void }) {
  const [ticked, setTicked] = useState(false);

  const tick = () => {
    if (ticked) return;
    setTicked(true);
    // Long enough to see the tick land.
    setTimeout(onStart, 450);
  };

  return (
    <main className="start">
      {phone !== null && (
        <Lace className="start-lace" size={phone ? 760 : 1080} layers={startLayers(phone)} />
      )}
      <div className="start-form">
        <button type="button" role="checkbox" aria-checked={ticked} className="start-tick" onClick={tick}>
          <span className="start-box">
            <Check />
          </span>
          I’m not a robot
        </button>
        <p>
          Five questions,
          <br />
          about two minutes.
        </p>
      </div>
      <h1>CAPTCHA Frontier</h1>
      <Link href="/about" className="start-about">About</Link>
    </main>
  );
}
