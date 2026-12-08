import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';
import './BlueprintEffects.css';

export function BlueprintEffects() {
  const beamRef = useRef<HTMLDivElement | null>(null);
  const glowRef = useRef<HTMLDivElement | null>(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const beam = beamRef.current;
    if (!beam) return;

    const updateProgress = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;
      beam.style.transform = `scaleX(${progress})`;
    };

    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress, { passive: true });

    return () => {
      window.removeEventListener('scroll', updateProgress);
      window.removeEventListener('resize', updateProgress);
    };
  }, []);

  useEffect(() => {
    const glow = glowRef.current;
    if (
      !glow ||
      prefersReducedMotion ||
      !window.matchMedia('(pointer: fine)').matches
    ) {
      return;
    }

    const xTo = gsap.quickTo(glow, 'x', { duration: 0.65, ease: 'power3.out' });
    const yTo = gsap.quickTo(glow, 'y', { duration: 0.65, ease: 'power3.out' });

    const onMouseMove = (event: MouseEvent) => {
      glow.style.opacity = '1';
      xTo(event.clientX);
      yTo(event.clientY);
    };

    const onMouseLeave = () => {
      glow.style.opacity = '0';
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    document.addEventListener('mouseleave', onMouseLeave);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseleave', onMouseLeave);
    };
  }, [prefersReducedMotion]);

  return (
    <>
      <div className="scroll-progress-track" aria-hidden="true">
        <div ref={beamRef} className="scroll-progress-beam" />
      </div>
      <div ref={glowRef} className="cursor-ambient-glow" aria-hidden="true" />
    </>
  );
}
