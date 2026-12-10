import { SCHEDULE } from '@/data/schedule';
import './EventTimelineSection.css';

export function EventTimelineSection() {
  return (
    <section
      id="timeline"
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

        <div className="timeline-track">
          <div className="timeline-spine" aria-hidden="true">
            <div className="timeline-spine__beam" />
          </div>

          <ol className="timeline-list">
            {SCHEDULE.map((item, index) => {
              const side = index % 2 === 0 ? 'is-left' : 'is-right';
              return (
                <li
                  key={`${item.day}-${item.time}-${item.title}`}
                  className={`timeline-item ${side} is-lit`}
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
