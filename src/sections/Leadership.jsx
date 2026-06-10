import { motion } from 'framer-motion';

const roles = [
  {
    title: 'Vice Chairperson & Secretary',
    org: 'NIE IEEE STUDENT BRANCH',
    description:
      'Leading event planning, marketing campaigns, and technical initiatives for one of the most active student branches.',
    color: 'var(--color-mint)',
  },
  {
    title: 'Digital Design Executive',
    org: 'NIE IEEE STUDENT BRANCH',
    description: 'Responsible for poster design, event branding, and creative social media assets.',
    color: 'var(--color-slate)',
  },
];

export const Leadership = () => {
  return (
    <section className="py-32 px-6">
      <div className="max-w-5xl mx-auto space-y-20">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-heading text-4xl text-white text-center"
        >
          Leadership &{' '}
          <span className="text-white/20">Activities</span>
        </motion.h2>

        <div className="space-y-6">
          {roles.map((role, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: idx % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: idx * 0.2 }}
              className="flex flex-col md:flex-row md:items-center justify-between p-10 glass rounded-[32px] hover:bg-white/5 transition-colors gap-8 border-l-4"
              style={{ borderLeftColor: role.color }}
            >
              <div>
                <h3 className="font-heading font-black text-2xl text-white uppercase tracking-tight">{role.title}</h3>
                <p className="font-bold text-sm tracking-widest mt-1 uppercase" style={{ color: role.color }}>
                  {role.org}
                </p>
              </div>
              <p className="text-slate-500 text-sm max-w-md">{role.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
