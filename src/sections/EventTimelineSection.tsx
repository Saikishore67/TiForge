import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SCHEDULE } from '@/data/schedule';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';
import './EventTimelineSection.css';

gsap.registerPlugin(ScrollTrigger);

export function EventTimelineSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const beamRef = useRef<HTMLDivElement | null>(null);
  const itemRefs = useRef<(HTMLLIElement | null)[]>([]);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const track = trackRef.current;
    const beam = beamRef.current;
    if (!track || !beam || prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        beam,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: track,
            start: 'top 72%',
            end: 'bottom 72%',
            scrub: 0.4,
          },
        }
      );

      itemRefs.current.forEach((item) => {
        if (!item) return;
        ScrollTrigger.create({
          trigger: item,
          start: 'top 74%',
          onEnter: () => item.classList.add('is-lit'),
          onLeaveBack: () => item.classList.remove('is-lit'),
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <section
      id="timeline"
      ref={sectionRef}
      className="event-timeline"
      aria-labelledby="event-timeline-title"
    >
      <div className="container event-timeline__inner">
        <header className="event-timeline__header">
          <div className="event-timeline__heading-group">
            <p className="event-timeline__eyebrow text-eyebrow">
              <span className="event-timeline__eyebrow-rule" aria-hidden="true" />
              <span>07 / MISSION TIMELINE</span>
            </p>
            <h2 id="event-timeline-title" className="event-timeline__title">
              Two Days. <span>One Build.</span>
            </h2>
          </div>
          <p className="event-timeline__lead">
            Jan 30 — 31, 2027 · All times IST (UTC+05:30).
          </p>
        </header>

        <div ref={trackRef} className="timeline-track">
          <div className="timeline-spine" aria-hidden="true">
            <div ref={beamRef} className="timeline-spine__beam" />
          </div>

          <ol className="timeline-list">
            {SCHEDULE.map((item, index) => {
              const side = index % 2 === 0 ? 'is-left' : 'is-right';
              return (
                <li
                  key={`${item.day}-${item.time}-${item.title}`}
                  ref={(el) => {
                    itemRefs.current[index] = el;
                  }}
                  className={`timeline-item ${side} ${prefersReducedMotion ? 'is-lit' : ''}`}
                >
                  <span className="timeline-node" aria-hidden="true">
                    <span className="timeline-node__core" />
                  </span>

                  <article className="timeline-card">
                    <div className="timeline-card__meta">
                      <span className="timeline-card__day">
                        DAY 0{item.day} · JAN {item.day === 1 ? '30' : '31'}
                      </span>
                      <time className="timeline-card__time">{item.time}</time>
                    </div>
                    <h3 className="timeline-card__title">{item.title}</h3>
                    {item.location && (
                      <p className="timeline-card__location">{item.location}</p>
                    )}
                  </article>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
