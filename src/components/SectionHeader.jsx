import { motion } from 'framer-motion';

export const SectionHeader = ({ title, subtitle, accent, align = 'left' }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      className={`space-y-4 mb-20 ${align === 'center' ? 'text-center' : ''}`}
    >
      {accent && (
        <span className="font-heading text-mint font-black tracking-widest text-sm block uppercase">
          / {accent}
        </span>
      )}
      <h2 className="font-heading text-5xl md:text-7xl font-black text-white leading-tight">
        {title} {subtitle && <span className="text-white/20">{subtitle}</span>}
      </h2>
    </motion.div>
  );
};
