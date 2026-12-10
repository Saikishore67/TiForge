import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react';
import { ReactLenis } from 'lenis/react';
import { Preloader } from '@/components/Preloader/Preloader';
import './App.css';

const loadBlueprintEffects = () => import('@/components/BlueprintEffects/BlueprintEffects');
const loadNavbar = () => import('@/components/Navbar/Navbar');
const loadHeroSection = () => import('@/sections/HeroSection');
const loadAboutSection = () => import('@/sections/AboutSection');
const loadProblemStatementsSection = () => import('@/sections/ProblemStatementsSection');
const loadEventTimelineSection = () => import('@/sections/EventTimelineSection');
const loadGallerySection = () => import('@/sections/GallerySection/GallerySection');
const loadCommunitiesSection = () => import('@/sections/CommunitiesSection/CommunitiesSection');
const loadFAQSection = () => import('@/sections/FAQSection/FAQSection');
const loadCollaborationSection = () => import('@/sections/CollaborationSection/CollaborationSection');
const loadContactSection = () => import('@/sections/ContactSection/ContactSection');

const BlueprintEffects = lazy(() => loadBlueprintEffects().then(module => ({ default: module.BlueprintEffects })));
const Navbar = lazy(() => loadNavbar().then(module => ({ default: module.Navbar })));
const HeroSection = lazy(() => loadHeroSection().then(module => ({ default: module.HeroSection })));
const AboutSection = lazy(() => loadAboutSection().then(module => ({ default: module.AboutSection })));
const ProblemStatementsSection = lazy(() => loadProblemStatementsSection().then(module => ({ default: module.ProblemStatementsSection })));
const EventTimelineSection = lazy(() => loadEventTimelineSection().then(module => ({ default: module.EventTimelineSection })));
const GallerySection = lazy(() => loadGallerySection().then(module => ({ default: module.GallerySection })));
const CommunitiesSection = lazy(() => loadCommunitiesSection().then(module => ({ default: module.CommunitiesSection })));
const FAQSection = lazy(() => loadFAQSection().then(module => ({ default: module.FAQSection })));
const CollaborationSection = lazy(() => loadCollaborationSection().then(module => ({ default: module.CollaborationSection })));
const ContactSection = lazy(() => loadContactSection().then(module => ({ default: module.ContactSection })));

const preloadSiteModules = () =>
  Promise.all([
    loadBlueprintEffects(),
    loadNavbar(),
    loadHeroSection(),
    loadAboutSection(),
    loadProblemStatementsSection(),
    loadEventTimelineSection(),
    loadGallerySection(),
    loadCommunitiesSection(),
    loadFAQSection(),
    loadCollaborationSection(),
    loadContactSection(),
  ]).then(() => undefined);

function App() {
  const [hasEntered, setHasEntered] = useState(false);
  const [showPreloader, setShowPreloader] = useState(true);
  const siteModulesReady = useRef<Promise<void>>(Promise.resolve());

  useEffect(() => {
    siteModulesReady.current = preloadSiteModules().catch(() => undefined);
  }, []);

  const enterSite = useCallback(async () => {
    await siteModulesReady.current;
    setHasEntered(true);
  }, []);

  return (
    <>
      <ReactLenis
        root
        options={{
          autoRaf: true,
          anchors: true,
          smoothWheel: true,
          lerp: 0.08,
          allowNestedScroll: true,
          respectReducedMotion: true,
        }}
      />
      <div className="app-shell">
        {hasEntered && (
          <Suspense fallback={null}>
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
              <CollaborationSection />
              <ContactSection />
            </main>
          </Suspense>
        )}
        {showPreloader && (
          <Preloader
            onEnter={enterSite}
            onComplete={() => setShowPreloader(false)}
          />
        )}
      </div>
    </>
  );
}

export default App;
