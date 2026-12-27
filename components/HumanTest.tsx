'use client';

import { useEffect, useState } from 'react';
import { roundLayers } from '@/lib/lace';
import { ROUNDS, type Answer } from '@/lib/rounds';
import { CertificateScreen } from './CertificateScreen';
import { Lace, usePhone } from './Lace';
import { RoundScreen } from './RoundScreen';
import { StartScreen } from './StartScreen';

// Stands in for answers not given yet, when looking ahead to the next round's pictures.
const NOTHING: Answer = { picks: [], ms: 0, doubts: 0 };

export function HumanTest() {
  const phone = usePhone();
  const [started, setStarted] = useState(false);
  const [answers, setAnswers] = useState<Answer[]>([]);
  const index = answers.length;
  const done = index === ROUNDS.length;

  // Fetch the next set of pictures while this one is being answered.
  useEffect(() => {
    const next = started ? index + 1 : 0;
    ROUNDS[next]?.tiles([...answers, NOTHING, NOTHING]).forEach(({ src }) => {
      new Image().src = src;
    });
  }, [started, index, answers]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [started, index]);

  if (!started) return <StartScreen phone={phone} onStart={() => setStarted(true)} />;

  if (done) {
    return (
      <CertificateScreen
        answers={answers}
        onRestart={() => {
          setAnswers([]);
          setStarted(false);
        }}
      />
    );
  }

  return (
    <main className="stage" data-round={index + 1}>
      {phone !== null && (
        <Lace className="stage-lace" size={phone ? 1000 : 1500} layers={roundLayers(index + 1, phone)} />
      )}
      <RoundScreen
        key={index}
        number={index + 1}
        round={ROUNDS[index]}
        before={answers}
        onDone={(answer) => setAnswers([...answers, answer])}
      />
    </main>
  );
}
