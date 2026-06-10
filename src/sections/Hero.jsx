import { motion } from 'framer-motion';
import { Github, Linkedin, Code2, Download } from 'lucide-react';
import { Button } from '../components/Button';
import { useEffect, useState } from 'react';

const words = ["Full Stack MERN Developer", "Problem Solver", "AI Enthusiast", "UI/UX Designer"];

export const Hero = () => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % words.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="h-screen min-h-[850px] flex items-center justify-center px-6 pt-20 relative">
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        className="relative w-full max-w-5xl glass rounded-[40px] p-16 md:p-24 border-white/10 shadow-2xl overflow-hidden group"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent pointer-events-none" />
        
        <div className="relative z-10 text-center space-y-8">
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="inline-block px-4 py-1 rounded-full bg-white/5 border border-white/10 text-[10px] font-black tracking-[0.4em] uppercase text-white/40"
          >
            Available for Freelance
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.8 }}
            className="font-heading text-7xl md:text-9xl font-black text-white tracking-tighter leading-[0.9]"
          >
            Abhay <span className="text-mint">Praveen</span><br />Hegde
          </motion.h1>

          <div className="min-h-[40px] flex items-center justify-center">
            <motion.p 
              key={words[index]}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="text-xl md:text-2xl text-slate-400 font-light italic tracking-wide"
            >
              {words[index]}
            </motion.p>
          </div>

          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="text-slate-400 text-lg max-w-xl mx-auto leading-relaxed"
          >
            Building scalable applications and impactful digital experiences through technology.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2 }}
            className="flex flex-wrap justify-center gap-6 pt-6"
          >
            <a href="#work"><Button variant="primary" size="xl">VIEW PROJECTS</Button></a>
            <a href="#resume"><Button variant="outline" size="xl">
              <Download className="w-4 h-4" /> DOWNLOAD RESUME
            </Button></a>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5 }}
            className="flex justify-center gap-8 pt-10 text-white/40"
          >
            <a href="https://github.com/abhayhegde" target="_blank" rel="noreferrer" className="hover:text-mint transition-colors"><Github /></a>
            <a href="https://linkedin.com/in/abhayhegde" target="_blank" rel="noreferrer" className="hover:text-mint transition-colors"><Linkedin /></a>
            <a href="https://leetcode.com/abhayhegde" target="_blank" rel="noreferrer" className="hover:text-mint transition-colors"><Code2 /></a>
          </motion.div>
        </div>

        <motion.div 
          animate={{ y: [0, -20, 0], rotate: [0, 5, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-10 right-10 w-20 h-20 glass rounded-3xl flex items-center justify-center text-4xl text-mint/40 border-white/5"
        >
          <Code2 className="w-10 h-10" />
        </motion.div>
        
        <motion.div 
          animate={{ y: [0, 15, 0], rotate: [0, -5, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-10 left-10 w-16 h-16 glass rounded-full flex items-center justify-center text-3xl text-slate/40 border-white/5"
        >
          <div className="font-heading font-black">JS</div>
        </motion.div>
      </motion.div>
    </section>
  );
};
