import { motion } from 'framer-motion';

const stats = [
  { label: 'CGPA Consistency', value: '8.90', color: 'var(--color-mint)' },
  { label: 'Global Certifications', value: '4+', color: 'var(--color-slate)' },
  { label: 'MERN Projects', value: '10+', color: 'var(--color-mint)' },
  { label: 'Leadership Exp', value: '3yrs', color: 'var(--color-slate)' },
];

export const Achievements = () => {
  return (
    <section className="py-32 px-6">
      <div className="max-w-7xl mx-auto space-y-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="h-[300px] glass rounded-[40px] flex items-center justify-center border-white/5 relative overflow-hidden group"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/[0.02] to-transparent" />
          <h2 className="font-heading text-5xl md:text-7xl font-black text-white relative z-10">
            Proven <span className="text-mint">Track Record.</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((stat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              whileHover={{ scale: 1.05 }}
              className="glass p-10 rounded-[32px] text-center border-white/5 transition-all hover:border-white/20"
            >
              <span className="block text-4xl font-heading font-black text-white mb-2">{stat.value}</span>
              <span className="text-[10px] text-white/40 uppercase tracking-widest">{stat.label}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
