import { Mail, MapPin } from 'lucide-react';
import { PrimaryButton } from '@/components/Buttons/PrimaryButton';
import { SITE_CONFIG } from '@/data/siteConfig';
import './ContactSection.css';

export function ContactSection() {
  return (
    <section
      id="contact"
      className="contact-section"
      aria-label="Contact and registration"
    >
      <div className="container contact-section__container">
        <div className="contact-bar">
          <div className="contact-bar__item">
            <MapPin size={16} className="contact-bar__icon" aria-hidden="true" />
            <div className="contact-bar__text">
              <span className="contact-bar__label">VENUE</span>
              <span className="contact-bar__value">
                RAJALAKSHMI ENGINEERING COLLEGE, CHENNAI
              </span>
            </div>
          </div>

          <div className="contact-bar__divider" aria-hidden="true" />

          <div className="contact-bar__item">
            <Mail size={16} className="contact-bar__icon" aria-hidden="true" />
            <div className="contact-bar__text">
              <span className="contact-bar__label">EMAIL</span>
              <a
                href={`mailto:${SITE_CONFIG.email ?? 'tiforge@rajalakshmi.edu.in'}`}
                className="contact-bar__value contact-bar__link"
              >
                {SITE_CONFIG.email ?? 'tiforge@rajalakshmi.edu.in'}
              </a>
            </div>
          </div>

          <div className="contact-bar__cta">
            <PrimaryButton
              label="Register Now"
              href={SITE_CONFIG.registerUrl}
            />
          </div>
        </div>

        <div className="contact-watermark" aria-hidden="true">
          TIFORGE 2.0
        </div>
      </div>
    </section>
  );
}
