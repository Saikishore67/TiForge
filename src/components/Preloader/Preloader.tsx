import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import ParticleText from '@/components/ParticleText/ParticleText';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';
import './Preloader.css';

interface PreloaderProps {
  onEnter: () => void | Promise<void>;
  onComplete: () => void;
}

export function Preloader({ onEnter, onComplete }: PreloaderProps) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const overlayRef = useRef<HTMLDivElement | null>(null);
  const particleRef = useRef<HTMLDivElement | null>(null);
  const transitionStartedRef = useRef(false);

  useEffect(() => {
    const previousOverflow = document.documentElement.style.overflow;
    document.documentElement.classList.add('preloader-active');
    document.documentElement.style.overflow = 'hidden';
    return () => {
      document.documentElement.classList.remove('preloader-active');
      document.documentElement.style.overflow = previousOverflow;
    };
  }, []);

  const handleTextReady = async () => {
    if (transitionStartedRef.current) return;
    transitionStartedRef.current = true;
    await onEnter();
    document.documentElement.classList.remove('preloader-active');

    const overlay = overlayRef.current;
    const particle = particleRef.current;
    if (!overlay || !particle || prefersReducedMotion) {
      onComplete();
      return;
    }

    let attempts = 0;
    const moveIntoHeroWordmark = () => {
      const heroWordmark = document.querySelector<HTMLElement>('.hero__wordmark-wrap');
      if (!heroWordmark || heroWordmark.getBoundingClientRect().width === 0) {
        attempts += 1;
        if (attempts < 60) requestAnimationFrame(moveIntoHeroWordmark);
        else onComplete();
        return;
      }

      const start = particle.getBoundingClientRect();
      const target = heroWordmark.getBoundingClientRect();
      const x = target.left + target.width / 2 - (start.left + start.width / 2);
      const y = target.top + target.height / 2 - (start.top + start.height / 2);
      // Match the visible particle glyph bounds to the exact responsive fit
      // used by TechText. The preloader canvas fills the viewport, so its box
      // dimensions cannot be used as a proxy for the visible title size.
      const measureCanvas = document.createElement('canvas');
      const measureContext = measureCanvas.getContext('2d');
      let titleScaleX = 1;
      let titleScaleY = 1;
      if (measureContext) {
        const fontFamily = "'Space Grotesk', system-ui, sans-serif";
        const letterSpacing = measureContext.letterSpacing;
        const measureAt = (size: number) => {
          measureContext.font = `600 ${size}px ${fontFamily}`;
          if ('letterSpacing' in measureContext) measureContext.letterSpacing = `${-0.05 * size}px`;
          const metrics = measureContext.measureText('TIFORGE 2.0');
          return {
            width: metrics.actualBoundingBoxLeft + metrics.actualBoundingBoxRight,
            height: metrics.actualBoundingBoxAscent + metrics.actualBoundingBoxDescent,
          };
        };
        const natural = measureAt(150);
        const fit = Math.min(1, (target.width * 0.9) / Math.max(1, natural.width), (target.height * 0.66) / Math.max(1, natural.height));
        const heroGlyph = measureAt(150 * fit);
        if ('letterSpacing' in measureContext && letterSpacing !== undefined) measureContext.letterSpacing = letterSpacing;
        const particleText = particle.querySelector<HTMLElement>('.particle-text');
        const sourceGlyphWidth = Number(particleText?.dataset.glyphWidth) || 1;
        const sourceGlyphHeight = Number(particleText?.dataset.glyphHeight) || 1;
        titleScaleX = heroGlyph.width / sourceGlyphWidth;
        titleScaleY = heroGlyph.height / sourceGlyphHeight;
      }
      const timeline = gsap.timeline({ onComplete });

      timeline
        .to(particle, { x, y, scaleX: titleScaleX, scaleY: titleScaleY, duration: 1.2, ease: 'power3.inOut' }, 0)
        .to(overlay, { backgroundColor: 'rgba(9, 11, 14, 0)', duration: 1.2, ease: 'power2.inOut' }, 0)
        .to(particle, { opacity: 0, duration: 0.18, ease: 'power1.out' }, 1.02)
        .to(overlay, { opacity: 0, duration: 0.2, ease: 'power1.out' }, 1.08);
    };

    requestAnimationFrame(moveIntoHeroWordmark);
  };

  return (
    <div ref={overlayRef} className="preloader" data-lenis-prevent aria-label="TiForge 2.0 introduction">
      <div ref={particleRef} className="preloader__particle-shell">
        <ParticleText
          className="preloader__particle-text"
          text="TIFORGE 2.0"
          particleSize={2.2}
          density={4}
          color="currentColor"
          highlightColor="#ff5a36"
          highlightMode="motion"
          shape="circle"
          intro="gather"
          scatter={190}
          gatherDuration={2300}
          stagger={420}
          clickBurst
          burstStrength={1}
          pointerRepel={42}
          repelRadius={120}
          idleDrift={0.8}
          trigger="mount"
          fontSize={150}
          fontWeight={600}
          fontFamily="'Space Grotesk', system-ui, sans-serif"
          gatherFromViewport
          glow
          onIntroComplete={handleTextReady}
        />
      </div>
    </div>
  );
}
