import { useEffect, useState, type RefObject } from 'react';
import { X } from 'lucide-react';
import { SITE_CONFIG } from '@/data/siteConfig';
import { padUnit, useCountdown } from '@/hooks/useCountdown';
import './StickyCountdownStrip.css';

interface StickyCountdownStripProps {
  countdownSectionRef: RefObject<HTMLElement | null>;
}

export function StickyCountdownStrip({ countdownSectionRef }: StickyCountdownStripProps) {
  const { days, hours, minutes, seconds, status } = useCountdown();
  const [isPastCountdown, setIsPastCountdown] = useState(false);
  const [isDismissed, setIsDismissed] = useState(false);

  useEffect(() => {
    const checkPosition = () => {
      const sectionEl = countdownSectionRef.current;
      if (!sectionEl) return;

      const rect = sectionEl.getBoundingClientRect();
      // Show once the main countdown section has scrolled past the sticky navbar
      setIsPastCountdown(rect.bottom <= 80);
    };

    checkPosition();
    window.addEventListener('scroll', checkPosition, { passive: true });
    window.addEventListener('resize', checkPosition);

    return () => {
      window.removeEventListener('scroll', checkPosition);
      window.removeEventListener('resize', checkPosition);
    };
  }, [countdownSectionRef]);

  // Hide automatically once the hackathon starts or if dismissed
  if (status !== 'upcoming' || isDismissed) {
    return null;
  }

  return (
    <aside
      className={`sticky-countdown ${isPastCountdown ? 'sticky-countdown--visible' : ''}`}
      aria-label="Compact hackathon countdown"
      aria-hidden={!isPastCountdown}
    >
      <div className="container sticky-countdown__inner">
        <a href="#countdown" className="sticky-countdown__brand">
          <span className="sticky-countdown__dot" aria-hidden="true" />
          <span>{SITE_CONFIG.eventName}</span>
        </a>

        <div className="sticky-countdown__timer" role="timer" aria-live="off">
          <span className="sticky-countdown__unit">
            <span className="sticky-countdown__value">{padUnit(days)}</span>
            <span className="sticky-countdown__label">D</span>
          </span>
          <span className="sticky-countdown__sep" aria-hidden="true">:</span>
          <span className="sticky-countdown__unit">
            <span className="sticky-countdown__value">{padUnit(hours)}</span>
            <span className="sticky-countdown__label">H</span>
          </span>
          <span className="sticky-countdown__sep" aria-hidden="true">:</span>
          <span className="sticky-countdown__unit">
            <span className="sticky-countdown__value">{padUnit(minutes)}</span>
            <span className="sticky-countdown__label">M</span>
          </span>
          <span className="sticky-countdown__sep" aria-hidden="true">:</span>
          <span className="sticky-countdown__unit">
            <span className="sticky-countdown__value">{padUnit(seconds)}</span>
            <span className="sticky-countdown__label">S</span>
          </span>
        </div>

        <div className="sticky-countdown__right">
          <span className="sticky-countdown__date">{SITE_CONFIG.dateLabel}</span>
          <button
            type="button"
            className="sticky-countdown__dismiss"
            onClick={() => setIsDismissed(true)}
            aria-label="Dismiss sticky countdown"
            tabIndex={isPastCountdown ? 0 : -1}
          >
            <X size={14} aria-hidden="true" />
          </button>
        </div>
      </div>
    </aside>
  );
}
