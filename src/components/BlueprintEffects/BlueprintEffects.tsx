import { useEffect, useRef } from 'react';
import PixelTrail from '@/components/PixelTrail/PixelTrail';
import './BlueprintEffects.css';

export function BlueprintEffects() {
  const beamRef = useRef<HTMLDivElement | null>(null);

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

  return (
    <>
      <div className="scroll-progress-track" aria-hidden="true">
        <div ref={beamRef} className="scroll-progress-beam" />
      </div>
      <PixelTrail
        className="pixel-trail-cursor"
        style={{ position: 'fixed', inset: 0, zIndex: 2, width: '100vw', height: '100dvh' }}
        gridSize={200}
        trailSize={0.06}
        maxAge={450}
        interpolate={1.5}
        color="#ff6333"
        shape="square"
        gap={0.08}
        decay="dither"
        flow={0}
        gravity={0}
        sparkle={0}
        shine={0.6}
        glow={0.4}
        clickBurst
        trailColor="#ff6333"
        gooeyFilter={false}
        avoidPadding={52}
        avoidSelector="button,a[href],[role='button'],input,textarea,select,img,picture,video,figure,canvas,h1,h2,h3,h4,p,li,label,figcaption,span,small,strong,em,.hero__content,.about-visuals,.forge-gallery__carousel-shell,.communities-section__card"
      />
    </>
  );
}
