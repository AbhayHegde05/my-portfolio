import { portfolioData } from '../data/portfolio.js';
import { Github, Linkedin, Mail, Code2 } from 'lucide-react';

export default function Footer() {
  const { profile } = portfolioData;
  const year = new Date().getFullYear();
  const gmailComposeUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(profile.email)}`;

  return (
    <footer className="footer">
      <div className="socials">
        <a href={profile.socials.github} target="_blank" rel="noreferrer" data-cursor="hover" aria-label="GitHub"><Github className="w-5 h-5" /></a>
        <a href={profile.socials.linkedin} target="_blank" rel="noreferrer" data-cursor="hover" aria-label="LinkedIn"><Linkedin className="w-5 h-5" /></a>
        <a href={profile.socials.leetcode} target="_blank" rel="noreferrer" data-cursor="hover" aria-label="LeetCode"><Code2 className="w-5 h-5" /></a>
        <a href={gmailComposeUrl} target="_blank" rel="noreferrer" data-cursor="hover" aria-label="Email via Gmail"><Mail className="w-5 h-5" /></a>
      </div>
      <p>© {year} {profile.name}. Crafted with React, Three.js &amp; a lot of coffee.</p>
      <p style={{ marginTop: '.4rem', opacity: .6 }}>Designed &amp; built as a full-stack-ready experience.</p>
    </footer>
  );
}
