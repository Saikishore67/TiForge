import { useId, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Minus, Plus } from 'lucide-react';
import { FAQ_ITEMS } from '@/data/faqs';
import './FAQSection.css';

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const prefersReducedMotion = useReducedMotion();
  const sectionId = useId();

  return (
    <section id="faqs" className="faq-section" aria-labelledby={`${sectionId}-title`}>
      <div className="faq-section__texture" aria-hidden="true" />

      <div className="container faq-section__layout">
        <header className="faq-section__intro">
          <p className="text-eyebrow faq-section__eyebrow">
            <span className="faq-section__eyebrow-line" aria-hidden="true" />
            10 / FREQUENTLY ASKED QUESTIONS
          </p>

          <h2 id={`${sectionId}-title`} className="faq-section__title">
            GOT<br /><span>QUESTIONS?</span>
          </h2>

          <p className="faq-section__subtitle">HERE&apos;S WHAT YOU NEED TO KNOW.</p>
          <p className="faq-section__description">
            Everything you need to know before you step into TiForge 2.0. Still unsure about something?{' '}
            <a href="#contact">Reach out to the organising team.</a>
          </p>

          <div className="faq-section__index" aria-hidden="true">
            <span>TF / 02</span>
            <span>INFORMATION DESK</span>
          </div>
        </header>

        <div className="faq-list">
          {FAQ_ITEMS.slice(0, 4).map((item, index) => {
            const isOpen = openIndex === index;
            const questionId = `${sectionId}-question-${index}`;
            const answerId = `${sectionId}-answer-${index}`;

            return (
              <motion.article
                key={item.question}
                className={`faq-item ${isOpen ? 'is-open' : ''}`}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: prefersReducedMotion ? 0 : 0.45,
                  delay: prefersReducedMotion ? 0 : Math.min(index * 0.045, 0.25),
                }}
              >
                <button
                  id={questionId}
                  className="faq-item__trigger"
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={answerId}
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                >
                  <span className="faq-item__number">{String(index + 1).padStart(2, '0')}</span>
                  <span className="faq-item__question">{item.question}</span>
                  <span className="faq-item__icon" aria-hidden="true">
                    {isOpen ? <Minus size={18} /> : <Plus size={18} />}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={answerId}
                      className="faq-item__answer-wrap"
                      role="region"
                      aria-labelledby={questionId}
                      initial={prefersReducedMotion ? false : { height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={prefersReducedMotion ? undefined : { height: 0, opacity: 0 }}
                      transition={{
                        duration: prefersReducedMotion ? 0 : 0.28,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                    >
                      <div className="faq-item__answer">
                        {item.answer}
                        {item.needsConfirmation && (
                          <span className="faq-item__draft-note">
                            Organiser confirmation required before publishing.
                          </span>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
