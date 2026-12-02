import { useEffect, useId, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import aboutBottomPlaceholder from '@/assets/tiforge-1/about-bottom-placeholder.svg';
import aboutMainPlaceholder from '@/assets/tiforge-1/about-main-placeholder.svg';
import aboutTopPlaceholder from '@/assets/tiforge-1/about-top-placeholder.svg';
import { PrimaryButton } from '@/components/Buttons/PrimaryButton';
import { SecondaryButton } from '@/components/Buttons/SecondaryButton';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';
import './AboutSection.css';

gsap.registerPlugin(ScrollTrigger);

interface FolderFrameProps {
  src: string;
  alt: string;
  width: number;
  height: number;
  slotClassName: string;
  frameClassName: string;
  innerRef: (el: HTMLElement | null) => void;
}

function buildFolderPath(w: number, h: number): string {
  const tabW = Math.round(w * 0.34);
  const tabH = 14;
  const slope = 16;
  const r = 10;

  return [
    `M 0,${r}`,
    `Q 0,0 ${r},0`,
    `L ${tabW},0`,
    `L ${tabW + slope},${tabH}`,
    `L ${w - r},${tabH}`,
    `Q ${w},${tabH} ${w},${tabH + r}`,
    `L ${w},${h - r}`,
    `Q ${w},${h} ${w - r},${h}`,
    `L ${r},${h}`,
    `Q 0,${h} 0,${h - r}`,
    'Z',
  ].join(' ');
}

function FolderFrame({
  src,
  alt,
  width,
  height,
  slotClassName,
  frameClassName,
  innerRef,
}: FolderFrameProps) {
  const clipId = useId();
  const path = buildFolderPath(width, height);

  return (
    <div ref={innerRef} className={slotClassName}>
      <figure className={`folder-frame ${frameClassName}`}>
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="folder-frame__svg"
          role="img"
          aria-label={alt}
        >
          <defs>
            <clipPath id={clipId}>
              <path d={path} />
            </clipPath>
          </defs>
          <image
            href={src}
            x={0}
            y={0}
            width={width}
            height={height}
            preserveAspectRatio="xMidYMid slice"
            clipPath={`url(#${clipId})`}
          />
          <path d={path} className="folder-frame__outline" />
        </svg>
      </figure>
    </div>
  );
}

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
  // 1) "What is TiForge?" heading -> 2) Written content & CTAs -> 3) Three folder images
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

          {/* Right Column: Three overlapping folder-shaped TiForge 1.0 frames */}
          <div className="about-visuals">
            <FolderFrame
              src={aboutTopPlaceholder}
              alt="TiForge 1.0 supporting photograph placeholder 1"
              width={300}
              height={340}
              slotClassName="folder-slot--left"
              frameClassName="folder-frame--left"
              innerRef={setVisualRef(0)}
            />

            <FolderFrame
              src={aboutBottomPlaceholder}
              alt="TiForge 1.0 supporting photograph placeholder 2"
              width={340}
              height={280}
              slotClassName="folder-slot--right"
              frameClassName="folder-frame--right"
              innerRef={setVisualRef(1)}
            />

            <FolderFrame
              src={aboutMainPlaceholder}
              alt="TiForge 1.0 main event photograph placeholder"
              width={480}
              height={300}
              slotClassName="folder-slot--front"
              frameClassName="folder-frame--front"
              innerRef={setVisualRef(2)}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
