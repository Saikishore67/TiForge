import { useRef, useState, type KeyboardEvent } from 'react';
import { SCHEDULE } from '@/data/schedule';
import { useSectionReveal } from '@/hooks/useSectionReveal';
import type { ScheduleItem } from '@/types';
import './EventTimelineSection.css';

const DAYS = [1, 2] as const;

export function EventTimelineSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const revealRefs = useRef<(HTMLElement | null)[]>([]);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [activeDay, setActiveDay] = useState<ScheduleItem['day']>(1);

  const setRevealRef = (index: number) => (element: HTMLElement | null) => {
    revealRefs.current[index] = element;
  };

  useSectionReveal(sectionRef, revealRefs, { start: 'top 76%', end: 'top 30%' });

  const handleTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    const currentIndex = DAYS.indexOf(activeDay);
    let nextIndex = currentIndex;

    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
      nextIndex = (currentIndex + 1) % DAYS.length;
    } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
      nextIndex = (currentIndex - 1 + DAYS.length) % DAYS.length;
    } else if (event.key === 'Home') {
      nextIndex = 0;
    } else if (event.key === 'End') {
      nextIndex = DAYS.length - 1;
    } else {
      return;
    }

    event.preventDefault();
    const nextDay = DAYS[nextIndex];
    setActiveDay(nextDay);
    tabRefs.current[nextIndex]?.focus();
  };

  const dayItems = SCHEDULE.filter((item) => item.day === activeDay);

  return (
    <section
      id="timeline"
      ref={sectionRef}
      className="event-timeline"
      aria-labelledby="event-timeline-title"
    >
      <div className="container event-timeline__inner">
        <header ref={setRevealRef(0)} className="event-timeline__header">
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
            From the opening briefing to the final showcase, see how the hackathon unfolds.
          </p>
        </header>

        <div className="event-timeline__schedule">
          <div className="event-timeline__day-bar">
            <div className="event-timeline__tabs" role="tablist" aria-label="Hackathon schedule">
              {DAYS.map((day, index) => (
                <button
                  key={day}
                  ref={(element) => { tabRefs.current[index] = element; }}
                  id={`timeline-day-${day}-tab`}
                  className={`event-timeline__tab ${activeDay === day ? 'is-active' : ''}`}
                  type="button"
                  role="tab"
                  aria-selected={activeDay === day}
                  aria-controls={`timeline-day-${day}-panel`}
                  tabIndex={activeDay === day ? 0 : -1}
                  onClick={() => setActiveDay(day)}
                  onKeyDown={handleTabKeyDown}
                >
                  <span className="event-timeline__tab-index">0{day}</span>
                  <span>Day {day}</span>
                  <span className="event-timeline__tab-date">JAN {day === 1 ? '30' : '31'}</span>
                </button>
              ))}
            </div>
            <span className="event-timeline__timezone">ALL TIMES IST · UTC+05:30</span>
          </div>

          <div
            key={activeDay}
            id={`timeline-day-${activeDay}-panel`}
            className="event-timeline__panel"
            role="tabpanel"
            aria-labelledby={`timeline-day-${activeDay}-tab`}
            tabIndex={0}
          >
            <ol className="event-timeline__list">
              {dayItems.map((item, index) => (
                <li
                  key={item.id}
                  ref={setRevealRef(index + 1)}
                  className={`event-timeline__item ${index === 0 ? 'is-key-event' : ''}`}
                  style={{ '--item-index': index } as React.CSSProperties}
                >
                  <time className="event-timeline__time">{item.time}</time>
                  <span className="event-timeline__marker" aria-hidden="true" />
                  <div className="event-timeline__event">
                    <h3>{item.title}</h3>
                    {item.description && <p>{item.description}</p>}
                    {item.location && <span className="event-timeline__location">{item.location}</span>}
                  </div>
                  <span className="event-timeline__sequence" aria-hidden="true">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </div>

        <p className="event-timeline__notice">
          <span aria-hidden="true">!</span>
          Illustrative schedule. Final timings and activities will be confirmed by the organisers.
        </p>
      </div>
    </section>
  );
}
