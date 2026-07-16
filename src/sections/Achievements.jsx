import Reveal from '../components/Reveal';
import { portfolioData } from '../data/portfolio.js';
import { Award } from 'lucide-react';

function IconBadge({ children }) {
  return (
    <span className="ic" style={{ width: 42, height: 42, display: 'grid', placeItems: 'center', borderRadius: 12, background: 'rgba(124,58,237,.14)', color: 'var(--accent-2)' }}>
      {children}
    </span>
  );
}

export default function Achievements() {
  const { achievements } = portfolioData;
  return (
    <section id="achievements" className="section-pad">
      <div className="container-x">
        <Reveal>
          <span className="section-eyebrow">Achievements</span>
          <h2 className="section-title">Milestones</h2>
        </Reveal>
        <div className="card-grid cols-3">
          {achievements.map((a, i) => (
            <Reveal key={i} delay={i * 0.06}>
              <div className="glass-card mini-card" data-cursor="hover">
                <IconBadge><Award className="w-5 h-5" /></IconBadge>
                <h4 style={{ marginTop: '.8rem' }}>{a.title}</h4>
                <p>{a.detail}</p>
                <div className="meta">{a.year}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
