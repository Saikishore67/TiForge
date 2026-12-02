import { useEffect, type RefObject } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { usePrefersReducedMotion } from './usePrefersReducedMotion';

gsap.registerPlugin(ScrollTrigger);

interface SectionRevealOptions {
  start?: string;
  end?: string;
}

/**
 * Smoothly scrubs a section's staggered entrance with scroll progress, then keeps
 * all elements permanently visible once the reveal completes.
 */
export function useSectionReveal(
  sectionRef: RefObject<HTMLElement | null>,
  itemRefs: RefObject<(HTMLElement | null)[]>,
  options: SectionRevealOptions = {}
) {
  const { start = 'top 68%', end = 'top 28%' } = options;
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const sectionEl = sectionRef.current;
    const revealItems = (itemRefs.current ?? []).filter(
      (el): el is HTMLElement => el !== null
    );

    if (!sectionEl || revealItems.length === 0) return;

    if (prefersReducedMotion) {
      gsap.set(revealItems, { y: 0, opacity: 1, clearProps: 'transform' });
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        revealItems,
        { y: 32, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.18,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionEl,
            start,
            end,
            scrub: 1.1,
            once: true,
          },
        }
      );
    }, sectionEl);

    return () => ctx.revert();
  }, [sectionRef, itemRefs, start, end, prefersReducedMotion]);
}
