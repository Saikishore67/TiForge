import { useEffect, useRef, useState } from 'react';
import FlexCarousel from '@/components/FlexCarousel/FlexCarousel';
import './GallerySection.css';

type Photo = {
  id: string;
  category: string;
  title: string;
  src: string;
};

const PHOTOS: Photo[] = [
  { id: '01', category: 'THE CHAMPIONS', title: 'TiForge 1.0 overall winners on stage.', src: '/assets/gallery/01.jpg' },
  { id: '02', category: 'SECOND PLACE', title: 'Runners-up celebrated for engineering excellence.', src: '/assets/gallery/02.jpg' },
  { id: '03', category: 'THIRD PLACE', title: 'Podium finishers recognized at the finale.', src: '/assets/gallery/03.jpg' },
  { id: '04', category: 'THE CREW', title: 'The organizers, faculty, and volunteers behind TiForge 1.0.', src: '/assets/gallery/04.jpg' },
  { id: '05', category: 'THE JURY', title: 'Industry mentors and judges evaluating live prototypes.', src: '/assets/gallery/05.jpg' },
  { id: '06', category: 'FELICITATION', title: 'Honoring contributors and partners on the main stage.', src: '/assets/gallery/06.jpg' },
  { id: '07', category: 'THE PITCH', title: 'Teams presenting their solutions to the panel.', src: '/assets/gallery/07.jpg' },
  { id: '08', category: 'THE ARENA', title: '24+ hours of building, debugging, and collaboration.', src: '/assets/gallery/08.jpg' },
];

const carouselItems = PHOTOS.map((photo) => ({
  src: photo.src,
  alt: `${photo.category} — ${photo.title}`,
  title: photo.category,
  subtitle: photo.title,
}));

export function GallerySection() {
  const [selectedPhoto, setSelectedPhoto] = useState<Photo | null>(null);
  const [isMobile, setIsMobile] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(max-width: 767px)').matches
  );
  const [carouselNearViewport, setCarouselNearViewport] = useState(false);
  const carouselShellRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const query = window.matchMedia('(max-width: 767px)');
    const update = () => setIsMobile(query.matches);
    update();
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    if (isMobile || carouselNearViewport) return;
    const shell = carouselShellRef.current;
    if (!shell) return;
    if (!('IntersectionObserver' in window)) {
      setCarouselNearViewport(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setCarouselNearViewport(true);
        observer.disconnect();
      },
      { rootMargin: '700px 0px' }
    );
    observer.observe(shell);
    return () => observer.disconnect();
  }, [isMobile, carouselNearViewport]);

  useEffect(() => {
    if (!selectedPhoto) return;
    const previousOverflow = document.body.style.overflow;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSelectedPhoto(null);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedPhoto]);

  return (
    <section
      id="gallery"
      className="forge-gallery"
      aria-labelledby="forge-gallery-title"
    >
      <div className="container forge-gallery__container">
        <div className="forge-gallery__layout">
          <header className="forge-gallery__header">
            <p className="forge-gallery__eyebrow">08 / THE ARCHIVE <span>— TIFORGE 1.0</span></p>
            <h2 id="forge-gallery-title" className="forge-gallery__heading">
              MOMENTS THAT <em>BUILT US.</em>
            </h2>
          </header>

          {isMobile ? (
            <div className="forge-gallery__mobile-carousel" role="region" aria-label="TiForge event photos" tabIndex={0}>
              {PHOTOS.map((photo) => (
                <button
                  type="button"
                  className="forge-gallery__mobile-card"
                  key={photo.id}
                  aria-label={`Enlarge ${photo.category.toLowerCase()} photo`}
                  onClick={() => setSelectedPhoto(photo)}
                >
                  <img src={photo.src} alt={`${photo.category} — ${photo.title}`} loading="lazy" decoding="async" />
                  <div className="forge-gallery__mobile-caption">
                    <span className="forge-gallery__mobile-category">{photo.category}</span>
                    <span className="forge-gallery__mobile-title">{photo.title}</span>
                  </div>
                </button>
              ))}
            </div>
          ) : null}
        </div>
      </div>

      {!isMobile && (
        <div ref={carouselShellRef} className="forge-gallery__carousel-shell">
          {carouselNearViewport && <FlexCarousel
            className="forge-gallery__carousel"
            items={carouselItems}
            preset="liquid"
            intro="rise"
            cardHeight={0.6}
            gap={12}
            squeeze={0.2}
            focusOnClick
            captions
            fit="natural"
            radius={0}
            lensWidth={0.74}
            lensHeight={1.18}
            tilt={62}
            roundness={1}
            bend={0.34}
            reach={0.38}
            curl="twist"
            dispersion={0.45}
            liquid={0}
            followCursor={false}
            autoplay={false}
            interval={4}
            captureWheel
          />}
        </div>
      )}

      {isMobile && selectedPhoto && (
        <div
          className="forge-gallery__lightbox"
          data-lenis-prevent
          role="dialog"
          aria-modal="true"
          aria-label={`${selectedPhoto.category}: ${selectedPhoto.title}`}
          onClick={() => setSelectedPhoto(null)}
        >
          <button
            type="button"
            className="forge-gallery__lightbox-close"
            aria-label="Close enlarged photo"
            onClick={() => setSelectedPhoto(null)}
          >
            ×
          </button>
          <figure className="forge-gallery__lightbox-content" onClick={(event) => event.stopPropagation()}>
            <img src={selectedPhoto.src} alt={`${selectedPhoto.category} — ${selectedPhoto.title}`} loading="eager" decoding="async" />
            <figcaption>
              <span className="forge-gallery__mobile-category">{selectedPhoto.category}</span>
              <span>{selectedPhoto.title}</span>
            </figcaption>
          </figure>
        </div>
      )}
    </section>
  );
}
