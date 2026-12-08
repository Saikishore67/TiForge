import { useCallback, useMemo, useRef, useState } from 'react';
import { ProblemCard } from '@/components/ProblemCard/ProblemCard';
import { ProblemModal } from '@/components/ProblemModal/ProblemModal';
import { PROBLEM_STATEMENTS, TRACKS } from '@/data/problemStatements';
import { useSectionReveal } from '@/hooks/useSectionReveal';
import type { Track } from '@/types';
import { BlueprintWireframe } from '@/components/BlueprintWireframe/BlueprintWireframe';
import './ProblemStatementsSection.css';

export function ProblemStatementsSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const revealRefs = useRef<(HTMLElement | null)[]>([]);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);
  const [selectedTrack, setSelectedTrack] = useState<Track | null>(null);

  const setRevealRef = (index: number) => (el: HTMLElement | null) => {
    revealRefs.current[index] = el;
  };

  useSectionReveal(sectionRef, revealRefs, { start: 'top 76%', end: 'top 30%' });

  const handleSelectTrack = useCallback((track: Track, triggerEl: HTMLButtonElement) => {
    lastTriggerRef.current = triggerEl;
    setSelectedTrack(track);
  }, []);

  const handleCloseModal = useCallback(() => {
    setSelectedTrack(null);
    const trigger = lastTriggerRef.current;
    if (trigger) {
      window.requestAnimationFrame(() => {
        trigger.focus();
      });
    }
  }, []);

  const trackStatements = useMemo(() => {
    if (!selectedTrack) return [];
    return PROBLEM_STATEMENTS.filter((stmt) => stmt.trackId === selectedTrack.id);
  }, [selectedTrack]);

  return (
    <section
      id="problem-statements"
      ref={sectionRef}
      className="problems-section"
      aria-label="Problem Statements and Competition Tracks"
    >
      <BlueprintWireframe variant="problems" />
      <div className="problems-section__grid-lines" aria-hidden="true">
        <span className="problems-section__grid-line" />
        <span className="problems-section__grid-line" />
        <span className="problems-section__grid-line" />
        <span className="problems-section__grid-line" />
      </div>

      <div className="container problems-section__inner">
        <header ref={setRevealRef(0)} className="problems-section__header">
          <div className="problems-section__title-group">
            <div className="problems-section__eyebrow text-eyebrow">
              <span className="problems-section__eyebrow-rule" aria-hidden="true" />
              <span>04 / PROBLEM STATEMENTS</span>
            </div>
            <h2 className="problems-section__title">
              Six Tracks. <span className="problems-section__title-accent">Real Challenges.</span>
            </h2>
          </div>

          <p className="problems-section__lead">
            Choose a competition track to inspect the full challenge scope, expected outcomes,
            and engineering constraints.
          </p>
        </header>

        <div className="problems-grid">
          {TRACKS.map((track, index) => (
            <ProblemCard
              key={track.id}
              track={track}
              onSelect={handleSelectTrack}
              innerRef={setRevealRef(index + 1)}
            />
          ))}
        </div>
      </div>

      <ProblemModal
        key={selectedTrack?.id ?? 'closed'}
        track={selectedTrack}
        statements={trackStatements}
        onClose={handleCloseModal}
      />
    </section>
  );
}
