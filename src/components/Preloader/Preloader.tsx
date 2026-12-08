import { useEffect, useLayoutEffect, useRef } from 'react';
import { ArrowDown } from 'lucide-react';
import gsap from 'gsap';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';
import './Preloader.css';

export function Preloader() {
  const prefersReducedMotion = usePrefersReducedMotion();

  const glassRef = useRef<HTMLDivElement | null>(null);
  const hasCompletedRef = useRef(false);
  const dismissFnRef = useRef<(() => void) | null>(null);

  useLayoutEffect(() => {
    if (prefersReducedMotion || hasCompletedRef.current) return;
    document.documentElement.classList.add('preloader-active');
  }, [prefersReducedMotion]);

  // Dissolve the glass layer using wheel/touch input without moving the page scrollbar.
  useEffect(() => {
    const glass = glassRef.current;
    if (!glass || prefersReducedMotion || hasCompletedRef.current) return;

    const previousOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = 'hidden';

    let progress = 0;
    let touchStartY = 0;

    const applyProgress = (next: number) => {
      progress = Math.max(0, Math.min(1, next));
      const remaining = 1 - progress;

      gsap.to(glass, {
        opacity: remaining,
        backdropFilter: `blur(${18 * remaining}px) saturate(${1 + 0.45 * remaining})`,
        webkitBackdropFilter: `blur(${18 * remaining}px) saturate(${1 + 0.45 * remaining})`,
        backgroundColor: `rgba(7, 17, 31, ${0.48 * remaining})`,
        duration: 0.25,
        ease: 'power2.out',
        overwrite: 'auto',
      });

      if (progress >= 0.995 && !hasCompletedRef.current) {
        hasCompletedRef.current = true;
        document.documentElement.classList.remove('preloader-active');
        document.documentElement.style.overflow = previousOverflow;

        gsap.set(glass, {
          opacity: 0,
          visibility: 'hidden',
          pointerEvents: 'none',
        });

        cleanup();
      }
    };

    const onWheel = (event: WheelEvent) => {
      if (hasCompletedRef.current) return;
      event.preventDefault();
      if (event.deltaY > 0) {
        applyProgress(progress + event.deltaY / 500);
      }
    };

    const onTouchStart = (event: TouchEvent) => {
      touchStartY = event.touches[0]?.clientY ?? 0;
    };

    const onTouchMove = (event: TouchEvent) => {
      if (hasCompletedRef.current) return;
      event.preventDefault();
      const currentY = event.touches[0]?.clientY ?? touchStartY;
      const deltaY = touchStartY - currentY;
      touchStartY = currentY;
      if (deltaY > 0) {
        applyProgress(progress + deltaY / 300);
      }
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if (hasCompletedRef.current) return;
      if (
        event.key === 'ArrowDown' ||
        event.key === 'PageDown' ||
        event.key === ' '
      ) {
        event.preventDefault();
        applyProgress(progress + 0.35);
      }
    };

    const cleanup = () => {
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('keydown', onKeyDown);
    };

    dismissFnRef.current = () => {
      if (hasCompletedRef.current) return;
      hasCompletedRef.current = true;
      cleanup();

      gsap.to(glass, {
        opacity: 0,
        backdropFilter: 'blur(0px) saturate(100%)',
        webkitBackdropFilter: 'blur(0px) saturate(100%)',
        backgroundColor: 'rgba(7, 17, 31, 0)',
        duration: 0.65,
        ease: 'power2.out',
        onComplete: () => {
          document.documentElement.classList.remove('preloader-active');
          document.documentElement.style.overflow = previousOverflow;
          gsap.set(glass, {
            visibility: 'hidden',
            pointerEvents: 'none',
          });
        },
      });
    };

    window.addEventListener('wheel', onWheel, { passive: false });
    window.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: false });
    window.addEventListener('keydown', onKeyDown);

    return () => {
      cleanup();
      document.documentElement.classList.remove('preloader-active');
      document.documentElement.style.overflow = previousOverflow;
    };
  }, [prefersReducedMotion]);

  if (prefersReducedMotion) return null;

  return (
    <div
      ref={glassRef}
      className="preloader preloader--unlocked"
      aria-label="TiForge 2.0 introduction"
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

        <button
          type="button"
          className="preloader__enter-prompt"
          onClick={() => dismissFnRef.current?.()}
          aria-label="Enter TiForge 2.0"
        >
          <span>SCROLL TO ENTER</span>
          <ArrowDown size={17} />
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
