import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { BlueprintHeroCanvas } from '@/components/BlueprintHeroCanvas/BlueprintHeroCanvas';
import { PrimaryButton } from '@/components/Buttons/PrimaryButton';
import { SecondaryButton } from '@/components/Buttons/SecondaryButton';
import { Preloader } from '@/components/Preloader/Preloader';
import { SITE_CONFIG } from '@/data/siteConfig';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';
import './HeroSection.css';

const EVENT_TARGET_MS = new Date('2027-01-30T09:00:00+05:30').getTime();

function getTimeRemaining() {
  const diff = Math.max(0, EVENT_TARGET_MS - Date.now());
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

interface HeroSectionProps {
  introComplete: boolean;
  onRevealComplete?: () => void;
}

export function HeroSection({
  introComplete,
  onRevealComplete,
}: HeroSectionProps) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const [countdown, setCountdown] = useState(getTimeRemaining);

  const heroRef = useRef<HTMLElement | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);
  const revealRefs = useRef<(HTMLDivElement | null)[]>([]);
  const onRevealCompleteRef = useRef(onRevealComplete);

  useEffect(() => {
    onRevealCompleteRef.current = onRevealComplete;
  }, [onRevealComplete]);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setCountdown(getTimeRemaining());
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  // Hero entrance animation
  useEffect(() => {
    const hero = heroRef.current;
    const content = contentRef.current;
    const items = revealRefs.current.filter(
      (element): element is HTMLDivElement => element !== null
    );

    if (!hero || !content) return;

    if (prefersReducedMotion) {
      gsap.set(items, { opacity: 1, y: 0 });
      if (introComplete) onRevealCompleteRef.current?.();
      return;
    }

    if (!introComplete) {
      gsap.set(items, { opacity: 0, y: 24 });
      return;
    }

    const ctx = gsap.context(() => {
      gsap.to(items, {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power3.out',
        onComplete: () => onRevealCompleteRef.current?.(),
      });
    }, hero);

    return () => ctx.revert();
  }, [introComplete, prefersReducedMotion]);

  // 360-degree pointer-reactive movement on the hero content block (desktop fine pointer only)
  useEffect(() => {
    const hero = heroRef.current;
    const content = contentRef.current;

    if (
      !hero ||
      !content ||
      prefersReducedMotion ||
      !window.matchMedia('(pointer: fine)').matches ||
      window.innerWidth < 768
    ) {
      return;
    }

    const xTo = gsap.quickTo(content, 'x', { duration: 0.5, ease: 'power3.out' });
    const yTo = gsap.quickTo(content, 'y', { duration: 0.5, ease: 'power3.out' });
    const rotXTo = gsap.quickTo(content, 'rotationX', { duration: 0.5, ease: 'power3.out' });
    const rotYTo = gsap.quickTo(content, 'rotationY', { duration: 0.5, ease: 'power3.out' });

    gsap.set(content, { transformPerspective: 900 });

    const onMouseMove = (event: MouseEvent) => {
      const rect = hero.getBoundingClientRect();
      const nx = (event.clientX - rect.left) / rect.width - 0.5;
      const ny = (event.clientY - rect.top) / rect.height - 0.5;

      xTo(nx * 16);
      yTo(ny * 12);
      rotYTo(nx * 3.5);
      rotXTo(-ny * 2.5);
    };

    const onMouseLeave = () => {
      xTo(0);
      yTo(0);
      rotXTo(0);
      rotYTo(0);
    };

    hero.addEventListener('mousemove', onMouseMove);
    hero.addEventListener('mouseleave', onMouseLeave);

    return () => {
      hero.removeEventListener('mousemove', onMouseMove);
      hero.removeEventListener('mouseleave', onMouseLeave);
    };
  }, [prefersReducedMotion]);

  const setRevealRef = (index: number) => (element: HTMLDivElement | null) => {
    revealRefs.current[index] = element;
  };

  return (
    <section
      id="hero"
      ref={heroRef}
      className="hero"
      aria-label="TiForge 2.0"
    >
      <div className="container hero__container">
        <div className="hero__split">
          {/* Left: Massive TIFORGE lockup + details + CTAs */}
          <div ref={contentRef} className="hero__content">
            <div ref={setRevealRef(0)} className="hero__kicker">
              AN INTERNATIONAL LEVEL HACKATHON
            </div>

            <div ref={setRevealRef(1)} className="hero__wordmark-wrap">
              <h1 className="hero__wordmark">
                TIFORGE<span className="hero__wordmark-ver">2.0</span>
              </h1>
            </div>

            <div ref={setRevealRef(2)} className="hero__date">
              30 — 31 JAN 2027
            </div>

            <div ref={setRevealRef(3)} className="hero__venue">
              RAJALAKSHMI ENGINEERING COLLEGE, CHENNAI
            </div>

            <div ref={setRevealRef(4)} className="hero__tagline">
              <span>IMAGINE.</span>{' '}
              <span>ENGINEER.</span>{' '}
              <span className="hero__tagline-accent">TRANSFORM.</span>
            </div>

            <div ref={setRevealRef(5)} className="hero__counter" aria-label="Event countdown">
              <div className="hero__counter-item">
                <span className="hero__counter-value">{String(countdown.days).padStart(2, '0')}</span>
                <span className="hero__counter-label">DAYS</span>
              </div>
              <span className="hero__counter-sep" aria-hidden="true">:</span>
              <div className="hero__counter-item">
                <span className="hero__counter-value">{String(countdown.hours).padStart(2, '0')}</span>
                <span className="hero__counter-label">HRS</span>
              </div>
              <span className="hero__counter-sep" aria-hidden="true">:</span>
              <div className="hero__counter-item">
                <span className="hero__counter-value">{String(countdown.minutes).padStart(2, '0')}</span>
                <span className="hero__counter-label">MIN</span>
              </div>
              <span className="hero__counter-sep" aria-hidden="true">:</span>
              <div className="hero__counter-item">
                <span className="hero__counter-value">{String(countdown.seconds).padStart(2, '0')}</span>
                <span className="hero__counter-label">SEC</span>
              </div>
            </div>

            <div ref={setRevealRef(6)} className="hero__actions">
              <PrimaryButton
                label="Register Now"
                href={SITE_CONFIG.registerUrl}
                className="hero__primary-button"
              />

              <SecondaryButton
                label="Explore Challenges"
                href="#problem-statements"
                showIcon
                className="hero__secondary-button"
              />
            </div>
          </div>

          {/* Right: Live 3D Blueprint Wireframe */}
          <div className="hero__wireframe-pane" aria-hidden="true">
            <BlueprintHeroCanvas />
          </div>
        </div>
      </div>

      <Preloader />
    </section>
  );
}
