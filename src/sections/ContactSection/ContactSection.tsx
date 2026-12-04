import { ArrowDownRight, ArrowUpRight, Instagram, Mail, MapPin } from 'lucide-react';
import { CONTACT_CONFIG } from '@/data/contactConfig';
import { SITE_CONFIG } from '@/data/siteConfig';
import './ContactSection.css';

export function ContactSection() {
  const hasEmail = Boolean(CONTACT_CONFIG.email);
  const hasInstagram = Boolean(CONTACT_CONFIG.instagramUrl);
  const hasMap = Boolean(CONTACT_CONFIG.mapUrl);

  return (
    <section id="contact" className="contact-section" aria-labelledby="contact-title">
      <div className="contact-section__glow" aria-hidden="true" />

      <div className="container contact-section__inner">
        <div className="contact-section__topline">
          <p className="text-eyebrow">11 / GET IN TOUCH</p>
          <span className="contact-section__status">
            <span className="contact-section__status-dot" aria-hidden="true" />
            THE FLOOR IS OPEN
          </span>
        </div>

        <div className="contact-section__main">
          <div className="contact-section__headline-wrap">
            <h2 id="contact-title" className="contact-section__title">
              HAVE A<br /><span>QUESTION?</span>
            </h2>
            <p className="contact-section__lead">
              Every great build starts with a conversation. Let&apos;s get yours started.
            </p>
          </div>

          <div className="contact-section__details">
            <p className="contact-section__details-label">REACH THE ORGANISING TEAM</p>

            {hasEmail ? (
              <a className="contact-link" href={`mailto:${CONTACT_CONFIG.email}`}>
                <span className="contact-link__icon"><Mail size={19} aria-hidden="true" /></span>
                <span className="contact-link__body">
                  <span className="contact-link__label">EMAIL US</span>
                  <span className="contact-link__value">{CONTACT_CONFIG.email}</span>
                </span>
                <ArrowUpRight className="contact-link__arrow" size={20} aria-hidden="true" />
              </a>
            ) : (
              <div className="contact-link contact-link--pending">
                <span className="contact-link__icon"><Mail size={19} aria-hidden="true" /></span>
                <span className="contact-link__body">
                  <span className="contact-link__label">EMAIL</span>
                  <span className="contact-link__value">Contact details will be announced</span>
                </span>
              </div>
            )}

            <div className="contact-link">
              <span className="contact-link__icon"><MapPin size={19} aria-hidden="true" /></span>
              <span className="contact-link__body">
                <span className="contact-link__label">VENUE</span>
                <span className="contact-link__value">{SITE_CONFIG.venueLabel}</span>
              </span>
              {hasMap && (
                <a
                  className="contact-link__arrow"
                  href={CONTACT_CONFIG.mapUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Open venue map"
                >
                  <ArrowUpRight size={20} aria-hidden="true" />
                </a>
              )}
            </div>

            {hasInstagram && (
              <a className="contact-link" href={CONTACT_CONFIG.instagramUrl} target="_blank" rel="noreferrer">
                <span className="contact-link__icon"><Instagram size={19} aria-hidden="true" /></span>
                <span className="contact-link__body">
                  <span className="contact-link__label">INSTAGRAM</span>
                  <span className="contact-link__value">Follow the journey</span>
                </span>
                <ArrowUpRight className="contact-link__arrow" size={20} aria-hidden="true" />
              </a>
            )}

            <div className="contact-section__cta-row">
              <a className="contact-primary-cta" href={SITE_CONFIG.registerUrl}>
                REGISTER FOR TIFORGE
                <ArrowUpRight size={18} aria-hidden="true" />
              </a>
              <span className="contact-section__cta-note">{SITE_CONFIG.dateLabel}</span>
            </div>
          </div>
        </div>

        <div className="contact-section__bottomline">
          <span>BUILT ON CURIOSITY. DRIVEN BY POSSIBILITY.</span>
          <a href="#hero" className="contact-backtop">
            BACK TO TOP <ArrowDownRight size={15} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
