import { Mail, MapPin, UserRound } from 'lucide-react';
import { PrimaryButton } from '@/components/Buttons/PrimaryButton';
import { SITE_CONFIG } from '@/data/siteConfig';
import { CONTACT_CONFIG } from '@/data/contactConfig';
import './ContactSection.css';

export function ContactSection() {
  return (
    <section
      id="contact"
      className="contact-section"
      aria-label="Contact and registration"
    >
      <div className="container contact-section__container">
        <header className="contact-section__header">
          <p className="contact-section__eyebrow">CALL THE ORGANIZERS</p>
          <h2 className="contact-section__title">Get in <span>touch.</span></h2>
        </header>

        <div className="contact-grid">
          <article className="contact-card contact-card--venue">
            <div className="contact-card__topline">
              <span className="contact-card__label">VENUE</span>
              <MapPin size={18} className="contact-card__icon" aria-hidden="true" />
            </div>
            <h3 className="contact-card__value">Rajalakshmi Engineering College</h3>
            <p className="contact-card__detail">Chennai, Tamil Nadu, India</p>
          </article>

          {CONTACT_CONFIG.email && (
            <article className="contact-card contact-card--email">
              <div className="contact-card__topline">
                <span className="contact-card__label">EMAIL</span>
                <Mail size={18} className="contact-card__icon" aria-hidden="true" />
              </div>
              <a
                href={`mailto:${CONTACT_CONFIG.email}`}
                className="contact-card__value contact-card__link"
              >
                {CONTACT_CONFIG.email}
              </a>
              <p className="contact-card__detail">Send us your questions</p>
            </article>
          )}

          <article className="contact-card contact-card--lead">
            <div className="contact-card__topline">
              <span className="contact-card__label">ORGANIZING LEAD</span>
              <UserRound size={18} className="contact-card__icon" aria-hidden="true" />
            </div>
            <h3 className="contact-card__value">Dharshini</h3>
            <a className="contact-card__phone" href="tel:+918925765198">+91 8925765198</a>
          </article>

          <article className="contact-card contact-card--lead">
            <div className="contact-card__topline">
              <span className="contact-card__label">ORGANIZING LEAD</span>
              <UserRound size={18} className="contact-card__icon" aria-hidden="true" />
            </div>
            <h3 className="contact-card__value">Niveditha</h3>
            <a className="contact-card__phone" href="tel:+916374185608">+91 6374185608</a>
          </article>
        </div>

        <div className="contact-section__action">
          <PrimaryButton label="Register Now" href={SITE_CONFIG.registerUrl} />
        </div>

        <div className="contact-watermark" aria-hidden="true">
          TIFORGE 2.0
        </div>
      </div>
    </section>
  );
}
