import { useEffect, useState } from 'react';
import { Github, Linkedin } from 'lucide-react';
import { motion } from 'framer-motion';
import { profile } from '../data/profile.js';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links = [
    ['#about', 'About'],
    ['#projects', 'Projects'],
    ['#tech', 'Tech'],
    ['#resume', 'Resume'],
    ['#contact', 'Contact'],
  ];

  return (
    <nav className={`nav ${scrolled ? 'nav--scrolled' : ''}`}>
      <a href="#home" className="nav-brand">
        {profile.name.split(' ').map((w, i) => (
          <span key={i}>{i === 0 ? w[0] : ''}</span>
        ))}
        <span>.</span>
      </a>

      <div className="nav-links">
        {links.map(([href, label]) => (
          <a key={href} href={href}>
            {label}
          </a>
        ))}
      </div>

      <div className="flex gap-4">
        <a href={profile.socials.github} target="_blank" rel="noreferrer" data-cursor="hover" aria-label="GitHub">
          <Github className="w-5 h-5" />
        </a>
        <a href={profile.socials.linkedin} target="_blank" rel="noreferrer" data-cursor="hover" aria-label="LinkedIn">
          <Linkedin className="w-5 h-5" />
        </a>
      </div>
    </nav>
  );
}
