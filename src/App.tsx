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
import './App.css';

function App() {
  const [, setHeroRevealed] = useState(false);

  return (
    <div className="app-shell">
      <BlueprintEffects />
      <Navbar />

      <main>
        <HeroSection
          introComplete={true}
          onRevealComplete={() => setHeroRevealed(true)}
        />
        <AboutSection />
        <ProblemStatementsSection />

        <EventTimelineSection />

        <GallerySection />

        <CommunitiesSection />

        <FAQSection />
        <ContactSection />
      </main>
    </div>
  );
}

export default App;
