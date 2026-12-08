import { useEffect, useRef, useState } from 'react';
import { ArrowDown } from 'lucide-react';
import gsap from 'gsap';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';
import './Preloader.css';

interface PreloaderProps {
  onEnter: () => void;
  onComplete: () => void;
}

const PRELOAD_IMAGES = [
  '/assets/tiforge-logo.png',
  '/assets/hero/architecture.webp',
  '/assets/about/left.jpg',
  '/assets/about/right.jpg',
  '/assets/about/center.jpg',
  ...Array.from({ length: 8 }, (_, index) => `/assets/gallery/${String(index + 1).padStart(2, '0')}.jpg`),
];

export function Preloader({ onEnter, onComplete }: PreloaderProps) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const [isReady, setIsReady] = useState(false);
  const [loadProgress, setLoadProgress] = useState(0);
  const overlayRef = useRef<HTMLDivElement | null>(null);
  const enteredRef = useRef(false);

  useEffect(() => {
    const previousOverflow = document.documentElement.style.overflow;
    document.documentElement.classList.add('preloader-active');
    document.documentElement.style.overflow = 'hidden';
    return () => {
      document.documentElement.classList.remove('preloader-active');
      document.documentElement.style.overflow = previousOverflow;
    };
  }, []);

  useEffect(() => {
    let cancelled = false;
    const startedAt = performance.now();
    const minimumLoadingMs = 1500;
    const progressTimer = window.setInterval(() => {
      const elapsed = performance.now() - startedAt;
      setLoadProgress(Math.min(94, Math.floor((elapsed / minimumLoadingMs) * 94)));
    }, 40);

    const imageLoads = PRELOAD_IMAGES.map((src) => new Promise<void>((resolve) => {
      const image = new Image();
      let settled = false;
      const finish = () => {
        if (settled) return;
        settled = true;
        resolve();
      };
      image.onload = finish;
      image.onerror = finish;
      image.src = src;
      if (image.complete) finish();
    }));

    const fontsReady = (document.fonts?.ready ?? Promise.resolve()).then(() => undefined);
    const minimumDisplay = new Promise<void>((resolve) => window.setTimeout(resolve, minimumLoadingMs));

    Promise.all([...imageLoads, fontsReady, minimumDisplay]).then(() => {
      if (cancelled) return;
      window.clearInterval(progressTimer);
      setLoadProgress(100);
      setIsReady(true);
    });

    return () => {
      cancelled = true;
      window.clearInterval(progressTimer);
    };
  }, []);

  const handleEnter = () => {
    if (!isReady || enteredRef.current) return;
    enteredRef.current = true;
    const overlay = overlayRef.current;
    document.documentElement.classList.remove('preloader-active');
    onEnter();
    if (!overlay || prefersReducedMotion) {
      onComplete();
      return;
    }

    gsap.to(overlay, {
      opacity: 0,
      scale: 1.015,
      duration: 1.05,
      ease: 'power3.inOut',
      onComplete,
    });
  };

  useEffect(() => {
    if (!isReady) return;
    let touchStartY = 0;

    const onWheel = (event: WheelEvent) => {
      event.preventDefault();
      if (event.deltaY > 0) handleEnter();
    };
    const onTouchStart = (event: TouchEvent) => {
      touchStartY = event.touches[0]?.clientY ?? 0;
    };
    const onTouchMove = (event: TouchEvent) => {
      event.preventDefault();
      const currentY = event.touches[0]?.clientY ?? touchStartY;
      const deltaY = touchStartY - currentY;
      touchStartY = currentY;
      if (deltaY > 3) handleEnter();
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'ArrowDown' || event.key === 'PageDown' || event.key === ' ') {
        event.preventDefault();
        handleEnter();
      }
    };

    window.addEventListener('wheel', onWheel, { passive: false });
    window.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: false });
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isReady, prefersReducedMotion, onEnter, onComplete]);

  return (
    <div
      ref={overlayRef}
      className="preloader"
      aria-label="TiForge 2.0 introduction"
      aria-busy={!isReady}
    >
      <div className="preloader__grid" aria-hidden="true">
        <span />
        <span />
        <span />
        <span />
      </div>
      <div className="preloader__glow preloader__glow--one" aria-hidden="true" />
      <div className="preloader__glow preloader__glow--two" aria-hidden="true" />

      <div className="preloader__content">
        <span className="preloader__eyebrow">
          TIFORGE <span> / </span> 2.0
        </span>

        <div className="preloader__title">
          <span className="preloader__title-line">A NEW</span>
          <span className="preloader__title-accent">PERSPECTIVE.</span>
        </div>

        <p className="preloader__description">
          The future isn't discovered.
          <br />
          It's engineered.
        </p>

        <div className="preloader__loading" aria-live="polite">
          <div
            className="preloader__loading-track"
            role="progressbar"
            aria-label="Loading TiForge"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={loadProgress}
          >
            <span style={{ width: `${loadProgress}%` }} />
          </div>
          <span className="preloader__loading-label">
            {isReady ? 'EXPERIENCE READY' : 'LOADING EXPERIENCE'}
          </span>
          <span className="preloader__loading-value">{String(loadProgress).padStart(2, '0')}%</span>
        </div>

        <button
          type="button"
          className="preloader__scroll-prompt"
          data-visible={isReady ? '' : undefined}
          aria-hidden={!isReady}
          aria-label="Enter TiForge 2.0"
          onClick={handleEnter}
        >
          <span>SCROLL TO ENTER</span>
          <ArrowDown size={17} aria-hidden="true" />
        </button>
      </div>

      <div className="preloader__footer">
        <span>RE:IMAGINE — ENGINEERING A BETTER TOMORROW</span>
        <span>REC / CHENNAI</span>
      </div>

      <div className="preloader__corner-mark" aria-hidden="true">
        <span>01</span>
        <span className="preloader__corner-line" />
        <span>2027</span>
      </div>
    </div>
  );
}
