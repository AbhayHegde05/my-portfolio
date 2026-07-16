import { motion } from 'framer-motion';

/**
 * Reusable scroll-reveal wrapper. Fades + slides children in when they enter
 * the viewport. Used across all sections for consistent motion language.
 */
export default function Reveal({ children, delay = 0, y = 32, className = '' }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
