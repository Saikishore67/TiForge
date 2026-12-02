import { useRef, useState } from 'react';
import { StickyCountdownStrip } from '@/components/Countdown/StickyCountdownStrip';
import { Navbar } from '@/components/Navbar/Navbar';
import { Preloader } from '@/components/Preloader/Preloader';
import { TapeDivider } from '@/components/TapeDivider/TapeDivider';
import { useSectionReveal } from '@/hooks/useSectionReveal';
import { AboutSection } from '@/sections/AboutSection';
import { CountdownSection } from '@/sections/CountdownSection';
import { HeroSection } from '@/sections/HeroSection';
import './App.css';

interface SectionPlaceholder {
  id: string;
  eyebrow: string;
  title: string;
  note: string;
}

const UPCOMING_SECTIONS: SectionPlaceholder[] = [
  {
    id: 'problem-statements',
    eyebrow: '04 / PROBLEM STATEMENTS',
    title: 'Competition Tracks',
    note: 'Placeholder anchor for Section 04 — Six official engineering tracks and challenge modals.',
  },
  {
    id: 'timeline',
    eyebrow: '07 / SCHEDULE',
    title: 'Event Timeline',
    note: 'Placeholder anchor for Section 07 — Day 01 & Day 02 hackathon schedule.',
  },
  {
    id: 'gallery',
    eyebrow: '08 / TIFORGE 1.0 GALLERY',
    title: 'The Journey So Far',
    note: 'Placeholder anchor for Section 08 — Curated TiForge 1.0 photography and lightbox.',
  },
  {
    id: 'contact',
    eyebrow: '11 / CONTACT & FOOTER',
    title: "Have a Question? Let's Talk.",
    note: 'Placeholder anchor for Section 11 — Organising team contact details and footer.',
  },
];

function PlaceholderSection({
  section,
  soft,
}: {
  section: SectionPlaceholder;
  soft: boolean;
}) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const revealRefs = useRef<(HTMLElement | null)[]>([]);

  const setRevealRef = (index: number) => (el: HTMLElement | null) => {
    revealRefs.current[index] = el;
  };

  useSectionReveal(sectionRef, revealRefs, { start: 'top 76%', end: 'top 34%' });

  return (
    <section
      id={section.id}
      ref={sectionRef}
      className={`placeholder-section ${soft ? 'placeholder-section--soft' : ''}`}
    >
      <div className="container placeholder-section__inner">
        <p ref={setRevealRef(0)} className="text-eyebrow">
          {section.eyebrow}
        </p>
        <h2 ref={setRevealRef(1)} className="text-heading placeholder-section__title">
          {section.title}
        </h2>
        <p ref={setRevealRef(2)} className="placeholder-section__note">
          {section.note}
        </p>
      </div>
    </section>
  );
}

function App() {
  const [introComplete, setIntroComplete] = useState(false);
  const [heroRevealed, setHeroRevealed] = useState(false);
  const countdownSectionRef = useRef<HTMLElement | null>(null);

  return (
    <div className="app-shell">
      {!introComplete && <Preloader onComplete={() => setIntroComplete(true)} />}

      <Navbar />
      <StickyCountdownStrip countdownSectionRef={countdownSectionRef} />

      <main>
        <HeroSection
          introComplete={introComplete}
          onRevealComplete={() => setHeroRevealed(true)}
        />
        <TapeDivider visible={heroRevealed} />
        <CountdownSection ref={countdownSectionRef} />
        <AboutSection />

        {UPCOMING_SECTIONS.map((section, index) => (
          <PlaceholderSection
            key={section.id}
            section={section}
            soft={index % 2 === 1}
          />
        ))}
      </main>
    </div>
  );
}

export default App;
