import { motion } from 'framer-motion';
import { ExternalLink, Github } from 'lucide-react';
import Reveal from '../components/Reveal';
import { portfolioData } from '../data/portfolio.js';

export default function Projects() {
  const { projects } = portfolioData;

  return (
    <section id="projects" className="section-pad fade-top">
      <div className="container-x">
        <Reveal>
          <span className="section-eyebrow">Selected Work</span>
          <h2 className="section-title">Projects that ship &amp; scale</h2>
          <p className="section-lead">
            End-to-end builds across AI, web, and cloud — each one architected, not just styled.
          </p>
        </Reveal>

        <div className="project-grid">
          {projects.map((p, i) => (
            <Reveal key={p.id} delay={i * 0.06}>
              <motion.article
                className="glass-card project-card"
                data-cursor="hover"
                whileHover={{ y: -8 }}
              >
                <div className="project-cat">{p.category}</div>
                <h3 className="project-title">{p.title}</h3>
                <p className="project-desc">{p.description}</p>

                <ul style={{ margin: 0, paddingLeft: '1.1rem', color: 'var(--muted)', fontSize: '.88rem', lineHeight: 1.6 }}>
                  {p.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>

                <div className="project-tech">
                  {p.tech.map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </div>

                <div className="project-foot">
                  <span className="project-status">{p.status}</span>
                  <div className="project-links">
                    {p.links.repo && p.links.repo !== '#' && (
                      <a href={p.links.repo} target="_blank" rel="noreferrer" aria-label="Source">
                        <Github className="w-4 h-4" />
                      </a>
                    )}
                    {p.links.live && p.links.live !== '#' && (
                      <a href={p.links.live} target="_blank" rel="noreferrer" aria-label="Live">
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    )}
                  </div>
                </div>
              </motion.article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
