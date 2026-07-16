import Reveal from '../components/Reveal';
import { portfolioData } from '../data/portfolio.js';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

export default function Contact() {
  const { profile } = portfolioData;

  const items = [
    { icon: <Mail className="w-5 h-5" />, label: 'Email', value: profile.email },
    { icon: <Phone className="w-5 h-5" />, label: 'Phone', value: profile.phone },
    { icon: <MapPin className="w-5 h-5" />, label: 'Location', value: profile.location },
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
                  <div className="contact-item" key={it.label}>
                    <span className="ic">{it.icon}</span>
                    <div>
                      <div style={{ fontSize: '.78rem', color: 'var(--muted)', letterSpacing: '.06em' }}>{it.label}</div>
                      <div style={{ fontWeight: 600 }}>{it.value}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <form className="contact-form glass-card" style={{ padding: '1.8rem' }} onSubmit={(e) => e.preventDefault()}>
              <input type="text" placeholder="Your name" required />
              <input type="email" placeholder="Your email" required />
              <textarea placeholder="Your message" required />
              <button type="submit" className="btn btn-primary" data-cursor="hover" style={{ justifyContent: 'center', gap: '.5rem' }}>
                <Send className="w-4 h-4" /> Send Message
              </button>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
