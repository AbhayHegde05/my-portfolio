import { Github, Linkedin } from 'lucide-react';
import { motion } from 'framer-motion';

export const Navbar = () => {
  return (
<nav className="fixed top-0 left-0 right-0 z-50 p-6 flex justify-center pointer-events-none">
        <motion.div 
          initial={{ y: -100 }}
          animate={{ y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
className="glass px-8 py-4 rounded-full flex items-center gap-12 pointer-events-auto border-white/5"
        >
<a href="#" className="font-heading font-black text-xl text-white">AP<span className="text-mint">H</span></a>
<div className="hidden md:flex gap-8 text-xs font-bold uppercase tracking-widest text-white/60">
<a href="#about" className="hover:text-white transition-colors">About</a>
<a href="#work" className="hover:text-white transition-colors">Projects</a>
                <a href="#tech" className="hover:text-white transition-colors">Tech</a>
                <a href="#resume" className="hover:text-white transition-colors">Resume</a>
                <a href="#contact" className="hover:text-white transition-colors">Contact</a>
            </div>
            <div className="flex gap-4">
                <a href="https://github.com/abhayhegde" target="_blank" rel="noreferrer" className="text-lg hover:text-mint transition-colors"><Github className="w-5 h-5" /></a>
                <a href="https://linkedin.com/in/abhayhegde" target="_blank" rel="noreferrer" className="text-lg hover:text-mint transition-colors"><Linkedin className="w-5 h-5" /></a>
            </div>
        </motion.div>
    </nav>
  );
};
