import { motion } from 'framer-motion';
import { GlassCard } from '../components/GlassCard';

const education = [
  {
    institution: 'National Institute of Engineering, Mysuru',
    degree: 'B.E. Information Science & Engineering',
    period: '2023 — 2027',
    score: 'CGPA: 8.90',
    location: 'Mysuru, KA',
    color: 'var(--color-mint)',
    span: 'md:col-span-6',
  },
  {
    institution: 'M.E.S PU College, Sirsi',
    degree: 'Science Stream',
    period: '2021 — 2023',
    score: '96%',
    location: 'Sirsi, KA',
    color: 'var(--color-slate)',
    span: 'md:col-span-3',
  },
  {
    institution: 'Ashoka High School, Harsikatta',
    degree: 'SSLC',
    period: '2019 — 2021',
    score: '98.08%',
    location: 'Sirsi, KA',
    color: 'rgba(255, 255, 255, 0.2)',
    span: 'md:col-span-3',
  },
];

export const Education = () => {
  return (
    <section className="py-32 bg-white/[0.02] border-y border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-heading text-4xl text-white mb-20"
        >
          Academic <span className="text-white/20">Trail</span>
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          {education.map((edu, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className={edu.span}
            >
              <GlassCard
                className={`h-full border-l-8 hover:bg-white/[0.05] shadow-2xl transition-all p-10`}
                glow
              >
                <span
                  className="font-black tracking-widest text-xs opacity-60"
                  style={{ color: edu.color }}
                >
                  {edu.period}
                </span>
                <h3 className="text-3xl font-heading font-black text-white mt-4">{edu.institution}</h3>
                <p className="text-slate-400 text-lg mt-2">{edu.degree}</p>
                <div className="flex items-center gap-4 mt-8">
                  <div
                    className="px-5 py-2 rounded-xl font-black text-sm"
                    style={{ backgroundColor: `${edu.color}20`, color: edu.color }}
                  >
                    {edu.score}
                  </div>
                  <div className="text-xs text-slate-500 uppercase font-bold tracking-widest">{edu.location}</div>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
