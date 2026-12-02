import { forwardRef, useRef } from 'react';
import { SITE_CONFIG } from '@/data/siteConfig';
import { padUnit, useCountdown } from '@/hooks/useCountdown';
import { useSectionReveal } from '@/hooks/useSectionReveal';
import './CountdownSection.css';

export const CountdownSection = forwardRef<HTMLElement>(function CountdownSection(_props, forwardedRef) {
  const { days, hours, minutes, seconds, status } = useCountdown();
  const localRef = useRef<HTMLElement | null>(null);
  const revealRefs = useRef<(HTMLElement | null)[]>([]);

  const setCombinedRef = (node: HTMLElement | null) => {
    localRef.current = node;
    if (typeof forwardedRef === 'function') {
      forwardedRef(node);
    } else if (forwardedRef) {
      forwardedRef.current = node;
    }
  };

  const setRevealRef = (index: number) => (el: HTMLElement | null) => {
    revealRefs.current[index] = el;
  };

  useSectionReveal(localRef, revealRefs, { start: 'top 68%', end: 'top 28%' });

  const units = [
    { key: 'days', value: padUnit(days), label: 'Days' },
    { key: 'hours', value: padUnit(hours), label: 'Hours' },
    { key: 'minutes', value: padUnit(minutes), label: 'Minutes' },
    { key: 'seconds', value: padUnit(seconds), label: 'Seconds' },
  ];

  const statusText =
    status === 'live'
      ? 'HACKATHON LIVE NOW'
      : status === 'ended'
        ? 'EVENT CONCLUDED'
        : 'TARGET · 10:00 AM IST';

  return (
    <section
      id="countdown"
      ref={setCombinedRef}
      className="countdown-section"
      aria-label="Countdown to TiForge 2.0"
    >
      <div className="countdown-section__grid-lines" aria-hidden="true">
        <span className="countdown-section__grid-line" />
        <span className="countdown-section__grid-line" />
        <span className="countdown-section__grid-line" />
        <span className="countdown-section__grid-line" />
      </div>

      <div className="container countdown-section__inner">
        <header ref={setRevealRef(0)} className="countdown-section__header">
          <div className="countdown-section__eyebrow text-eyebrow">
            <span className="countdown-section__eyebrow-rule" aria-hidden="true" />
            <span>02 / THE COUNTDOWN TO TIFORGE 2.0</span>
            <span className="countdown-section__eyebrow-rule" aria-hidden="true" />
          </div>
          <h2 className="countdown-section__title">
            The future is closer than you think.
          </h2>
        </header>

        <div ref={setRevealRef(1)} className="countdown-board" role="timer" aria-live="off">
          {units.map((unit) => (
            <div key={unit.key} className="countdown-unit">
              <span className="countdown-unit__value">{unit.value}</span>
              <span className="countdown-unit__label">{unit.label}</span>
            </div>
          ))}
        </div>

        <div ref={setRevealRef(2)} className="countdown-section__footer text-meta">
          <span>
            {SITE_CONFIG.dateLabel} · {SITE_CONFIG.venueLabel}
          </span>
          <span className="countdown-section__status">
            <span className="countdown-section__status-dot" aria-hidden="true" />
            <span>{statusText}</span>
          </span>
        </div>
      </div>
    </section>
  );
});
