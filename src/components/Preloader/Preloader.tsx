import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowDown } from 'lucide-react';
import logoPlaceholder from '@/assets/logo/logo-placeholder.svg';
import { SITE_CONFIG } from '@/data/siteConfig';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';
import './Preloader.css';

interface PreloaderProps {
  onComplete: () => void;
}

const SESSION_KEY = 'tiforge_intro_seen';

export function Preloader({ onComplete }: PreloaderProps) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const [progress, setProgress] = useState<number>(prefersReducedMotion ? 100 : 0);
  const [isReady, setIsReady] = useState<boolean>(prefersReducedMotion);
  const [isExiting, setIsExiting] = useState<boolean>(false);
  const touchStartYRef = useRef<number | null>(null);
  const hasExitedRef = useRef<boolean>(false);

  const handleEnter = useCallback(() => {
    if (!isReady || hasExitedRef.current) return;
    hasExitedRef.current = true;

    try {
      sessionStorage.setItem(SESSION_KEY, '1');
    } catch {
      // Ignore storage access errors in restricted contexts
    }

    if (prefersReducedMotion) {
      onComplete();
      return;
    }

    setIsExiting(true);
    window.setTimeout(() => {
      onComplete();
    }, 650);
  }, [isReady, onComplete, prefersReducedMotion]);

  // Animate 0 -> 100% counter
  useEffect(() => {
    if (prefersReducedMotion) {
      return;
    }

    let seenBefore = false;
    try {
      seenBefore = sessionStorage.getItem(SESSION_KEY) === '1';
    } catch {
      seenBefore = false;
    }

    const duration = seenBefore ? 1800 : 2600;
    const startTime = performance.now();
    let frameId = 0;

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const ratio = Math.min(elapsed / duration, 1);
      // Gentle ease-in-out so the 0–100% count paces smoothly
      const eased =
        ratio < 0.5
          ? 2 * ratio * ratio
          : 1 - Math.pow(-2 * ratio + 2, 2) / 2;
      const nextValue = Math.min(100, Math.round(eased * 100));

      setProgress(nextValue);

      if (ratio < 1) {
        frameId = requestAnimationFrame(tick);
      } else {
        setProgress(100);
        setIsReady(true);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [prefersReducedMotion]);

  // Lock page scrolling while preloader is active
  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  // Listen for scroll, touch swipe, or keyboard triggers once ready
  useEffect(() => {
    if (!isReady) return;

    const onWheel = (event: WheelEvent) => {
      if (event.deltaY > 4) {
        handleEnter();
      }
    };

    const onTouchStart = (event: TouchEvent) => {
      touchStartYRef.current = event.touches[0]?.clientY ?? null;
    };

    const onTouchMove = (event: TouchEvent) => {
      if (touchStartYRef.current === null) return;
      const currentY = event.touches[0]?.clientY ?? touchStartYRef.current;
      if (touchStartYRef.current - currentY > 18) {
        handleEnter();
      }
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if (
        event.key === 'ArrowDown' ||
        event.key === 'PageDown' ||
        event.key === ' ' ||
        event.key === 'Enter'
      ) {
        event.preventDefault();
        handleEnter();
      }
    };

    window.addEventListener('wheel', onWheel, { passive: true });
    window.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: true });
    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isReady, handleEnter]);

  const formattedProgress = String(progress).padStart(2, '0');

  return (
    <div
      className={`preloader ${isExiting ? 'preloader--exiting' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-label={`${SITE_CONFIG.eventName} Intro`}
    >
      <div className="preloader__grid" aria-hidden="true">
        <span className="preloader__grid-line" />
        <span className="preloader__grid-line" />
        <span className="preloader__grid-line" />
        <span className="preloader__grid-line" />
      </div>

      <div className="preloader__center">
        <div className="preloader__logo-wrap">
          <img
            src={logoPlaceholder}
            alt={`${SITE_CONFIG.eventName} official logo placeholder`}
            className="preloader__logo"
            width={520}
            height={156}
          />
        </div>

        <p className="preloader__presents">Presents</p>

        <div className="preloader__rule-track" aria-hidden="true">
          <div className="preloader__rule-fill" style={{ width: `${progress}%` }} />
        </div>

        <button
          type="button"
          className={`preloader__prompt ${isReady ? 'preloader__prompt--visible' : ''}`}
          onClick={handleEnter}
          disabled={!isReady}
          aria-label="Scroll or click to enter TiForge 2.0"
        >
          <span>Scroll to enter</span>
          <ArrowDown size={14} className="preloader__prompt-arrow" aria-hidden="true" />
        </button>
      </div>

      <div className="preloader__status-label" aria-hidden="true">
        {isReady ? 'READY // TIFORGE 2.0' : 'INITIALIZING // TIFORGE 2.0'}
      </div>

      <div className="preloader__counter" aria-live="polite" aria-label={`Loading ${progress} percent`}>
        <span className="preloader__counter-value">{formattedProgress}</span>
        <span className="preloader__counter-unit">%</span>
      </div>
    </div>
  );
}
