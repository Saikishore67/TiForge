import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PrimaryButton } from '@/components/Buttons/PrimaryButton';
import { SecondaryButton } from '@/components/Buttons/SecondaryButton';
import { BlueprintWireframe } from '@/components/BlueprintWireframe/BlueprintWireframe';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';
import './AboutSection.css';

gsap.registerPlugin(ScrollTrigger);

const ABOUT_PHOTOS = [
  {
    src: '/assets/about/left.jpg',
    alt: 'TiForge 1.0 event photograph',
    title: 'The people',
    subtitle: 'Teams collaborating',
  },
  {
    src: '/assets/about/right.jpg',
    alt: 'TiForge 1.0 event photograph',
    title: 'The build',
    subtitle: 'Working together',
  },
  {
    src: '/assets/about/center.jpg',
    alt: 'TiForge 1.0 event photograph',
    title: 'The moments',
    subtitle: 'Built together',
  },
];

export function AboutSection() {
  const prefersReducedMotion = usePrefersReducedMotion();
  const sectionRef = useRef<HTMLElement | null>(null);
  const headerRef = useRef<HTMLElement | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);
  const visualRefs = useRef<(HTMLElement | null)[]>([]);

  const setVisualRef = (index: number) => (el: HTMLElement | null) => {
    visualRefs.current[index] = el;
  };

  // Sequential 3-stage scroll choreography:
  // 1) "What is TiForge?" heading -> 2) Written content & CTAs -> 3) Event carousel
  useEffect(() => {
    const sectionEl = sectionRef.current;
    const headerEl = headerRef.current;
    const contentEl = contentRef.current;
    const visuals = visualRefs.current.filter((el): el is HTMLElement => el !== null);

    if (!sectionEl || !headerEl || !contentEl || visuals.length === 0) return;

    if (prefersReducedMotion) {
      gsap.set([headerEl, contentEl, ...visuals], {
        y: 0,
        opacity: 1,
        clearProps: 'transform',
      });
      return;
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: 'power2.out' },
        scrollTrigger: {
          trigger: sectionEl,
          start: 'top 76%',
          end: 'top 14%',
          scrub: 1.1,
          once: true,
        },
      });

      tl.fromTo(headerEl, { y: 28, opacity: 0 }, { y: 0, opacity: 1, duration: 1 })
        .fromTo(contentEl, { y: 28, opacity: 0 }, { y: 0, opacity: 1, duration: 1 }, '+=0.2')
        .fromTo(
          visuals,
          { y: 34, opacity: 0 },
          { y: 0, opacity: 1, duration: 1, stagger: 0.22 },
          '+=0.2'
        );
    }, sectionEl);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="about-section"
      aria-label="What is TiForge?"
    >
      <BlueprintWireframe variant="about" />
      <div className="about-section__grid-lines" aria-hidden="true">
        <span className="about-section__grid-line" />
        <span className="about-section__grid-line" />
        <span className="about-section__grid-line" />
        <span className="about-section__grid-line" />
      </div>

      <div className="container about-section__inner">
        <div className="about-layout">
          {/* Left Column: Heading + tighter written content & CTAs */}
          <div className="about-content">
            <header ref={headerRef} className="about-header">
              <div className="about-eyebrow text-eyebrow">
                <span className="about-eyebrow-rule" aria-hidden="true" />
                <span>03 / WHAT IS TIFORGE</span>
              </div>
              <h2 className="about-title">
                What is <span className="about-title__accent">TiForge?</span>
              </h2>
            </header>

            <div ref={contentRef} className="about-body-block">
              <p className="about-lead">
                Ideas are everywhere. Engineering makes them real.
              </p>
              <p className="about-copy">
                TiForge is a platform for student innovators, engineers and creators to come
                together, take on real-world challenges and turn ambitious ideas into meaningful
                technological solutions.
              </p>
              <p className="about-copy">
                At TiForge 2.0, participants will explore problems across six technology tracks,
                collaborate with other builders and create solutions that can make a difference.
              </p>

              <div className="about-actions">
                <PrimaryButton label="Explore TiForge" href="#problem-statements" />
                <SecondaryButton label="View Schedule" href="#timeline" showIcon />
              </div>
            </div>
          </div>

          {/* Right column: overlapping TiForge 1.0 photo cards */}
          <div ref={setVisualRef(0)} className="about-visuals">
            <div className="about-photo-stack">
              {ABOUT_PHOTOS.map((photo, index) => (
                <figure className={`about-photo-card about-photo-card--${index + 1}`} key={photo.src}>
                  <img src={photo.src} alt={photo.alt} loading="lazy" decoding="async" />
                </figure>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
