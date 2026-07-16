import Reveal from '../components/Reveal';
import { portfolioData } from '../data/portfolio.js';
import { Users } from 'lucide-react';

function IconBadge({ children }) {
  return (
    <span className="ic" style={{ width: 42, height: 42, display: 'grid', placeItems: 'center', borderRadius: 12, background: 'rgba(124,58,237,.14)', color: 'var(--accent-2)' }}>
      {children}
    </span>
  );
}

export default function Leadership() {
  const { leadership } = portfolioData;
  return (
    <section id="leadership" className="section-pad fade-top">
      <div className="container-x">
        <Reveal>
          <span className="section-eyebrow">Leadership</span>
          <h2 className="section-title">Beyond the code</h2>
        </Reveal>
        <div className="card-grid cols-3">
          {leadership.map((l, i) => (
            <Reveal key={i} delay={i * 0.08}>
              <div className="glass-card mini-card" data-cursor="hover">
                <IconBadge><Users className="w-5 h-5" /></IconBadge>
                <h4 style={{ marginTop: '.8rem' }}>{l.role}</h4>
                <p>{l.org}</p>
                <div className="meta">{l.period}</div>
                <p style={{ marginTop: '.6rem' }}>{l.detail}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
