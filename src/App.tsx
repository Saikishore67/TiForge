import { useRef, useState } from 'react';
import { StickyCountdownStrip } from '@/components/Countdown/StickyCountdownStrip';
import { Footer } from '@/components/Footer/Footer';
import { Navbar } from '@/components/Navbar/Navbar';
import { Preloader } from '@/components/Preloader/Preloader';
import { TapeDivider } from '@/components/TapeDivider/TapeDivider';
import { AboutSection } from '@/sections/AboutSection';
import { CountdownSection } from '@/sections/CountdownSection';
import { EventTimelineSection } from '@/sections/EventTimelineSection';
import { ContactSection } from '@/sections/ContactSection/ContactSection';
import { FAQSection } from '@/sections/FAQSection/FAQSection';
import { GallerySection } from '@/sections/GallerySection/GallerySection';
import { HeroSection } from '@/sections/HeroSection';
import { ProblemStatementsSection } from '@/sections/ProblemStatementsSection';
import './App.css';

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
        <ProblemStatementsSection />

        <EventTimelineSection />

        <GallerySection />

        <FAQSection />
        <ContactSection />
      </main>

      <Footer />
    </div>
  );
}

export default App;
