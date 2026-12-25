import Reveal from '../components/Reveal';
import { portfolioData } from '../data/portfolio.js';

export default function About() {
  const { profile, skills } = portfolioData;

  const groupedSkills = skills.reduce((acc, s) => {
    (acc[s.category] = acc[s.category] || []).push(s.name);
    return acc;
  }, {});

  return (
    <section id="about" className="section-pad">
      <div className="container-x">
        <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0,1fr) minmax(0,1fr)', gap: '3rem', alignItems: 'start' }}>
          <Reveal>
            <span className="section-eyebrow">About Me</span>
            <h2 className="section-title">More than a frontend face</h2>
            {profile.bio.map((para, i) => (
              <p key={i} className="section-lead" style={{ marginBottom: '1rem' }}>
                {para}
              </p>
            ))}

            <div style={{ display: 'flex', gap: '2rem', marginTop: '1.5rem', flexWrap: 'wrap' }}>
              <div>
                <div style={{ fontWeight: 800, fontSize: '1.3rem', color: 'var(--accent-2)' }}>{profile.college}</div>
                <div style={{ color: 'var(--muted)', fontSize: '.85rem' }}>{profile.degree}</div>
              </div>
              <div>
                <div style={{ fontWeight: 800, fontSize: '1.3rem' }}>DOB</div>
                <div style={{ color: 'var(--muted)', fontSize: '.85rem' }}>
                  {new Date(profile.dob).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="glass-card" style={{ padding: '1.8rem' }}>
              <h3 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: '1.4rem' }}>Core Skills</h3>
              <div className="skill-groups">
                {Object.entries(groupedSkills).map(([category, items]) => (
                  <div className="skill-group" key={category}>
                    <div className="skill-cat">{category}</div>
                    <div className="skill-chips">
                      {items.map((name) => (
                        <span className="skill-chip" key={name}>
                          {name}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
