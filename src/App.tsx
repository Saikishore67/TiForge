import { useState } from 'react';
import { BlueprintEffects } from '@/components/BlueprintEffects/BlueprintEffects';
import { Navbar } from '@/components/Navbar/Navbar';
import { AboutSection } from '@/sections/AboutSection';
import { CommunitiesSection } from '@/sections/CommunitiesSection/CommunitiesSection';
import { EventTimelineSection } from '@/sections/EventTimelineSection';
import { ContactSection } from '@/sections/ContactSection/ContactSection';
import { FAQSection } from '@/sections/FAQSection/FAQSection';
import { GallerySection } from '@/sections/GallerySection/GallerySection';
import { HeroSection } from '@/sections/HeroSection';
import { ProblemStatementsSection } from '@/sections/ProblemStatementsSection';
import { Preloader } from '@/components/Preloader/Preloader';
import './App.css';

function App() {
  const [hasEntered, setHasEntered] = useState(false);
  const [showPreloader, setShowPreloader] = useState(true);

  return (
    <div className="app-shell">
      {hasEntered && (
        <>
          <BlueprintEffects />
          <Navbar />
          <main>
            <HeroSection introComplete />
            <AboutSection />
            <ProblemStatementsSection />
            <EventTimelineSection />
            <GallerySection />
            <CommunitiesSection />
            <FAQSection />
            <ContactSection />
          </main>
        </>
      )}
      {showPreloader && (
        <Preloader
          onEnter={() => setHasEntered(true)}
          onComplete={() => setShowPreloader(false)}
        />
      )}
    </div>
  );
}

export default App;
