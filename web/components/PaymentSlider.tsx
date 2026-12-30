'use client';

import { useState } from 'react';
import Link from 'next/link';
import { NumberTicker } from '@/components/ui/number-ticker';
import { SIGNATURE, formatUsd } from '@/lib/packages';
import PrequalLink from '@/components/PrequalLink';
import styles from './PaymentSlider.module.css';

const PRICE = SIGNATURE.startingAt;
const TERMS = [12, 24, 36, 48, 60];
const LAST = TERMS.length - 1;
const FEATURED_TERM = 36;

/**
 * The monthly figure is the hero; the starting-at price stays present but quiet.
 * Default term is 36 months so the Signature Full Arch reads as about $358/month.
 */
export default function PaymentSlider({ dark = false }: { dark?: boolean }) {
  const [pos, setPos] = useState(2);          // continuous while dragging, so the visuals follow the thumb
  const i = Math.min(LAST, Math.max(0, Math.round(pos)));
  const term = TERMS[i];
  const monthly = term === FEATURED_TERM ? SIGNATURE.monthly : Math.round(PRICE / term);
  const t = pos / LAST;                        // 0 → 1 across the track
  const fmt = (n: number) => n.toLocaleString('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });
  const snap = () => setPos(i);

  return (
    <div
      className={`${styles.card} ${dark ? styles.onDark : ''}`}
      style={{ ['--t' as string]: t.toFixed(3), ['--p' as string]: `${(t * 100).toFixed(1)}%` }}
    >
      <div className={styles.field} aria-hidden="true">
        <span className={`${styles.blob} ${styles.b1}`} />
        <span className={`${styles.blob} ${styles.b2}`} />
        <span className={`${styles.blob} ${styles.b3}`} />
        <span className={`${styles.blob} ${styles.b4}`} />
      </div>

      <div className={styles.body}>
        <p className={styles.what}>{SIGNATURE.name} <span>Starting at {fmt(PRICE)}</span></p>

        <div className={styles.hero}>
          <div className={styles.figure} aria-live="polite" aria-label={`About ${fmt(monthly)} per month`}>
            <div className={styles.monthly}>
              <span className={styles.cur}>$</span>
              {/* Seeded with the real first value so server HTML is correct; the spring only runs when the term changes. */}
              <NumberTicker value={monthly} startValue={SIGNATURE.monthly} className={styles.num} />
              <span className={styles.per}>/month</span>
            </div>
            <svg className={styles.smile} viewBox="0 0 200 44" fill="none" aria-hidden="true">
              <path d={`M8 8 Q 100 ${(10 + 30 * t).toFixed(1)} 192 8`} />
            </svg>
            <p className={styles.terms}><b>{term}</b> payments <i /> monthly payment option</p>
          </div>

          <div className={styles.months} aria-hidden="true">
            {Array.from({ length: 60 }, (_, k) => (
              <span key={k} className={`${styles.dot} ${k < term ? styles.dotOn : ''}`} style={{ ['--k' as string]: k % 12 }} />
            ))}
            <span className={styles.monthsCap}>{term / 12} {term === 12 ? 'year' : 'years'}</span>
          </div>
        </div>

        <div className={styles.control}>
          <label htmlFor={dark ? 'term-home' : 'term'} className={styles.srOnly}>Payment term in months</label>
          <input
            id={dark ? 'term-home' : 'term'} className={styles.range} type="range"
            min={0} max={LAST} step={0.01} value={pos}
            onChange={(e) => setPos(Number(e.target.value))}
            onPointerUp={snap} onKeyUp={snap} onBlur={snap}
            onKeyDown={(e) => {
              if (e.key === 'ArrowRight' || e.key === 'ArrowUp') { e.preventDefault(); setPos(Math.min(LAST, i + 1)); }
              if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') { e.preventDefault(); setPos(Math.max(0, i - 1)); }
            }}
            aria-valuetext={`${term} months, about ${fmt(monthly)} per month`}
          />
          <div className={styles.ticks} aria-hidden="true">
            {TERMS.map((m, idx) => (
              <button key={m} className={`${styles.tick} ${idx === i ? styles.tickOn : ''}`} onClick={() => setPos(idx)} tabIndex={-1}>{m} mo</button>
            ))}
          </div>
        </div>

        <div className={styles.foot}>
          <Link className={`btn solid ${styles.go}`} href="/consultation/">Get your written number</Link>
          <PrequalLink />
          <p className={styles.disc}>
            {SIGNATURE.monthlyLine}. Starting at {formatUsd(PRICE)}, pending an in-office exam.
            Checking whether you pre-qualify uses no credit pull and won&apos;t affect your credit.
            Figures are examples of a monthly payment option, not a promise of approval.
          </p>
        </div>
      </div>
    </div>
  );
}
