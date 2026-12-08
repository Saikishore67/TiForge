import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';
import './GallerySection.css';

gsap.registerPlugin(ScrollTrigger);

type Photo = {
  id: string;
  category: string;
  title: string;
  src: string;
};

const PHOTOS: Photo[] = [
  { id: '01', category: 'THE CHAMPIONS', title: 'TiForge 1.0 HackTiVate overall winners on stage.', src: '/assets/gallery/01.jpg' },
  { id: '02', category: 'SECOND PLACE', title: 'Runners-up celebrated for engineering excellence.', src: '/assets/gallery/02.jpg' },
  { id: '03', category: 'THIRD PLACE', title: 'Podium finishers recognized at the finale.', src: '/assets/gallery/03.jpg' },
  { id: '04', category: 'THE CREW', title: 'Organizers, faculty, and volunteers behind TiForge 1.0.', src: '/assets/gallery/04.jpg' },
  { id: '05', category: 'THE JURY', title: 'Industry mentors and judges evaluating live prototypes.', src: '/assets/gallery/05.jpg' },
  { id: '06', category: 'FELICITATION', title: 'Honoring contributors and partners on the main stage.', src: '/assets/gallery/06.jpg' },
  { id: '07', category: 'THE PITCH', title: 'Teams presenting their solutions to the panel.', src: '/assets/gallery/07.jpg' },
  { id: '08', category: 'THE ARENA', title: '24+ hours of building, debugging, and collaboration.', src: '/assets/gallery/08.jpg' },
];

