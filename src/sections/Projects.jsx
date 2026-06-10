import { motion } from 'framer-motion';
import { useState } from 'react';
import { ExternalLink, Github } from 'lucide-react';
import { Button } from '../components/Button';
import { projects } from '../data/projects';

export const Projects = () => {
  const [activeIdx, setActiveIdx] = useState(0);

  return (
    <section id="work" className="py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-20">
          <div className="lg:col-span-5 space-y-16">
            <div>
              <span className="font-heading text-slate font-black tracking-widest text-sm uppercase block">/ CASE STUDIES</span>
              <h2 className="font-heading text-6xl font-black text-white mt-6">
                Selected
                <br />
                Works.
              </h2>
            </div>

            <div className="space-y-12">
              {projects.map((project, idx) => (
                <motion.div
                  key={project.id}
                  onMouseEnter={() => setActiveIdx(idx)}
                  className={`group cursor-pointer border-b border-white/5 pb-10 transition-all ${activeIdx === idx ? 'opacity-100' : 'opacity-40'}`}
                >
                  <div className="flex justify-between items-start mb-4">
                    <span className="text-white/20 font-heading text-xl">{String(idx + 1).padStart(2, '0')}</span>
                    <div className="flex gap-2">
                      {project.techStack.slice(0, 2).map((tech, tIdx) => (
                        <span
                          key={tIdx}
                          className="text-[8px] px-2 py-1 bg-white/5 rounded-full border border-white/10 text-white/40 uppercase font-black"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <h3 className={`text-4xl font-heading font-black text-white group-hover:text-mint transition-colors`}>
                    {project.title}
                  </h3>
                  <p className="text-slate-500 mt-4 leading-relaxed line-clamp-2">{project.description}</p>

                  {activeIdx === idx && (
                    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="flex gap-4 mt-6">
                      <a
                        href={project.liveDemo}
                        target="_blank"
                        rel="noreferrer"
                      >
                        <Button size="sm" variant="primary">
                          <ExternalLink className="w-3 h-3" /> DEMO
                        </Button>
                      </a>
                      <a href={project.github} target="_blank" rel="noreferrer">
                        <Button size="sm" variant="outline">
                          <Github className="w-3 h-3" /> CODE
                        </Button>
                      </a>
                    </motion.div>
                  )}
                </motion.div>
              ))}
            </div>

            <Button variant="outline" className="w-full py-6">
              VIEW ALL PROJECTS
            </Button>
          </div>

          <div className="lg:col-span-7 relative h-[700px] hidden lg:block">
            <motion.div
              key={activeIdx}
              initial={{ opacity: 0, scale: 0.95, rotateY: 15 }}
              animate={{ opacity: 1, scale: 1, rotateY: 0 }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
              className="relative w-full h-full rounded-[40px] overflow-hidden border border-white/10 shadow-2xl"
            >
              <img src={projects[activeIdx].image} className="w-full h-full object-cover" alt={projects[activeIdx].title} />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60" />
              <div className="absolute inset-0 flex items-center justify-center">
                <motion.div
                  whileHover={{ scale: 1.1 }}
                  className="p-4 bg-white/20 backdrop-blur-xl rounded-full border border-white/30 text-white"
                >
                  <ExternalLink className="w-10 h-10" />
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};
