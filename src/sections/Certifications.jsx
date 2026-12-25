import Reveal from '../components/Reveal';
import { portfolioData } from '../data/portfolio.js';
import { BadgeCheck, ExternalLink } from 'lucide-react';

export default function Certifications() {
  const { certifications } = portfolioData;

  return (
    <section id="certifications" className="section-pad">
      <div className="container-x">
        <Reveal>
          <span className="section-eyebrow">Certifications</span>
          <h2 className="section-title">Validated by the best</h2>
        </Reveal>
        <div className="card-grid cols-3">
          {certifications.map((c, i) => {
            const hasLink = c.credential && c.credential !== '#';
            const CardTag = hasLink ? 'a' : 'div';
            return (
              <Reveal key={i} delay={i * 0.05}>
                <CardTag
                  href={hasLink ? c.credential : undefined}
                  target={hasLink ? '_blank' : undefined}
                  rel={hasLink ? 'noreferrer' : undefined}
                  className="glass-card mini-card"
                  data-cursor={hasLink ? 'hover' : undefined}
                  style={{ textDecoration: 'none', color: 'inherit', display: 'block' }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <BadgeCheck className="w-6 h-6" style={{ color: 'var(--accent-2)' }} />
                    <span style={{ fontSize: '.75rem', color: 'var(--muted)' }}>{c.year}</span>
                  </div>
                  <h4 style={{ marginTop: '.8rem' }}>{c.title}</h4>
                  <p>{c.issuer}</p>
                  {hasLink && (
                    <div className="meta" style={{ display: 'flex', alignItems: 'center', gap: '.3rem' }}>
                      Verify <ExternalLink className="w-3 h-3" />
                    </div>
                  )}
                </CardTag>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
