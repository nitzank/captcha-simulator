'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { makeCertificate } from '@/lib/certificate';
import { CREDITS, UNSPLASH, profile } from '@/lib/credits';
import type { Answer } from '@/lib/rounds';
import { saveCertificate } from '@/lib/save-certificate';
import { Lace } from './Lace';

type Saving = 'idle' | 'busy' | 'saved' | 'failed';

const LABEL: Record<Saving, string> = {
  idle: 'Save my certificate',
  busy: 'Saving',
  saved: 'Saved',
  failed: 'Save my certificate',
};

export function CertificateScreen({ answers, onRestart }: { answers: Answer[]; onRestart: () => void }) {
  const certificate = useMemo(() => makeCertificate(answers), [answers]);
  const [date] = useState(() =>
    new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }),
  );
  const [saving, setSaving] = useState<Saving>('idle');
  const heading = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    heading.current?.focus({ preventScroll: true });
  }, []);

  const save = async () => {
    if (saving === 'busy' || !heading.current) return;
    setSaving('busy');
    try {
      const font = getComputedStyle(heading.current).fontFamily;
      setSaving((await saveCertificate(certificate, date, font)) ? 'saved' : 'idle');
    } catch {
      setSaving('failed');
    }
  };

  return (
    <main className="result">
      <section className="certificate" aria-label="Your certificate">
        <div className="certificate-top">
          <div
            className="portrait"
            role="img"
            aria-label={`A woven line pattern drawn from your answers, stamped Admitted, ${date}`}
          >
            <Lace size={500} layers={certificate.layers} />
            <div className="stamp">
              <strong>Admitted</strong>
              <span>{date}</span>
            </div>
          </div>
          <div className="certificate-words">
            <p className="quiet">Bureau of Human Affairs</p>
            <h1 ref={heading} tabIndex={-1}>
              {certificate.headline.map((line) => (
                <span key={line}>{line} </span>
              ))}
            </h1>
            <ul>
              {certificate.findings.map((finding) => (
                <li key={finding}>{finding}</li>
              ))}
            </ul>
            <p className="quiet">
              Your answers drew this pattern.
              <br />
              Nobody else has it.
            </p>
          </div>
        </div>
        <div className="strip" aria-hidden="true">
          {certificate.strip.map((line) => (
            <div key={line}>{line}</div>
          ))}
        </div>
      </section>

      <div className="result-actions">
        <button type="button" className="go" onClick={save}>{LABEL[saving]}</button>
        <button type="button" className="again" onClick={onRestart}>Take the test again</button>
      </div>
      <p role="status" className="save-status">
        {saving === 'failed' && 'The picture couldn’t be saved. Try again, or take a screenshot.'}
      </p>

      <section className="statement">
        <h2>A machine can guess the right picture. It can’t mean it.</h2>
        <p>
          I made this because every CAPTCHA asks people to think like a machine. I wanted one that
          asks what a picture means to you, then admits it has no answer key.
        </p>
        <p>
          Nitzan Klamer
          <br />
          {/* A new tab, because leaving this page loses the certificate. */}
          <a href="/about" target="_blank">How this got made</a>
          <br />
          <a href="https://nitzanklamer.com">See more of my work</a>
        </p>
        <details className="credits">
          <summary>Photo credits</summary>
          <p>
            Most of the pictures are engraved from photos on <a href={UNSPLASH}>Unsplash</a> by:
          </p>
          <ul>
            {CREDITS.map((credit) => (
              <li key={credit.user}>
                <a href={profile(credit)}>{credit.name}</a>
              </li>
            ))}
          </ul>
        </details>
      </section>
    </main>
  );
}
