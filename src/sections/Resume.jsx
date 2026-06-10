import { motion } from 'framer-motion';
import { Download, Eye, FileText } from 'lucide-react';
import { Button } from '../components/Button';
import { GlassCard } from '../components/GlassCard';

const handleDownload = () => {
  const link = document.createElement('a');
  link.href = '/assets/resume/resume.pdf';
  link.download = 'Abhay_Praveen_Hegde_Resume.pdf';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

const handlePreview = () => {
  window.open('/assets/resume/resume.pdf', '_blank');
};

export const Resume = () => {
  return (
    <section id="resume" className="py-32 px-6 bg-white/[0.01] border-y border-white/5">
      <div className="max-w-5xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-heading text-4xl text-white mb-6"
        >
          Resume & <span className="text-white/20">Credentials</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-slate-400 text-lg mb-20 max-w-2xl"
        >
          A complete overview of my education, experience, and technical skills.
        </motion.p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <GlassCard className="h-full flex flex-col items-center justify-center text-center p-16 hover:border-mint/30 transition-all">
              <div className="w-20 h-20 rounded-full bg-mint/10 flex items-center justify-center mb-8">
                <Download className="w-10 h-10 text-mint" />
              </div>
              <h3 className="font-heading font-black text-2xl text-white mb-4">Download Resume</h3>
              <p className="text-slate-500 text-sm mb-10 max-w-xs">
                Get a complete PDF version of my resume with all details.
              </p>
              <Button onClick={handleDownload} variant="primary" size="lg" className="w-full">
                <Download className="w-4 h-4" /> Download Resume
              </Button>
            </GlassCard>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <GlassCard className="h-full flex flex-col items-center justify-center text-center p-16 hover:border-slate/30 transition-all">
              <div className="w-20 h-20 rounded-full bg-slate/10 flex items-center justify-center mb-8">
                <Eye className="w-10 h-10 text-slate" />
              </div>
              <h3 className="font-heading font-black text-2xl text-white mb-4">Preview Resume</h3>
              <p className="text-slate-500 text-sm mb-10 max-w-xs">
                View my resume directly in your browser.
              </p>
              <Button onClick={handlePreview} variant="secondary" size="lg" className="w-full">
                <Eye className="w-4 h-4" /> Preview Resume
              </Button>
            </GlassCard>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="mt-8 glass rounded-[32px] p-10 flex items-center gap-6 border-white/5"
        >
          <FileText className="w-8 h-8 text-mint shrink-0" />
          <div>
            <p className="text-white font-heading font-bold text-sm">Resume last updated: June 2026</p>
            <p className="text-slate-500 text-xs mt-1">
              Includes education, projects, certifications, leadership, and technical skills.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
