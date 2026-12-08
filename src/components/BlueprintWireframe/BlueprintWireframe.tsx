import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';
import './BlueprintWireframe.css';

gsap.registerPlugin(ScrollTrigger);

interface BlueprintWireframeProps {
  variant?: 'about' | 'problems';
}

export function BlueprintWireframe({ variant = 'about' }: BlueprintWireframeProps) {
  const svgRef = useRef<SVGSVGElement | null>(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;

    const strokes = Array.from(svg.querySelectorAll<SVGGeometryElement>('.bp-stroke'));
    const nodes = Array.from(svg.querySelectorAll<SVGCircleElement>('.bp-node'));

    if (prefersReducedMotion) {
      gsap.set(strokes, { strokeDashoffset: 0, opacity: 1 });
      gsap.set(nodes, { opacity: 1, scale: 1 });
      return;
    }

    const ctx = gsap.context(() => {
      strokes.forEach((el) => {
        const len = el.getTotalLength();
        gsap.set(el, {
          strokeDasharray: len,
          strokeDashoffset: len,
        });
      });

      gsap.set(nodes, { opacity: 0, scale: 0.4, transformOrigin: 'center center' });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: svg.parentElement,
          start: 'top 85%',
          end: 'bottom 25%',
          scrub: 0.7,
        },
      });

      tl.to(strokes, {
        strokeDashoffset: 0,
        duration: 1,
        stagger: 0.06,
        ease: 'none',
      }).to(
        nodes,
        {
          opacity: 1,
          scale: 1,
          duration: 0.35,
          stagger: 0.04,
          ease: 'power2.out',
        },
        0.25
      );
    }, svg);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <svg
      ref={svgRef}
      className={`blueprint-wireframe blueprint-wireframe--${variant}`}
      viewBox="0 0 1440 820"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      {/* Horizon & perspective base lines */}
      <line className="bp-stroke bp-stroke--subtle" x1="0" y1="680" x2="1440" y2="680" />
      <line className="bp-stroke bp-stroke--subtle" x1="0" y1="160" x2="1440" y2="160" />

      {/* Main architectural tower / truss frame */}
      <path
        className="bp-stroke bp-stroke--primary"
        d="M 180 680 L 420 160 L 660 160 L 900 680"
        fill="none"
      />
      <path
        className="bp-stroke bp-stroke--primary"
        d="M 780 680 L 980 220 L 1220 220 L 1360 680"
        fill="none"
      />

      {/* Structural cross-beams & diagonals */}
      <line className="bp-stroke bp-stroke--accent" x1="270" y1="485" x2="810" y2="485" />
      <line className="bp-stroke bp-stroke--accent" x1="345" y1="322" x2="735" y2="322" />
      <line className="bp-stroke bp-stroke--subtle" x1="420" y1="160" x2="810" y2="485" />
      <line className="bp-stroke bp-stroke--subtle" x1="660" y1="160" x2="270" y2="485" />

      {/* Secondary right-wing trusses */}
      <line className="bp-stroke bp-stroke--accent" x1="860" y1="496" x2="1305" y2="496" />
      <line className="bp-stroke bp-stroke--subtle" x1="980" y1="220" x2="1305" y2="496" />
      <line className="bp-stroke bp-stroke--subtle" x1="1220" y1="220" x2="860" y2="496" />

      {/* Sweeping architectural arc */}
      <path
        className="bp-stroke bp-stroke--accent"
        d="M 120 680 Q 720 40 1320 680"
        fill="none"
      />

      {/* Intersection nodes */}
      <circle className="bp-node" cx="420" cy="160" r="4.5" />
      <circle className="bp-node" cx="660" cy="160" r="4.5" />
      <circle className="bp-node" cx="270" cy="485" r="4" />
      <circle className="bp-node" cx="810" cy="485" r="4" />
      <circle className="bp-node" cx="980" cy="220" r="4.5" />
      <circle className="bp-node" cx="1220" cy="220" r="4.5" />
      <circle className="bp-node" cx="540" cy="322" r="5" />
    </svg>
  );
}
