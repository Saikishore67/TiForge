import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { PrimaryButton } from '@/components/Buttons/PrimaryButton';
import GooeyNav from '@/components/GooeyNav/GooeyNav';
import { NAV_LINKS, SITE_CONFIG } from '@/data/siteConfig';
import './Navbar.css';

const gooeyNavItems = [
  { label: 'Home', href: '#hero' },
  ...NAV_LINKS.map((link) => ({ label: link.label, href: link.href })),
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 48);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const sectionIds = ['hero', ...NAV_LINKS.map((link) => link.id)];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: '-40% 0px -45% 0px', threshold: 0 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  const handleNavClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <>
      <header className={`navbar ${isScrolled ? 'navbar--scrolled' : ''}`}>
        <div className="container navbar__inner">
          <a
            href="#hero"
            className="navbar__brand"
            aria-label={`${SITE_CONFIG.eventName} — Back to top`}
            onClick={handleNavClick}
          >
            <img
              src="/assets/tiforge-logo.png"
              alt="TiForge 2.0"
              className="navbar__logo"
              width={190}
              height={190}
              loading="eager"
              fetchPriority="high"
              decoding="async"
            />
          </a>

          <div className="navbar__desktop-nav">
            <GooeyNav
              items={gooeyNavItems}
              activeIndex={Math.max(0, NAV_LINKS.findIndex((link) => link.id === activeSection) + 1)}
              onChange={(_, item) => setActiveSection(item.href?.slice(1) ?? '')}
              theme="dark"
              color="#FF6333"
              activeTextColor="#090B0E"
              size="md"
              frame={false}
              particleCount={15}
              spread={56}
              animationTime={600}
              timeVariance={300}
              gooeyness={0.5}
              wobble={0.5}
              hoverEffect
              className="navbar__gooey-nav"
            />
          </div>

          <div className="navbar__actions">
            <PrimaryButton
              label="Register"
              href={SITE_CONFIG.registerUrl}
              compact
              className="navbar__desktop-cta"
            />
            <button
              type="button"
              className="navbar__menu-toggle"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav-drawer"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
            >
              {mobileMenuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
            </button>
          </div>
        </div>
      </header>

      {mobileMenuOpen && (
        <>
          <div
            className="navbar__mobile-backdrop"
            aria-hidden="true"
            onClick={() => setMobileMenuOpen(false)}
          />
          <nav
            id="mobile-nav-drawer"
            className="navbar__mobile-drawer"
            aria-label="Mobile navigation"
          >
            <ul className="navbar__mobile-list">
              {NAV_LINKS.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <li key={link.id}>
                    <a
                      href={link.href}
                      className={`navbar__mobile-link ${isActive ? 'navbar__mobile-link--active' : ''}`}
                      onClick={handleNavClick}
                    >
                      <span>{link.label}</span>
                      <span className="text-meta">{isActive ? 'ACTIVE' : ''}</span>
                    </a>
                  </li>
                );
              })}
            </ul>
            <PrimaryButton
              label="Register Now"
              href={SITE_CONFIG.registerUrl}
              className="navbar__mobile-cta"
              onClick={handleNavClick}
            />
          </nav>
        </>
      )}
    </>
  );
}
