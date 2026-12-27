import type { Layer } from './lace';
import { batmansMissed, dogsCalledBatman, duration, seconds, type Answer } from './rounds';

export type Certificate = {
  /** One entry per line, so the page and the saved image break in the same place. */
  headline: string[];
  findings: string[];
  /** Passport-style strip, two lines of 44 characters. */
  strip: [string, string];
  /** One ring per answer, on a 500 by 500 field centred on 0. */
  layers: Layer[];
};

const WORDS = ['no', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'];
const STRIP_LENGTH = 44;

const doubtsIn = (answers: Answer[]) => answers.reduce((sum, a) => sum + a.doubts, 0);
const strip = (text: string) => text.padEnd(STRIP_LENGTH, '<').slice(0, STRIP_LENGTH);

export function makeCertificate(answers: Answer[]): Certificate {
  const [, batman, sunday, party, missed] = answers;
  const doubts = doubtsIn(answers);

  let headline = ['On balance,', 'human.'];
  let name = 'PROBABLY';
  if (![sunday, party, missed].some((a) => a.picks.length)) {
    headline = ['Human.', 'Not a joiner.'];
    name = 'NOT<A<JOINER';
  } else if (doubts >= 10) {
    headline = ['Human.', 'No further', 'questions.'];
    name = 'NO<FURTHER<QUESTIONS';
  }

  return {
    headline,
    findings: [
      batmanFinding(batman),
      sunday.picks.length
        ? `You took ${duration(sunday)} to settle on a Sunday afternoon.`
        : 'You found no Sunday here.',
      doubts >= 3 ? `You changed your mind ${WORDS[doubts] ?? doubts} times.` : partyFinding(party),
      missedFinding(missed),
    ],
    strip: [
      strip(`P<HUMAN<<${name}`),
      strip(
        `DOG<CALLED<BATMAN<${dogsCalledBatman(batman).length}` +
          `<<SUNDAY<${Math.min(999, seconds(sunday))}S<<DOUBTS<${Math.min(99, doubts)}`,
      ),
    ],
    layers: answers.map(portraitLayer),
  };
}

function batmanFinding(answer: Answer) {
  const dogs = dogsCalledBatman(answer).length;
  const missed = batmansMissed(answer).length;
  if (dogs === 1) return 'You called one dog Batman.';
  if (dogs) return `You called ${dogs} dogs Batman.`;
  if (missed === 1) return 'You let a Batman get away.';
  if (missed) return `You let ${missed} Batmans get away.`;
  return 'You can tell Batman from a dog.';
}

function partyFinding({ picks }: Answer) {
  if (picks.includes(9)) return 'You accused a dog of pretending.';
  if (picks.length === 1) return 'You suspected one of these parties.';
  if (picks.length) return `You suspected ${picks.length} of these parties.`;
  return 'You believed everyone.';
}

function missedFinding({ picks }: Answer) {
  if (picks.includes(7)) return 'A dog missed you.';
  if (picks.includes(1)) return 'You felt sorry for an empty chair.';
  if (picks.length) return 'Something here missed you.';
  return 'You think nothing here missed you.';
}

// Which pictures were picked sets how many waves a ring has. Changing your mind sets its
// rhythm. Hesitation, down to the millisecond, sets how it swells, so no two come out alike.
const PORTRAIT = [
  { radius: 200, width: 40, count: 20, lobes: [12, 34], ink: 'a', stroke: 1, opacity: 0.95 },
  { radius: 182, width: 52, count: 12, lobes: [8, 26], ink: 'b', stroke: 0.9, opacity: 0.8 },
  { radius: 112, width: 48, count: 20, lobes: [5, 14], ink: 'a', stroke: 0.9, opacity: 0.9 },
  { radius: 92, width: 44, count: 12, lobes: [8, 16], ink: 'b', stroke: 0.9, opacity: 0.85 },
  { radius: 33, width: 24, count: 14, lobes: [5, 9], ink: 'b', stroke: 1, opacity: 0.9 },
] as const;

function portraitLayer({ picks, ms, doubts }: Answer, i: number): Layer {
  const { radius, width, count, lobes, ink, stroke, opacity } = PORTRAIT[i];
  const [low, high] = lobes;
  const picked = picks.reduce((bits, n) => bits | (1 << (n - 1)), 0);
  return {
    ink,
    stroke,
    opacity,
    ring: {
      radius,
      width,
      count,
      lobes: low + ((picked * 37 + i * 11) % (high - low + 1)),
      rhythm: 2 + ((picks.length + doubts + i) % 6),
      depth: 0.34 + (Math.round(ms) % 160) / 1000,
      turn: (ms / 1000) % (Math.PI * 2),
    },
  };
}
