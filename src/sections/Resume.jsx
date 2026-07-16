import Reveal from '../components/Reveal';
import { Download, FileText } from 'lucide-react';

export default function Resume() {
  return (
    <section id="resume" className="section-pad fade-top">
      <div className="container-x" style={{ textAlign: 'center' }}>
        <Reveal>
          <span className="section-eyebrow" style={{ marginInline: 'auto' }}>Resume</span>
          <h2 className="section-title">The full story on paper</h2>
          <p className="section-lead" style={{ marginInline: 'auto' }}>
            A concise, well-structured CV covering experience, education, and skills.
          </p>
          <div style={{ marginTop: '2rem', display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <a href="/assets/resume/resume.pdf" target="_blank" rel="noreferrer" className="btn btn-primary" data-cursor="hover" style={{ gap: '.5rem' }}>
              <Download className="w-4 h-4" /> Download CV
            </a>
            <a href="/assets/resume/resume.pdf" target="_blank" rel="noreferrer" className="btn btn-ghost" data-cursor="hover" style={{ gap: '.5rem' }}>
              <FileText className="w-4 h-4" /> View Online
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