export function GallerySection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);
  const dialOuterRef = useRef<SVGGElement | null>(null);
  const dialInnerRef = useRef<SVGGElement | null>(null);
  const dialLeftOuterRef = useRef<SVGGElement | null>(null);
  const dialLeftInnerRef = useRef<SVGGElement | null>(null);
  const triggerRef = useRef<ScrollTrigger | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const prefersReducedMotion = usePrefersReducedMotion();

  const handleSelectItem = (index: number) => {
    const trigger = triggerRef.current;
    if (trigger && window.innerWidth >= 768 && !prefersReducedMotion) {
      const totalSteps = PHOTOS.length - 1;
      const targetScroll = trigger.start + (index / totalSteps) * (trigger.end - trigger.start);
      window.scrollTo({ top: targetScroll, behavior: 'smooth' });
    } else {
      setActiveIndex(index);
    }
  };

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || prefersReducedMotion) return;

    const totalSteps = PHOTOS.length - 1;

    const trigger = ScrollTrigger.create({
      trigger: section,
      start: 'top top',
      end: () => `+=${totalSteps * 300}`,
      pin: true,
      pinSpacing: true,
      scrub: 0.6,
      invalidateOnRefresh: true,
      onUpdate: (self) => {
        const exact = self.progress * totalSteps;
        const current = Math.min(totalSteps, Math.floor(exact));
        const local = exact - current;

        setActiveIndex(Math.min(PHOTOS.length - 1, Math.round(exact)));

        if (dialOuterRef.current) {
          gsap.set(dialOuterRef.current, {
            rotation: self.progress * 180,
            transformOrigin: 'center center',
          });
        }
        if (dialInnerRef.current) {
          gsap.set(dialInnerRef.current, {
            rotation: self.progress * -270,
            transformOrigin: 'center center',
          });
        }
        if (dialLeftOuterRef.current) {
          gsap.set(dialLeftOuterRef.current, {
            rotation: self.progress * -180,
            transformOrigin: 'center center',
          });
        }
        if (dialLeftInnerRef.current) {
          gsap.set(dialLeftInnerRef.current, {
            rotation: self.progress * 270,
            transformOrigin: 'center center',
          });
        }

        cardRefs.current.forEach((card, index) => {
          if (!card) return;

          if (index < current) {
            gsap.set(card, {
              yPercent: 115,
              rotation: 8,
              opacity: 0,
              scale: 0.96,
            });
          } else if (index === current && current < totalSteps) {
            gsap.set(card, {
              yPercent: local * 115,
              rotation: local * 8,
              opacity: 1 - local * 0.95,
              scale: 1 - local * 0.04,
            });
          } else {
            const depth = index - current;
            gsap.set(card, {
              yPercent: 0,
              rotation: depth === 0 ? 0 : (depth % 2 === 1 ? -3 : 2.5) * Math.min(depth, 2),
              opacity: depth <= 3 ? 1 : 0,
              scale: Math.max(0.88, 1 - depth * 0.035),
            });
          }
        });
      },
    });

    triggerRef.current = trigger;

    return () => {
      triggerRef.current = null;
      trigger.kill();
    };
  }, [prefersReducedMotion]);

  return (
    <section
      ref={sectionRef}
      id="gallery"
      className="forge-gallery"
      aria-labelledby="forge-gallery-title"
    >
      <svg
        className="forge-gallery__dial forge-gallery__dial--left"
        viewBox="0 0 800 800"
        aria-hidden="true"
      >
        <g ref={dialLeftOuterRef}>
          <circle
            cx="400"
            cy="400"
            r="340"
            fill="none"
            stroke="rgba(66, 221, 245, 0.14)"
            strokeWidth="1.2"
            strokeDasharray="10 14"
          />
          <circle
            cx="400"
            cy="400"
            r="285"
            fill="none"
            stroke="rgba(40, 123, 255, 0.2)"
            strokeWidth="1"
            strokeDasharray="4 18"
          />
        </g>
        <g ref={dialLeftInnerRef}>
          <circle
            cx="400"
            cy="400"
            r="210"
            fill="none"
            stroke="rgba(66, 221, 245, 0.18)"
            strokeWidth="1.2"
            strokeDasharray="24 12 4 12"
          />
          <line x1="400" y1="165" x2="400" y2="195" stroke="rgba(66, 221, 245, 0.4)" strokeWidth="1.5" />
          <line x1="400" y1="605" x2="400" y2="635" stroke="rgba(66, 221, 245, 0.4)" strokeWidth="1.5" />
          <line x1="165" y1="400" x2="195" y2="400" stroke="rgba(66, 221, 245, 0.4)" strokeWidth="1.5" />
          <line x1="605" y1="400" x2="635" y2="400" stroke="rgba(66, 221, 245, 0.4)" strokeWidth="1.5" />
        </g>
      </svg>

      <svg
        className="forge-gallery__dial"
        viewBox="0 0 800 800"
        aria-hidden="true"
      >
        <g ref={dialOuterRef}>
          <circle
            cx="400"
            cy="400"
            r="340"
            fill="none"
            stroke="rgba(66, 221, 245, 0.16)"
            strokeWidth="1.2"
            strokeDasharray="10 14"
          />
          <circle
            cx="400"
            cy="400"
            r="285"
            fill="none"
            stroke="rgba(40, 123, 255, 0.22)"
            strokeWidth="1"
            strokeDasharray="4 18"
          />
        </g>
        <g ref={dialInnerRef}>
          <circle
            cx="400"
            cy="400"
            r="210"
            fill="none"
            stroke="rgba(66, 221, 245, 0.2)"
            strokeWidth="1.2"
            strokeDasharray="24 12 4 12"
          />
          <line x1="400" y1="165" x2="400" y2="195" stroke="rgba(66, 221, 245, 0.45)" strokeWidth="1.5" />
          <line x1="400" y1="605" x2="400" y2="635" stroke="rgba(66, 221, 245, 0.45)" strokeWidth="1.5" />
          <line x1="165" y1="400" x2="195" y2="400" stroke="rgba(66, 221, 245, 0.45)" strokeWidth="1.5" />
          <line x1="605" y1="400" x2="635" y2="400" stroke="rgba(66, 221, 245, 0.45)" strokeWidth="1.5" />
        </g>
      </svg>

      <div className="container forge-gallery__container">
        <div className="forge-gallery__layout">
          {/* Left column: Header + numbered list */}
          <div className="forge-gallery__left">
            <header className="forge-gallery__header">
              <p className="forge-gallery__eyebrow">08 / THE ARCHIVE <span>— TIFORGE 1.0</span></p>
              <h2 id="forge-gallery-title" className="forge-gallery__heading">
                MOMENTS THAT <em>BUILT US.</em>
              </h2>
            </header>

            <div key={PHOTOS[activeIndex].id} className="forge-gallery__mobile-caption" aria-live="polite">
              <span className="forge-gallery__mobile-num">{PHOTOS[activeIndex].id}</span>
              <div className="forge-gallery__mobile-text">
                <span className="forge-gallery__mobile-cat">{PHOTOS[activeIndex].category}</span>
                <span className="forge-gallery__mobile-sub">{PHOTOS[activeIndex].title}</span>
              </div>
            </div>

            <ul className="forge-gallery__list" aria-label="Gallery chapters">
              {PHOTOS.map((photo, index) => {
                const isActive = activeIndex === index;
                return (
                  <li
                    key={photo.id}
                    className={`forge-gallery__list-item ${isActive ? 'is-active' : ''}`}
                    onClick={() => handleSelectItem(index)}
                  >
                    <span className="forge-gallery__list-num">{photo.id}</span>
                    <div className="forge-gallery__list-text">
                      <span className="forge-gallery__list-cat">{photo.category}</span>
                      {isActive && (
                        <span className="forge-gallery__list-sub">{photo.title}</span>
                      )}
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Right column: Falling stacked card deck */}
          <div className="forge-gallery__right" aria-label="TiForge 1.0 photo stack">
            <div className="forge-gallery__stack">
              {PHOTOS.map((photo, index) => (
                <article
                  key={photo.id}
                  ref={(el) => {
                    cardRefs.current[index] = el;
                  }}
                  className={`forge-gallery__card ${activeIndex === index ? 'is-active' : ''}`}
                  style={{
                    zIndex: PHOTOS.length - index,
                  }}
                >
                  <img
                    src={photo.src}
                    alt={`${photo.category} — ${photo.title}`}
                    className="forge-gallery__card-img"
                    loading="lazy"
                  />
                  <div className="forge-gallery__card-overlay">
                    <span className="forge-gallery__card-badge">MOMENT {photo.id}</span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
