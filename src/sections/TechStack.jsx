import Reveal from '../components/Reveal';
import { portfolioData } from '../data/portfolio.js';

export default function TechStack() {
  const { techStack } = portfolioData;

  // Group by category for a cleaner layout
  const groups = techStack.reduce((acc, t) => {
    (acc[t.group] = acc[t.group] || []).push(t);
    return acc;
  }, {});

  return (
    <section id="tech" className="section-pad fade-top">
      <div className="container-x">
        <Reveal>
          <span className="section-eyebrow">Tech Stack</span>
          <h2 className="section-title">Tools of the trade</h2>
          <p className="section-lead">
            Comfortable across the stack — from interface to infrastructure.
          </p>
        </Reveal>

        <div className="card-grid cols-3" style={{ marginTop: '2.5rem' }}>
          {Object.entries(groups).map(([group, items], gi) => (
            <Reveal key={group} delay={gi * 0.06}>
              <div className="glass-card mini-card" data-cursor="hover">
                <h4>{group}</h4>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '.5rem', marginTop: '.8rem' }}>
                  {items.map((it) => (
                    <span
                      key={it.name}
                      style={{
                        fontSize: '.78rem',
                        padding: '.35rem .8rem',
                        borderRadius: 999,
                        background: 'rgba(34,211,238,.10)',
                        border: '1px solid rgba(34,211,238,.25)',
                        color: '#e6e6f0',
                      }}
                    >
                      {it.name}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
