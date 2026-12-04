import { ArrowUpRight, Instagram, Linkedin, Youtube } from 'lucide-react';
import { CONTACT_CONFIG } from '@/data/contactConfig';
import { NAV_LINKS, SITE_CONFIG } from '@/data/siteConfig';
import './Footer.css';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="site-footer__main">
          <div className="site-footer__brand-block">
            <a className="site-footer__wordmark" href="#hero" aria-label="TiForge 2.0 home">
              <span className="site-footer__wordmark-main">TI<span>FORGE</span></span>
              <span className="site-footer__wordmark-version">2.0</span>
            </a>
            <p className="site-footer__tagline">RE:IMAGINE — {SITE_CONFIG.themeSubtitle}</p>
          </div>

          <nav className="site-footer__nav" aria-label="Footer navigation">
            <p className="site-footer__label">EXPLORE</p>
            {NAV_LINKS.map((link) => (
              <a key={link.id} href={link.href}>
                {link.label}<ArrowUpRight size={13} aria-hidden="true" />
              </a>
            ))}
          </nav>

          <div className="site-footer__event">
            <p className="site-footer__label">THE EVENT</p>
            <p>{SITE_CONFIG.dateLabel}</p>
            <p>{SITE_CONFIG.venueLabel}</p>
            <a className="site-footer__register" href={SITE_CONFIG.registerUrl}>
              REGISTER NOW <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          </div>

          <div className="site-footer__social">
            <p className="site-footer__label">FOLLOW THE BUILD</p>
            <div className="site-footer__social-links">
              {CONTACT_CONFIG.instagramUrl && (
                <a href={CONTACT_CONFIG.instagramUrl} target="_blank" rel="noreferrer" aria-label="Instagram">
                  <Instagram size={18} aria-hidden="true" />
                </a>
              )}
              {CONTACT_CONFIG.linkedinUrl && (
                <a href={CONTACT_CONFIG.linkedinUrl} target="_blank" rel="noreferrer" aria-label="LinkedIn">
                  <Linkedin size={18} aria-hidden="true" />
                </a>
              )}
              {CONTACT_CONFIG.youtubeUrl && (
                <a href={CONTACT_CONFIG.youtubeUrl} target="_blank" rel="noreferrer" aria-label="YouTube">
                  <Youtube size={18} aria-hidden="true" />
                </a>
              )}
              {!CONTACT_CONFIG.instagramUrl && !CONTACT_CONFIG.linkedinUrl && !CONTACT_CONFIG.youtubeUrl && (
                <span className="site-footer__social-pending">SOCIAL LINKS COMING SOON</span>
              )}
            </div>
          </div>
        </div>

        <div className="site-footer__bottom">
          <span>© {year} TIFORGE 2.0 · ALL RIGHTS RESERVED.</span>
          <span className="site-footer__credit">ENGINEER A BETTER TOMORROW.</span>
          <a href="#hero" className="site-footer__top">BACK TO TOP <span aria-hidden="true">↑</span></a>
        </div>
      </div>
    </footer>
  );
}
