import { motion } from 'framer-motion';
import Reveal from '../components/Reveal';
import { portfolioData } from '../data/portfolio.js';

export default function About() {
  const { profile, skills } = portfolioData;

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
              <h3 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: '1.4rem' }}>Skill Proficiency</h3>
              {skills.map((s, i) => (
                <div className="skill-row" key={s.name}>
                  <div className="skill-head">
                    <span>{s.name}</span>
                    <span style={{ color: 'var(--muted)' }}>{s.level}%</span>
                  </div>
                  <div className="skill-bar">
                    <motion.div
                      className="skill-fill"
                      initial={{ width: 0 }}
                      whileInView={{ width: `${s.level}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.1, delay: i * 0.05, ease: [0.22, 1, 0.36, 1] }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
