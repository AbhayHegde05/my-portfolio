import { motion } from 'framer-motion';

export const Footer = () => {
  return (
    <footer className="pt-32 pb-12 px-6 border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-32"
        >
          <h2 className="font-heading text-6xl md:text-9xl font-black text-white/10 hover:text-mint transition-colors duration-1000 cursor-default uppercase">
            Abhay Hegde
          </h2>
          <div className="flex justify-center gap-12 mt-12">
            <a href="https://linkedin.com/in/abhayhegde" target="_blank" rel="noreferrer" className="text-xs font-black tracking-[0.3em] uppercase hover:text-mint transition-colors">
              LinkedIn
            </a>
            <a href="https://github.com/abhayhegde" target="_blank" rel="noreferrer" className="text-xs font-black tracking-[0.3em] uppercase hover:text-slate transition-colors">
              GitHub
            </a>
            <a href="https://leetcode.com/abhayhegde" target="_blank" rel="noreferrer" className="text-xs font-black tracking-[0.3em] uppercase hover:text-mint transition-colors">
              LeetCode
            </a>
          </div>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 pt-12 text-slate-500">
          <div className="col-span-2">
            <p className="text-xs font-bold uppercase tracking-widest mb-6 text-white">Abhay Praveen Hegde</p>
            <p className="max-w-xs text-sm">A futuristic developer portfolio showcasing engineering excellence and creative digital solutions.</p>
          </div>

          <div>
            <p className="text-xs font-bold uppercase tracking-widest mb-6 text-white">Sitemap</p>
            <ul className="space-y-3 text-sm">
              <li>
                <a href="#about" className="hover:text-white">About Me</a>
              </li>
              <li>
                <a href="#work" className="hover:text-white">Project Case Studies</a>
              </li>
              <li>
                <a href="#tech" className="hover:text-white">Arsenal & Stack</a>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-xs font-bold uppercase tracking-widest mb-6 text-white">Direct</p>
            <p className="text-sm">Mysuru, Karnataka, IN</p>
            <p className="text-sm mt-2">abhay.hegde@nie.ac.in</p>
          </div>
        </div>

        <div className="mt-20 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-[10px] text-white/20 font-black tracking-widest">
          <p>© 2026 ABHAY PRAVEEN HEGDE. ALL RIGHTS RESERVED.</p>
          <div className="flex gap-8">
            <span>DESIGNED FOR IMPACT</span>
            <span>BUILT WITH PASSION</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
