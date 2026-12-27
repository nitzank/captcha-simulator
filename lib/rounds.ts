export type Answer = {
  /** Positions picked, 1 to 9, in the order they were picked. */
  picks: number[];
  /** Time from seeing the question to answering it. */
  ms: number;
  /** How many times a picture was picked and then put back. */
  doubts: number;
};

export type Tile = {
  src: string;
  /** What a screen reader hears. Describes the picture without giving the answer away. */
  alt: string;
  /** Stamped on the picture once the answer is in. Rounds 3 to 5 have no truth. */
  truth?: string;
  /** right: should be picked. wrong: shouldn't. open: nobody has ever been sure. */
  key?: 'right' | 'wrong' | 'open';
};

export type Round = {
  question: string;
  /** Button label with nothing picked. */
  none: string;
  /** Button label once something is. */
  some: string;
  tiles: (before: Answer[]) => Tile[];
  /** The first line that fits wins, so order matters. */
  reply: (answer: Answer, before: Answer[]) => string;
};

const pic = (name: string) => `/pictures/${name}.webp`;
const right = (src: string, alt: string, truth: string): Tile => ({ src: pic(src), alt, truth, key: 'right' });
const wrong = (src: string, alt: string, truth: string): Tile => ({ src: pic(src), alt, truth, key: 'wrong' });
const open = (src: string, alt: string): Tile => ({ src: pic(src), alt, truth: '?', key: 'open' });
const plain = (src: string, alt: string): Tile => ({ src: pic(src), alt });

/** Where the dogs sit in round 2. The first one is facing away. */
const DOGS = [2, 4, 6, 8];
const BATMANS = [1, 3, 5, 7, 9];

export const dogsCalledBatman = (answer: Answer) => answer.picks.filter((n) => DOGS.includes(n));
export const batmansMissed = (answer: Answer) => BATMANS.filter((n) => !answer.picks.includes(n));

export const seconds = (answer: Answer) => Math.max(1, Math.round(answer.ms / 1000));

export function duration(answer: Answer): string {
  const s = seconds(answer);
  if (s >= 120) return `${Math.round(s / 60)} minutes`;
  return s === 1 ? '1 second' : `${s} seconds`;
}

