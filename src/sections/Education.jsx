import Reveal from '../components/Reveal';
import { portfolioData } from '../data/portfolio.js';
import { GraduationCap } from 'lucide-react';

export default function Education() {
  const { education } = portfolioData;

  return (
    <section id="education" className="section-pad">
      <div className="container-x">
        <Reveal>
          <span className="section-eyebrow">Education</span>
          <h2 className="section-title">Academic foundation</h2>
        </Reveal>
        <div className="card-grid cols-2">
          {education.map((e, i) => (
            <Reveal key={i} delay={i * 0.08}>
              <div className="glass-card mini-card" data-cursor="hover">
                <div style={{ display: 'flex', gap: '.8rem', alignItems: 'center', marginBottom: '.6rem' }}>
                  <span className="ic" style={{ width: 40, height: 40, display: 'grid', placeItems: 'center', borderRadius: 10, background: 'rgba(124,58,237,.14)', color: 'var(--accent-2)' }}>
                    <GraduationCap className="w-5 h-5" />
                  </span>
                  <h4 style={{ margin: 0 }}>{e.degree}</h4>
                </div>
                <p>{e.school}</p>
                <div className="meta">{e.period} · {e.detail}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
