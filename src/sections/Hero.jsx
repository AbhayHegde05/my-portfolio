import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Hero3D from '../components/Hero3D.jsx';
import { profile } from '../data/profile.js';

function RotatingRole({ roles }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((p) => (p + 1) % roles.length), 2400);
    return () => clearInterval(t);
  }, [roles.length]);
  return (
    <span className="hero-role">
      <AnimatePresence mode="wait">
        <motion.span
          key={i}
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -20, opacity: 0 }}
          transition={{ duration: 0.5 }}
        >
          {roles[i]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

export default function Hero() {
  return (
    <section id="home" className="hero">
      {/* 3D background scene */}
      <div className="hero-canvas">
        <Hero3D />
      </div>
      {/* Dark scrim so the headline stays crisp above the 3D scene */}
      <div className="hero-scrim" aria-hidden />

      <div className="hero-inner">
        <motion.div
          className="hero-text"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="hero-eyebrow">Portfolio · 2025</span>
          <h1 className="hero-name">
            {profile.name.split(' ').map((w, i) => (
              <span key={i} className="hero-name-word">
                {w}
              </span>
            ))}
            <span className="hero-name-rule" />
          </h1>
          <h2 className="hero-sub">
            <RotatingRole roles={profile.roles} />
          </h2>
          <p className="hero-tagline">{profile.tagline}</p>

          <div className="hero-cta">
            <a href="#projects" className="btn btn-primary" data-cursor="hover">
              View My Work
            </a>
            <a href="#contact" className="btn btn-ghost" data-cursor="hover">
              Get In Touch
            </a>
          </div>

          <div className="hero-stats">
            {profile.stats.map((s) => (
              <div key={s.label} className="hero-stat">
                <span className="hero-stat-value">{s.value}</span>
                <span className="hero-stat-label">{s.label}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Photo / identity card */}
        <motion.div
          className="hero-photo"
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.3 }}
        >
          <div className="hero-photo-frame">
            <img src={profile.photo} alt={profile.name} />
            <div className="hero-photo-glow" />
          </div>
          <div className="hero-photo-meta">
            <span>{profile.college}</span>
            <span>{profile.location}</span>
          </div>
        </motion.div>
      </div>

      <div className="scroll-hint">
        <span>Scroll</span>
        <div className="scroll-line" />
      </div>
    </section>
  );
}
