import { useEffect, useId, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ExternalLink, X } from 'lucide-react';
import { PrimaryButton } from '@/components/Buttons/PrimaryButton';
import { SecondaryButton } from '@/components/Buttons/SecondaryButton';
import { SITE_CONFIG } from '@/data/siteConfig';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';
import type { ProblemStatement, Track } from '@/types';
import './ProblemModal.css';

interface ProblemModalProps {
  track: Track | null;
  statements: ProblemStatement[];
  onClose: () => void;
}

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function ProblemModal({ track, statements, onClose }: ProblemModalProps) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const titleId = useId();
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const [selectedIndex, setSelectedIndex] = useState(0);

  const isOpen = track !== null && statements.length > 0;
  const activeStatement = statements[selectedIndex] ?? statements[0];

  // Lock background scroll and manage keyboard Escape + focus trap while open
  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    // Move initial focus to close button
    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 20);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key === 'Tab' && dialogRef.current) {
        const focusable = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)
        );
        if (focusable.length === 0) return;

        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && track && activeStatement && (
        <motion.div
          className="problem-modal-backdrop"
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0 }}
          transition={{ duration: prefersReducedMotion ? 0.01 : 0.22 }}
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              onClose();
            }
          }}
        >
          <motion.div
            ref={dialogRef}
            className="problem-modal"
            data-lenis-prevent
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            initial={
              prefersReducedMotion
                ? { opacity: 1, scale: 1 }
                : { opacity: 0, scale: 0.96, y: 14 }
            }
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, scale: 0.97, y: 10 }
            }
            transition={{ duration: prefersReducedMotion ? 0.01 : 0.28, ease: [0.22, 1, 0.36, 1] }}
          >
            <header className="problem-modal__header">
              <div className="problem-modal__header-meta">
                <span className="problem-modal__eyebrow">
                  TRACK {track.number} // {track.title}
                </span>
                <div className="problem-modal__id-row">
                  <span className="problem-modal__id-badge">{activeStatement.id}</span>
                  {activeStatement.partnerAttribution && (
                    <span className="problem-modal__partner">
                      Partner: {activeStatement.partnerAttribution}
                    </span>
                  )}
                </div>
              </div>

              <button
                ref={closeButtonRef}
                type="button"
                className="problem-modal__close"
                onClick={onClose}
                aria-label="Close problem statement modal"
              >
                <X size={20} aria-hidden="true" />
              </button>
            </header>

            {statements.length > 1 && (
              <div className="problem-modal__tabs" role="tablist" aria-label="Track problem statements">
                {statements.map((stmt, idx) => (
                  <button
                    key={stmt.id}
                    type="button"
                    role="tab"
                    aria-selected={idx === selectedIndex}
                    className={`problem-modal__tab ${
                      idx === selectedIndex ? 'problem-modal__tab--active' : ''
                    }`}
                    onClick={() => setSelectedIndex(idx)}
                  >
                    {stmt.id}
                  </button>
                ))}
              </div>
            )}

            <div className="problem-modal__body">
              <h3 id={titleId} className="problem-modal__title">
                {activeStatement.title}
              </h3>

              <p className="problem-modal__summary">{activeStatement.summary}</p>

              <div className="problem-modal__section">
                <span className="problem-modal__section-label">Problem Description</span>
                <p className="problem-modal__text">{activeStatement.description}</p>
              </div>

              {activeStatement.context && (
                <div className="problem-modal__section">
                  <span className="problem-modal__section-label">Context &amp; Background</span>
                  <p className="problem-modal__text">{activeStatement.context}</p>
                </div>
              )}

              {activeStatement.expectedOutcome && (
                <div className="problem-modal__section">
                  <span className="problem-modal__section-label">Expected Outcome</span>
                  <p className="problem-modal__text">{activeStatement.expectedOutcome}</p>
                </div>
              )}

              {activeStatement.constraints && activeStatement.constraints.length > 0 && (
                <div className="problem-modal__section">
                  <span className="problem-modal__section-label">Constraints &amp; Requirements</span>
                  <ul className="problem-modal__list">
                    {activeStatement.constraints.map((item, idx) => (
                      <li key={idx} className="problem-modal__list-item">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {activeStatement.resources && activeStatement.resources.length > 0 && (
                <div className="problem-modal__section">
                  <span className="problem-modal__section-label">Resources</span>
                  <div className="problem-modal__resources">
                    {activeStatement.resources.map((res) => (
                      <a
                        key={res.label}
                        href={res.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="problem-modal__resource-link"
                      >
                        <span>{res.label}</span>
                        <ExternalLink size={13} aria-hidden="true" />
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <footer className="problem-modal__footer">
              <SecondaryButton label="Close" compact onClick={onClose} />
              <PrimaryButton
                label="Register for Track"
                href={SITE_CONFIG.registerUrl}
                compact
                onClick={onClose}
              />
            </footer>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
