import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Trophy } from 'lucide-react';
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
      aria-label="About TI Forge 2.0"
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
              <h2 className="about-title">
                What is <span className="about-title__accent">TiForge?</span>
              </h2>
            </header>

            <div ref={contentRef} className="about-body-block">
              <p className="about-lead">
                REAL PROBLEMS. BOLD IDEAS. BUILT TO MAKE AN IMPACT.
              </p>
              <p className="about-copy">
                TI Forge 2.0 is where innovation meets real-world challenges. Bringing together
                aspiring innovators, technology enthusiasts and problem-solvers, it creates a
                platform to turn ambitious ideas into practical, impactful solutions.
              </p>
              <p className="about-copy">
                TI Forge 2.0 brings together 450+ teams and 1,800+ participants to push boundaries,
                explore emerging technologies and engineer solutions that matter.
              </p>
              <p className="about-copy">
                More than a hackathon, TI Forge 2.0 is a space for collaboration, industry connect
                and talent discovery, bridging the gap between classroom learning and real-world
                innovation.
              </p>

              <div className="about-prize" aria-label="Prize pool: 3 lakh rupees">
                <div className="about-prize__icon" aria-hidden="true">
                  <Trophy size={34} strokeWidth={1.7} />
                </div>
                <div className="about-prize__copy">
                  <span className="about-prize__label">TOTAL PRIZE POOL</span>
                  <strong className="about-prize__amount">₹3,00,000</strong>
                </div>
              </div>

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
