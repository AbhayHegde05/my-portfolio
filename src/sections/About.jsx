import { motion } from 'framer-motion';
import { SectionHeader } from '../components/SectionHeader';

export const About = () => {
  return (
    <section id="about" className="py-32 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="space-y-8"
        >
          <SectionHeader accent="WHO I AM" title="Engineering" subtitle="Impactful Code." />

          <p className="text-slate-400 text-lg leading-relaxed">
            I am a third-year Information Science student at The National Institute of Engineering, Mysuru, with a
            strong focus on <strong className="text-white">MERN Stack Development</strong> and AI.
            <br />
            <br />
            My journey started with a curiosity for how software solves real-world problems. Today, I build complete
            applications from frontend to backend, maintaining a CGPA of <strong className="text-white">8.90</strong>{' '}
            while leading technical initiatives.
          </p>

          <div className="flex gap-10">
            <div>
              <div className="text-4xl font-heading font-black text-white">8.90</div>
              <div className="text-xs text-slate-500 uppercase tracking-widest mt-1">CGPA</div>
            </div>
            <div>
              <div className="text-4xl font-heading font-black text-white">10+</div>
              <div className="text-xs text-slate-500 uppercase tracking-widest mt-1">Projects</div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative group"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-mint to-slate rounded-[40px] opacity-20 blur-2xl group-hover:opacity-40 transition-opacity" />
          <div className="relative h-[600px] w-full polygon-mask bg-white/5 overflow-hidden border border-white/10">
            <img
              src="https://images.unsplash.com/photo-1753513291124-4f615bf1f6de?auto=format&w=800&q=80"
              alt="Holographic Brain"
              className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 scale-110 group-hover:scale-100"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
            <div className="absolute bottom-10 left-10">
              <p className="text-mint font-mono text-xs mb-2 uppercase">Neural_Net_v2.0</p>
              <h3 className="font-heading font-black text-white text-2xl uppercase">AI & Emerging Tech</h3>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
