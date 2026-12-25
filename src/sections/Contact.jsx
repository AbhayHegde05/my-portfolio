import Reveal from '../components/Reveal';
import { portfolioData } from '../data/portfolio.js';
import { Mail, Phone, MapPin, Github, Linkedin, Code2, ArrowUpRight } from 'lucide-react';

export default function Contact() {
  const { profile } = portfolioData;

  const gmailComposeUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(profile.email)}`;
  const telUrl = `tel:${profile.phone.replace(/\s+/g, '')}`;
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(profile.location)}`;

  const items = [
    {
      icon: <Mail className="w-5 h-5" />,
      label: 'Email',
      value: profile.email,
      href: gmailComposeUrl,
      external: true,
    },
    {
      icon: <Phone className="w-5 h-5" />,
      label: 'Phone',
      value: profile.phone,
      href: telUrl,
      external: false,
    },
    {
      icon: <MapPin className="w-5 h-5" />,
      label: 'Location',
      value: profile.location,
      href: mapsUrl,
      external: true,
    },
  ];

  const socialLinks = [
    { icon: <Github className="w-4 h-4" />, label: 'GitHub', href: profile.socials.github },
    { icon: <Linkedin className="w-4 h-4" />, label: 'LinkedIn', href: profile.socials.linkedin },
    { icon: <Code2 className="w-4 h-4" />, label: 'LeetCode', href: profile.socials.leetcode },
  ];

  return (
    <section id="contact" className="section-pad fade-top">
      <div className="container-x">
        <Reveal>
          <span className="section-eyebrow">Contact</span>
          <h2 className="section-title">Let’s build something</h2>
          <p className="section-lead">Open to roles, collaborations, and interesting problems.</p>
        </Reveal>

        <div className="contact-wrap">
          <Reveal>
            <div className="contact-info">
              <p>
                Whether it’s a full-stack product, a 3D web experience, or an ML
                pipeline — I’d love to hear about it.
              </p>
              <div className="contact-list">
                {items.map((it) => (
                  <a
                    className="contact-item contact-link"
                    key={it.label}
                    href={it.href}
                    target={it.external ? '_blank' : undefined}
                    rel={it.external ? 'noreferrer' : undefined}
                    data-cursor="hover"
                  >
                    <span className="ic">{it.icon}</span>
                    <div>
                      <div style={{ fontSize: '.78rem', color: 'var(--muted)', letterSpacing: '.06em' }}>{it.label}</div>
                      <div style={{ fontWeight: 600 }}>{it.value}</div>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="glass-card contact-card" style={{ padding: '1.8rem' }}>
              <div style={{ fontSize: '.78rem', color: 'var(--accent)', letterSpacing: '.12em', textTransform: 'uppercase', marginBottom: '.6rem' }}>
                Direct Reach
              </div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '.6rem' }}>
                Reach out directly
              </h3>
              <p style={{ color: 'var(--muted)', fontSize: '.92rem', lineHeight: 1.65, marginBottom: '1.4rem' }}>
                Skip the form — open a pre-addressed Gmail draft or connect on GitHub, LinkedIn, and LeetCode.
              </p>

              <a
                href={gmailComposeUrl}
                target="_blank"
                rel="noreferrer"
                className="btn btn-primary"
                data-cursor="hover"
                style={{ width: '100%', justifyContent: 'center', gap: '.5rem', marginBottom: '1.2rem' }}
              >
                <Mail className="w-4 h-4" /> Compose Email in Gmail
              </a>

              <div className="contact-socials">
                {socialLinks.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    className="contact-social-pill"
                    data-cursor="hover"
                  >
                    {s.icon}
                    <span>{s.label}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" style={{ opacity: 0.7 }} />
                  </a>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
