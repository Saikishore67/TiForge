import { useEffect, useMemo, useRef, useState, type CSSProperties } from 'react';
import gsap from 'gsap';
import { PrimaryButton } from '@/components/Buttons/PrimaryButton';
import { SecondaryButton } from '@/components/Buttons/SecondaryButton';
import Counter from '@/components/Counter/Counter';
import Galaxy from '@/components/Galaxy/Galaxy';
import TechText from '@/components/TechText/TechText';
import { SITE_CONFIG } from '@/data/siteConfig';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';
import './HeroSection.css';

const EVENT_TARGET_MS = new Date('2027-01-30T09:00:00+05:30').getTime();
const STAR_COLORS: string[] = [];
const COUNTDOWN_DIGIT_STYLE: CSSProperties = {
  boxSizing: 'border-box',
  minWidth: '0.72em',
  padding: '0.06em 0.12em',
  border: '1px solid rgba(240, 238, 232, 0.14)',
  borderRadius: 'var(--countdown-radius)',
  background: 'rgba(48, 45, 57, 0.92)',
  boxShadow: 'inset 0 1px 0 rgba(240, 238, 232, 0.05)',
};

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
  const revealRefCallbacks = useMemo(
    () =>
      Array.from({ length: 7 }, (_, index) => (element: HTMLDivElement | null) => {
        revealRefs.current[index] = element;
      }),
    []
  );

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

  return (
    <section
      id="hero"
      ref={heroRef}
      className="hero"
      aria-label="TiForge 2.0"
    >
      <Galaxy
        className="hero__galaxy"
        density={0.55}
        glowIntensity={0.2}
        flareIntensity={1}
        starSpeed={0.5}
        mouseRepulsion
        clickWarp
        starColors={STAR_COLORS}
        hueShift={140}
        saturation={0}
        starSize={1}
        twinkleIntensity={0.3}
        speed={1}
        rotationSpeed={0.1}
        layers={4}
        direction="forward"
        repulsionStrength={2}
        mouseInteraction
        intro
        lightMode={false}
      />
      <div className="container hero__container">
        <div className="hero__split">
          {/* Left: Massive TIFORGE lockup + details + CTAs */}
          <div ref={contentRef} className="hero__content">
            <div ref={revealRefCallbacks[0]} className="hero__kicker">
              AN NATIONAL LEVEL HACKATHON
            </div>
            <div ref={revealRefCallbacks[1]} className="hero__wordmark-wrap">
              <h1 className="hero__wordmark" aria-label="TiForge 2.0">
                <TechText
                  text="TIFORGE 2.0"
                  fontWeight={600}
                  fontSize={150}
                  reveal="letter"
                  dashLength={4}
                  dashGap={2}
                  specks={15}
                  intro="none"
                  introDuration={2}
                  clickKick
                  guides={false}
                  fontFamily="'Space Grotesk', system-ui, sans-serif"
                  letterSpacing={-0.05}
                  accentColor="#FF6333"
                  reach={200}
                  softness={0.7}
                  lineStyle="dashed"
                  strokeWidth={1.5}
                  speed={1}
                  bounce={0.4}
                  selection
                  labels
                  color="currentColor"
                  align="center"
                  draggable
                  sweep
                />
              </h1>
            </div>
            <p className="hero__series-label">HacTiVate : Pre Titanium 2027</p>

            <div ref={revealRefCallbacks[2]} className="hero__date">
              30 — 31 JAN 2027
            </div>

            <div ref={revealRefCallbacks[3]} className="hero__venue">
              RAJALAKSHMI ENGINEERING COLLEGE, CHENNAI
            </div>

            <div ref={revealRefCallbacks[4]} className="hero__tagline">
              <span>IMAGINE.</span>{' '}
              <span>ENGINEER.</span>{' '}
              <span className="hero__tagline-accent">TRANSFORM.</span>
            </div>

            <div ref={revealRefCallbacks[5]} className="hero__counter" aria-label="Event countdown">
              <p className="hero__counter-heading"></p>
              <div className="hero__counter-time">
                <div className="hero__counter-item">
                  <Counter className="hero__counter-value" value={countdown.days} fontSize="clamp(2rem, 4.3vw, 4.25rem)" fontWeight={700} textColor="#ff9b62" direction="auto" duration={0.7} bounce={0.2} stagger={0.04} fade={0.3} gap={8} decimals={0} minDigits={2} motionBlur intro tabular digitStyle={COUNTDOWN_DIGIT_STYLE} />
                  <span className="hero__counter-label">DAYS</span>
                </div>
                <span className="hero__counter-sep" aria-hidden="true">:</span>
                <div className="hero__counter-item">
                  <Counter className="hero__counter-value" value={countdown.hours} fontSize="clamp(2rem, 4.3vw, 4.25rem)" fontWeight={700} textColor="#ff9b62" direction="auto" duration={0.7} bounce={0.2} stagger={0.04} fade={0.3} gap={8} decimals={0} minDigits={2} motionBlur intro tabular digitStyle={COUNTDOWN_DIGIT_STYLE} />
                  <span className="hero__counter-label">HOURS</span>
                </div>
                <span className="hero__counter-sep" aria-hidden="true">:</span>
                <div className="hero__counter-item">
                  <Counter className="hero__counter-value" value={countdown.minutes} fontSize="clamp(2rem, 4.3vw, 4.25rem)" fontWeight={700} textColor="#ff9b62" direction="auto" duration={0.7} bounce={0.2} stagger={0.04} fade={0.3} gap={8} decimals={0} minDigits={2} motionBlur intro tabular digitStyle={COUNTDOWN_DIGIT_STYLE} />
                  <span className="hero__counter-label">MINUTES</span>
                </div>
                <span className="hero__counter-sep" aria-hidden="true">:</span>
                <div className="hero__counter-item">
                  <Counter className="hero__counter-value" value={countdown.seconds} fontSize="clamp(2rem, 4.3vw, 4.25rem)" fontWeight={700} textColor="#ff9b62" direction="auto" duration={0.7} bounce={0.2} stagger={0.04} fade={0.3} gap={8} decimals={0} minDigits={2} motionBlur intro tabular digitStyle={COUNTDOWN_DIGIT_STYLE} />
                  <span className="hero__counter-label">SECONDS</span>
                </div>
              </div>
            </div>

            <div ref={revealRefCallbacks[6]} className="hero__actions">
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

        </div>
      </div>

    </section>
  );
}