export const ROUNDS: Round[] = [
  {
    question: 'Select every traffic light',
    none: 'There aren’t any',
    some: 'That’s all of them',
    tiles: () => [
      right('1-1', 'A narrow shape on a pole', 'Light'),
      wrong('1-2', 'White stripes across a road', 'Crosswalk'),
      right('1-3', 'A boxy shape hung from a wire', 'Light'),
      wrong('1-4', 'Two tall thin poles', 'Lamp'),
      open('1-5', 'A pole and the edge of a sign'),
      wrong('1-6', 'Two wheels against a fence', 'Bicycle'),
      right('1-7', 'A dark cluster hung over a street', 'Light'),
      wrong('1-8', 'The front of a large vehicle', 'Bus'),
      open('1-9', 'A diagonal bar and the edge of something'),
    ],
    reply: ({ picks }) => {
      const has = (n: number) => picks.includes(n);
      if (!picks.length) return 'None. You must live in the country.';
      if (has(8)) return 'One of those was a bus.';
      if (has(2) || has(4) || has(6)) return 'Not all of those were traffic lights. It’s early.';
      if (!(has(1) && has(3) && has(7))) return 'You missed a traffic light. Drive carefully.';
      if (has(5)) return 'Correct. You counted the pole. We are still discussing the pole.';
      return 'Correct. You left out the pole. We are still discussing the pole.';
    },
  },
  {
    question: 'Select every Batman',
    none: 'I don’t see any Batman',
    some: 'That’s all of them',
    tiles: () => [
      right('2-1', 'Two dark points against a warm sky', 'Batman'),
      wrong('2-2', 'Two points in front of a wooden fence', 'Dog'),
      right('2-3', 'A pale face with two tall points', 'Batman'),
      wrong('2-4', 'Two wide dark points outdoors', 'Dog'),
      right('2-5', 'Two thin points and a jaw in shadow', 'Batman'),
      wrong('2-6', 'One round point and one thin one', 'Dog'),
      right('2-7', 'One tall point, close up', 'Batman'),
      wrong('2-8', 'Two dark points, eyes closed', 'Dog'),
      right('2-9', 'Two thin points on a dark night', 'Batman'),
    ],
    reply: (answer) => {
      const dogs = dogsCalledBatman(answer).length;
      const missed = batmansMissed(answer).length;
      if (!answer.picks.length) return 'No Batman. That’s how he likes it.';
      if (dogs === answer.picks.length) return 'You picked only dogs. We respect that.';
      if (dogs === 1) return 'You called a dog Batman. Noted.';
      if (dogs) return `You called ${dogs} dogs Batman. Noted.`;
      if (missed === 1) return 'You missed a Batman. He prefers it that way.';
      if (missed) return `You missed ${missed} Batmans. They prefer it that way.`;
      return 'All correct. A machine would have got that too.';
    },
  },
  {
    question: 'Select every Sunday afternoon',
    none: 'It’s not here',
    some: 'That’s Sunday',
    tiles: () => [
      plain('3-1', 'An unmade bed with sun across it'),
      plain('3-2', 'An orange cut in half'),
      plain('3-3', 'An empty playground'),
      plain('3-4', 'An armchair with a book left open on it'),
      plain('3-5', 'Laundry on a line'),
      plain('3-6', 'An open laptop on a desk'),
      plain('3-7', 'Rain on a window'),
      plain('3-8', 'A pot of soup on a stove'),
      plain('3-9', 'A clock at ten past four'),
    ],
    reply: (answer) => {
      const { picks } = answer;
      if (!picks.length) return 'None of these. What does yours look like?';
      if (picks.length === 9) return 'All nine. It’s been a long week.';
      if (seconds(answer) > 30) return `${upperFirst(duration(answer))}. It’s only Sunday.`;
      if (picks.includes(6)) return 'You picked the laptop. So this is about Monday.';
      if (picks.includes(9)) return 'Ten past four. That is when it turns.';
      if (picks.includes(3)) return 'You picked the empty playground. We’ll leave that alone.';
      if (picks.length === 1) return 'Just the one. That’s very specific.';
      return 'We checked your answer against our records. There are no records.';
    },
  },
  {
    question: 'Select everyone pretending to have fun',
    none: 'They all mean it',
    some: 'These ones',
    tiles: () => [
      plain('4-1', 'Someone in a clown wig, watching a party from behind'),
      plain('4-2', 'Hands holding cocktails'),
      plain('4-3', 'Someone jumping at sunset'),
      plain('4-4', 'Legs on a dance floor'),
      plain('4-5', 'A microphone with someone blurred behind it'),
      plain('4-6', 'A sparkler held up at dusk'),
      plain('4-7', 'A group posing for a photo'),
      plain('4-8', 'People upside down on a rollercoaster'),
      plain('4-9', 'A dog, dressed up'),
    ],
    reply: ({ picks }) => {
      if (!picks.length) return 'Nobody is pretending. You are either very kind or the host.';
      if (picks.length === 9) return 'All nine, including the dog. We should talk about parties.';
      if (picks.includes(9)) return 'The dog was not pretending.';
      if (picks.includes(1)) return 'You picked the one in the wig. We thought they looked happiest.';
      if (picks.includes(2)) return 'You picked the cocktails. You were there.';
      if (picks.includes(3)) return 'You picked the jumper. That took eleven tries.';
      return 'We can’t tell either. We hoped you could.';
    },
  },
  {
    question: 'Select every picture that misses you',
    none: 'None of them do',
    some: 'These miss me',
    tiles: (before) => {
      // The dog they called Batman comes back. Otherwise, the one facing away.
      const dog = dogsCalledBatman(before[1])[0] ?? DOGS[0];
      return [
        plain('5-1', 'An empty chair, pulled out from a table'),
        plain('5-2', 'An old telephone'),
        plain('5-3', 'One glove on the ground'),
        plain('5-4', 'A small bicycle, leaning'),
        plain('5-5', 'A mug with its handle toward you'),
        plain('5-6', 'A house at night with the lights on'),
        plain(`2-${dog}`, 'A dog from question 2'),
        plain('5-8', 'A chess knight, mid-game'),
        plain('1-1', 'The traffic light from question 1'),
      ];
    },
    reply: ({ picks }, before) => {
      if (!picks.length) return 'None of them. We checked twice. One of them does.';
      if (picks.length === 9) return 'All nine. Of course they do.';
      if (picks.includes(7)) {
        return dogsCalledBatman(before[1]).length
          ? 'You called that dog Batman. It missed you anyway.'
          : 'The dog from question 2. It remembers you.';
      }
      if (picks.includes(1)) return 'The chair has been pulled out since Tuesday.';
      if (picks.includes(6)) return 'Someone left that light on for you.';
      if (picks.includes(8)) return 'It’s still your move.';
      if (picks.includes(9)) return 'It changed twice. You weren’t there.';
      return picks.length === 1 ? 'It noticed you were gone.' : 'They noticed you were gone.';
    },
  },
];

function upperFirst(text: string) {
  return text.charAt(0).toUpperCase() + text.slice(1);
}
