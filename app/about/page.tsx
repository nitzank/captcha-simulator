import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import type { CSSProperties } from 'react';
import { EarTest } from '@/components/EarTest';
import { Strangers } from '@/components/Strangers';
import { ROUNDS, type Answer } from '@/lib/rounds';

const title = 'About CAPTCHA Frontier';
const description = 'How a joke about Batman’s ears became a five-question test for humans.';
const image = { url: '/opengraph-image.png', width: 1200, height: 630 };

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/about' },
  openGraph: { title, description, url: '/about', siteName: 'CAPTCHA Frontier', type: 'article', images: [image] },
  twitter: { card: 'summary_large_image', title, description, images: [image] },
};

const NOTHING: Answer = { picks: [], ms: 0, doubts: 0 };

// One picture from each round, each one further off its spot than the last.
const SLIDE = [
  { picture: 1, y: 0, turn: 0 },
  { picture: 3, y: 5, turn: -2 },
  { picture: 9, y: -7, turn: 4 },
  { picture: 9, y: 12, turn: -7 },
  { picture: 1, y: -14, turn: 11 },
];

export default function About() {
  return (
    <main className="about">
      <Link href="/" className="about-home">CAPTCHA Frontier</Link>
      <section className="about-pair">
        <div>
          <h1>Batman has German Shepherd ears.</h1>
          <p>
            That was the whole joke. In April 2026 I made a fake CAPTCHA that asked you to find
            Batman in a grid of dogs. It also had a bug. Pick every Batman and it could turn you
            away. Pick a couple of dogs and it might call you human.
          </p>
        </div>
        <EarTest />
      </section>

      <section>
        <p>
          So I started over, with five questions. The first has a right answer. The last asks which
          pictures miss you. Somewhere in between, the test loses its grip. The pictures slide off
          the grid, the replies get less sure, and it starts hoping that you know.
        </p>
        <ol className="slide">
          {ROUNDS.map((round, i) => {
            const { picture, y, turn } = SLIDE[i];
            const { src } = round.tiles([NOTHING, NOTHING, NOTHING, NOTHING])[picture - 1];
            return (
              <li key={round.question}>
                <Image
                  src={src}
                  alt=""
                  width={528}
                  height={528}
                  unoptimized
                  style={{ '--y': `${y}px`, '--turn': `${turn}deg` } as CSSProperties}
                />
                <span>{round.question}</span>
              </li>
            );
          })}
        </ol>
      </section>

      <section>
        <p>
          Nobody fails. Everyone leaves with a certificate, and their own answers draw the pattern on
          it: what they picked, how long they took, how often they changed their mind. The right
          answers were never the point. The hesitating was.
        </p>
        <Strangers />
      </section>

      <footer>
        <Link href="/" className="go">Take the test</Link>
        <p>
          Nitzan Klamer
          <br />
          <a href="https://nitzanklamer.com">See more of my work</a>
        </p>
      </footer>
    </main>
  );
}
