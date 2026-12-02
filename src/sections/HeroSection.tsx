import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import logoPlaceholder from '@/assets/logo/logo-placeholder.svg';
import { PrimaryButton } from '@/components/Buttons/PrimaryButton';
import { SecondaryButton } from '@/components/Buttons/SecondaryButton';
import { SITE_CONFIG } from '@/data/siteConfig';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';
import './HeroSection.css';

gsap.registerPlugin(ScrollTrigger);

interface HeroSectionProps {
  introComplete: boolean;
  onRevealComplete?: () => void;
}

export function HeroSection({ introComplete, onRevealComplete }: HeroSectionProps) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const heroRef = useRef<HTMLElement | null>(null);
  const bgLayerRef = useRef<HTMLDivElement | null>(null);
  const fgLayerRef = useRef<HTMLDivElement | null>(null);
  const logoRef = useRef<HTMLDivElement | null>(null);
  const revealRefs = useRef<(HTMLDivElement | null)[]>([]);
  const onRevealCompleteRef = useRef(onRevealComplete);

  useEffect(() => {
    onRevealCompleteRef.current = onRevealComplete;
  }, [onRevealComplete]);

  // Central logo reveal (large + transparent -> normal scale + full opacity) and staggered sub-lines
  useEffect(() => {
    const heroEl = heroRef.current;
    const logoEl = logoRef.current;
    const revealItems = revealRefs.current.filter((el): el is HTMLDivElement => el !== null);

    if (!heroEl || !logoEl) return;

    if (prefersReducedMotion) {
      gsap.set(logoEl, { scale: 1, opacity: 1, clearProps: 'transform' });
      gsap.set(revealItems, { y: 0, opacity: 1, clearProps: 'transform' });
      if (introComplete) {
        onRevealCompleteRef.current?.();
      }
      return;
    }

    if (!introComplete) {
      gsap.set(logoEl, { scale: 1.24, opacity: 0.06 });
      gsap.set(revealItems, { y: 18, opacity: 0 });
      return;
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: 'power3.out' },
        onComplete: () => {
          onRevealCompleteRef.current?.();
        },
      });

      tl.fromTo(
        logoEl,
        { scale: 1.24, opacity: 0.06 },
        { scale: 1, opacity: 1, duration: 1.15 }
      ).fromTo(
        revealItems,
        { y: 18, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.65, stagger: 0.12 },
        '-=0.55'
      );
    }, heroEl);

    return () => ctx.revert();
  }, [introComplete, prefersReducedMotion]);

  // Desktop-only foreground / background parallax
  useEffect(() => {
    const heroEl = heroRef.current;
    const bgEl = bgLayerRef.current;
    const fgEl = fgLayerRef.current;

    if (!heroEl || !bgEl || !fgEl || prefersReducedMotion) return;

    const mm = gsap.matchMedia();

    mm.add('(min-width: 768px)', () => {
      gsap.to(bgEl, {
        yPercent: 14,
        ease: 'none',
        scrollTrigger: {
          trigger: heroEl,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });

      gsap.to(fgEl, {
        yPercent: -14,
        ease: 'none',
        scrollTrigger: {
          trigger: heroEl,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
    });

    return () => mm.revert();
  }, [prefersReducedMotion]);

  const setRevealRef = (index: number) => (el: HTMLDivElement | null) => {
    revealRefs.current[index] = el;
  };

  return (
    <section id="hero" ref={heroRef} className="hero" aria-label="TiForge 2.0 Hero">
      {/* Parallax Background Layer (ready for supplied background artwork) */}
      <div ref={bgLayerRef} className="hero__layer hero__layer--bg" aria-hidden="true" />

      {/* Widely Spaced Vertical Engineering Grid Lines */}
      <div className="hero__grid-lines" aria-hidden="true">
        <span className="hero__grid-line" />
        <span className="hero__grid-line" />
        <span className="hero__grid-line" />
        <span className="hero__grid-line" />
      </div>

      {/* Parallax Foreground Layer (ready for supplied foreground artwork) */}
      <div ref={fgLayerRef} className="hero__layer hero__layer--fg" aria-hidden="true">
        <span className="hero__calibration-mark hero__calibration-mark--tl">SYS // 01-HERO</span>
        <span className="hero__calibration-mark hero__calibration-mark--tr">EDITION // 2.0</span>
        <span className="hero__crosshair hero__crosshair--tl" />
        <span className="hero__crosshair hero__crosshair--br" />
        <span className="hero__calibration-mark hero__calibration-mark--bl">REC // CHENNAI</span>
        <span className="hero__calibration-mark hero__calibration-mark--br">30–31 JAN 2027</span>
      </div>

      {/* Central Logo & Hero Content */}
      <div className="container hero__content">
        <div ref={setRevealRef(0)} className="hero__eyebrow text-eyebrow">
          <span className="hero__eyebrow-rule" aria-hidden="true" />
          <span>{SITE_CONFIG.eyebrow}</span>
          <span className="hero__eyebrow-rule" aria-hidden="true" />
        </div>

        <div ref={logoRef} className="hero__logo-stage">
          <img
            src={logoPlaceholder}
            alt={`${SITE_CONFIG.eventName} official logo placeholder`}
            className="hero__logo"
            width={420}
            height={126}
          />
        </div>

        <div ref={setRevealRef(1)} className="hero__copy">
          <h1 className="hero__theme">
            <span className="hero__theme-accent">{SITE_CONFIG.themeTitle}</span> —{' '}
            {SITE_CONFIG.themeSubtitle}
          </h1>
          <p className="hero__subline">
            Bringing together innovators, engineers, and creators to solve real-world challenges.
          </p>
        </div>

        <div ref={setRevealRef(2)} className="hero__meta-bar text-meta">
          <span>
            {SITE_CONFIG.dateLabel} · {SITE_CONFIG.venueLabel}
          </span>
        </div>

        <div ref={setRevealRef(3)} className="hero__actions">
          <PrimaryButton label="Register Now" href={SITE_CONFIG.registerUrl} />
          <SecondaryButton
            label="Explore Challenges"
            href="#problem-statements"
            showIcon
          />
        </div>
      </div>
    </section>
  );
}
