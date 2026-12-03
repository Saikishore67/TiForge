import { ArrowUpRight } from 'lucide-react';
import type { Track } from '@/types';
import { TrackIcon } from './TrackIcon';
import './ProblemCard.css';

interface ProblemCardProps {
  track: Track;
  onSelect: (track: Track, triggerEl: HTMLButtonElement) => void;
  innerRef?: (el: HTMLElement | null) => void;
}

export function ProblemCard({ track, onSelect, innerRef }: ProblemCardProps) {
  return (
    <article ref={innerRef} className="problem-card">
      <div className="problem-card__top">
        <div className="problem-card__header">
          <div className="problem-card__track-meta">
            <span className="problem-card__number">TRACK {track.number}</span>
            {track.challengeCount !== undefined && (
              <span className="problem-card__count">
                {track.challengeCount} {track.challengeCount === 1 ? 'Challenge' : 'Challenges'}
              </span>
            )}
          </div>

          <div className="problem-card__icon-box">
            <TrackIcon trackId={track.id} />
          </div>
        </div>

        <h3 className="problem-card__title">{track.title}</h3>
        <p className="problem-card__description">{track.description}</p>
      </div>

      <div className="problem-card__footer">
        <button
          type="button"
          className="problem-card__cta"
          onClick={(event) => onSelect(track, event.currentTarget)}
          aria-label={`View problem statements for Track ${track.number}: ${track.title}`}
        >
          <span>View Problem Statements</span>
          <ArrowUpRight size={15} className="problem-card__cta-icon" aria-hidden="true" />
        </button>
      </div>
    </article>
  );
}
