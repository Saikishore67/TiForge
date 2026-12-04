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
  colors: [string, string, string];
  composition: 'arc' | 'grid' | 'beam';
};

// Color treatments mark future photo slots; they are not event photographs.
const PHOTOS: Photo[] = [
  { id: '01', category: 'THE PEOPLE', title: 'Built together.', colors: ['#493c28', '#181714', '#c6a45b'], composition: 'arc' },
  { id: '02', category: 'THE PROCESS', title: 'Ideas in motion.', colors: ['#343a37', '#111514', '#91a18c'], composition: 'grid' },
  { id: '03', category: 'THE EXPERIENCE', title: 'A stage for ideas.', colors: ['#514039', '#171311', '#cf9d76'], composition: 'beam' },
  { id: '04', category: 'THE INNOVATION', title: 'Made to matter.', colors: ['#343c4a', '#101318', '#8b9eb9'], composition: 'grid' },
  { id: '05', category: 'THE ENERGY', title: 'Beyond the ordinary.', colors: ['#493735', '#171211', '#bd786c'], composition: 'beam' },
  { id: '06', category: 'THE COMMUNITY', title: 'One shared vision.', colors: ['#414337', '#151610', '#b3ae79'], composition: 'arc' },
  { id: '07', category: 'THE MOMENTS', title: 'Worth remembering.', colors: ['#473f32', '#171512', '#c3a978'], composition: 'grid' },
  { id: '08', category: 'THE LEGACY', title: 'Where it began.', colors: ['#363b3c', '#121516', '#9eaaa9'], composition: 'beam' },
];

export function GallerySection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || reducedMotion) return;

    const context = gsap.context(() => {
      const header = section.querySelector<HTMLElement>('.forge-gallery__header');
      const cards = Array.from(section.querySelectorAll<HTMLElement>('.forge-gallery__card'));

      if (header) {
        gsap.fromTo(header, { opacity: 0, y: 22 }, {
          opacity: 1,
          y: 0,
          ease: 'none',
          scrollTrigger: { trigger: header, start: 'top 88%', end: 'top 58%', scrub: true },
        });
      }

      cards.forEach((card, index) => {
        const firstCard = index === 0;
        gsap.fromTo(card,
          { opacity: 0, x: firstCard ? 0 : 96, y: firstCard ? 16 : 0 },
          {
            opacity: 1,
            x: 0,
            y: 0,
            ease: 'none',
            scrollTrigger: {
              trigger: card,
              start: 'top 88%',
              end: 'top 56%',
              scrub: true,
              onEnter: () => setActiveIndex(index),
              onEnterBack: () => setActiveIndex(index),
            },
          },
        );
      });
    }, section);

    ScrollTrigger.refresh();
    return () => context.revert();
  }, [reducedMotion]);

  return (
    <section ref={sectionRef} id="gallery" className="forge-gallery" aria-labelledby="forge-gallery-title">
      <div className="container forge-gallery__container">
        <header className="forge-gallery__header">
          <div>
            <p className="forge-gallery__eyebrow">08 / THE ARCHIVE <span>— TIFORGE 1.0</span></p>
            <h2 id="forge-gallery-title" className="forge-gallery__heading">
              MOMENTS THAT<br /><em>BUILT US.</em>
            </h2>
            <p className="forge-gallery__intro">
              The people, the pressure, the breakthroughs. A look back at where the next chapter began.
            </p>
          </div>
          <p className="forge-gallery__count" aria-live="polite" aria-atomic="true">
            <strong>{String(activeIndex + 1).padStart(2, '0')}</strong> / {String(PHOTOS.length).padStart(2, '0')}
          </p>
        </header>

        <div className="forge-gallery__grid" aria-label="TiForge 1.0 photo gallery">
          {PHOTOS.map((photo, index) => (
            <article
              key={photo.id}
              className={`forge-gallery__card ${activeIndex === index ? 'is-active' : ''}`}
              role="group"
              aria-label={`${photo.category}: ${photo.title}; photo placeholder`}
              aria-current={activeIndex === index ? 'true' : undefined}
            >
              <span
                className={`forge-gallery__card-art forge-gallery__card-art--${photo.composition}`}
                style={{ '--art-start': photo.colors[0], '--art-end': photo.colors[1], '--art-accent': photo.colors[2] } as React.CSSProperties}
                aria-hidden="true"
              >
                <span className="forge-gallery__card-ring" />
                <span className="forge-gallery__card-line" />
                <span className="forge-gallery__photo-slot">PHOTO SLOT {photo.id}</span>
              </span>
              <span className="forge-gallery__card-shade" aria-hidden="true" />
              <span className="forge-gallery__card-index" aria-hidden="true">{photo.id}</span>
              <span className="forge-gallery__card-caption">
                <span>{photo.category}</span>
                <strong>{photo.title}</strong>
              </span>
            </article>
          ))}
        </div>

        <div className="forge-gallery__footer">
          <div
            className="forge-gallery__progress"
            role="progressbar"
            aria-label="Gallery position"
            aria-valuemin={1}
            aria-valuemax={PHOTOS.length}
            aria-valuenow={activeIndex + 1}
          >
            <span style={{ width: `${((activeIndex + 1) / PHOTOS.length) * 100}%` }} />
          </div>
          <p>SCROLL TO EXPLORE <i>·</i> PHOTO ARCHIVE</p>
        </div>
        <p className="forge-gallery__placeholder-note">COLOR BLOCKS MARK PHOTO SLOTS · TIFORGE 1.0 PHOTOS TO BE ADDED</p>
      </div>

    </section>
  );
}
