'use client';

import Image from 'next/image';
import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { ROUNDS, type Answer, type Round } from '@/lib/rounds';
import { Check } from './Check';

// Each round lets the pictures slip a little further from the grid.
const DRIFT = [0, 1, 1.35, 1.7, 2.1];
const SLIP = [
  [-5, -3, -1.1], [2, -6, 0.7], [6, -2, 1.3],
  [-7, 2, 0.9], [1, 3, -0.8], [5, -3, -1.2],
  [-3, 6, -0.9], [3, 4, 1.2], [7, 5, -0.6],
];

type Props = {
  number: number;
  round: Round;
  before: Answer[];
  onDone: (answer: Answer) => void;
};

export function RoundScreen({ number, round, before, onDone }: Props) {
  const [picks, setPicks] = useState<number[]>([]);
  const [doubts, setDoubts] = useState(0);
  const [answer, setAnswer] = useState<Answer | null>(null);
  const seenAt = useRef(0);
  const answeredAt = useRef(0);
  const heading = useRef<HTMLHeadingElement>(null);
  const next = useRef<HTMLButtonElement>(null);

  const tiles = round.tiles(before);
  const last = number === ROUNDS.length;
  const drift = DRIFT[number - 1];

  useEffect(() => {
    seenAt.current = performance.now();
    heading.current?.focus({ preventScroll: true });
  }, []);

  useEffect(() => {
    if (answer) next.current?.focus();
  }, [answer]);

  const toggle = (n: number) => {
    if (answer) return;
    if (picks.includes(n)) {
      setPicks(picks.filter((p) => p !== n));
      setDoubts(doubts + 1);
    } else {
      setPicks([...picks, n]);
    }
  };

  const submit = () => {
    answeredAt.current = performance.now();
    setAnswer({ picks, doubts, ms: answeredAt.current - seenAt.current });
  };

  const goOn = () => {
    // The two buttons share a spot, so a double click would skip the reply.
    if (answer && performance.now() - answeredAt.current > 400) onDone(answer);
  };

  return (
    <div className="round">
      <header>
        <p className="round-count">Question {number} of {ROUNDS.length}</p>
        <h1 ref={heading} tabIndex={-1}>{round.question}</h1>
      </header>

      <div className="grid" role="group" aria-label={round.question}>
        {tiles.map((tile, i) => {
          const picked = picks.includes(i + 1);
          const caught =
            answer && ((tile.key === 'right' && !picked) || (tile.key === 'wrong' && picked));
          const stamped = caught || (answer && tile.key === 'open');
          const [x, y, turn] = SLIP[i];
          return (
            <button
              key={i}
              type="button"
              className="tile"
              data-picked={picked || undefined}
              data-caught={caught || undefined}
              aria-pressed={picked}
              aria-disabled={answer ? true : undefined}
              aria-label={answer && tile.truth && tile.key !== 'open' ? `${tile.alt}. ${tile.truth}` : tile.alt}
              onClick={() => toggle(i + 1)}
              style={{ '--x': x * drift, '--y': y * drift, '--turn': `${turn * drift}deg` } as CSSProperties}
            >
              <Image src={tile.src} alt="" width={528} height={528} unoptimized loading="eager" draggable={false} />
              {picked && <span className="tile-tick"><Check /></span>}
              {stamped && <span className="tile-truth">{tile.truth}</span>}
            </button>
          );
        })}
      </div>

      <div className={last ? 'reply reply-last' : 'reply'}>
        <div role="status">
          {answer && <p className="verdict">{round.reply(answer, before)}</p>}
          {answer && last && (
            <p className="point">
              A picture can’t miss anyone.
              <br />
              You answered anyway.
            </p>
          )}
        </div>
        {answer ? (
          <button ref={next} type="button" className="go" onClick={goOn}>
            {last ? 'Get my result' : 'Next'}
          </button>
        ) : (
          <button type="button" className="go go-wide" data-quiet={!picks.length || undefined} onClick={submit}>
            {picks.length ? round.some : round.none}
          </button>
        )}
      </div>
    </div>
  );
}
