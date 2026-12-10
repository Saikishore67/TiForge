import './CollaborationSection.css';

export function CollaborationSection() {
  return (
    <section
      className="collaboration-strip"
      aria-label="DVS and Google Developer Groups on Campus collaboration"
    >
      <div className="container collaboration-strip__inner">
        <img
          className="collaboration-strip__logo"
          src="/assets/collaboration/dvs.png"
          alt="DVS — Code. Coffee. Repeat."
          loading="lazy"
          decoding="async"
        />
        <span className="collaboration-strip__separator" aria-hidden="true">
          ×
        </span>
        <img
          className="collaboration-strip__logo"
          src="/assets/collaboration/google-developer-groups.png"
          alt="Google Developer Groups on Campus"
          loading="lazy"
          decoding="async"
        />
      </div>
    </section>
  );
}
