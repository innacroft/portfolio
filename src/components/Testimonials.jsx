import { ArrowUpRight } from 'lucide-react'
import Reveal from './Reveal.jsx'
import { TONES } from './Cases.jsx'
import { profile, testimonials } from '../data/cv.js'
import { useI18n } from '../i18n/index.jsx'
import { ui } from '../i18n/ui.js'

export default function Testimonials() {
  const { t } = useI18n()
  const translated = t(ui.testimonials.translated)

  return (
    <section id="testimonials">
      <div className="container">
        <Reveal>
          <span className="eyebrow">{t(ui.testimonials.eyebrow)}</span>
          <h2 className="section-title">
            {t(ui.testimonials.titleA)} <span className="gradient-text">{t(ui.testimonials.titleB)}</span>
          </h2>
          <p className="section-lead">{t(ui.testimonials.lead)}</p>
        </Reveal>

        <div className="cases">
          {testimonials.map((q, i) => (
            <Reveal key={q.author} delay={i * 0.08}>
              <figure className="case" style={{ '--tone': TONES[q.tone] }}>
                <blockquote className="quote">
                  “{t(q.quote)}”
                </blockquote>
                <figcaption className="quote__author">
                  <b>{q.author}</b>
                  <span>{q.role}</span>
                  <span>{t(ui.testimonials.relation)}</span>
                  {translated && <span>{translated}</span>}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>

        <a
          className="btn btn--ghost quotes__more"
          href={`${profile.linkedin}details/recommendations/`}
          target="_blank"
          rel="noreferrer"
        >
          {t(ui.testimonials.readAll)} <ArrowUpRight size={16} />
        </a>
      </div>
    </section>
  )
}
