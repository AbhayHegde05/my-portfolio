import { useEffect, useState, lazy, Suspense } from 'react';
import { Background3D } from './components/Background3D';
import { Navbar } from './components/Navbar';
import { motion, AnimatePresence } from 'framer-motion';

const Hero = lazy(() => import('./sections/Hero').then(m => ({ default: m.Hero })));
const About = lazy(() => import('./sections/About').then(m => ({ default: m.About })));
const Education = lazy(() => import('./sections/Education').then(m => ({ default: m.Education })));
const TechStack = lazy(() => import('./sections/TechStack').then(m => ({ default: m.TechStack })));
const Projects = lazy(() => import('./sections/Projects').then(m => ({ default: m.Projects })));
const Certifications = lazy(() => import('./sections/Certifications').then(m => ({ default: m.Certifications })));
const Leadership = lazy(() => import('./sections/Leadership').then(m => ({ default: m.Leadership })));
const Achievements = lazy(() => import('./sections/Achievements').then(m => ({ default: m.Achievements })));
const Resume = lazy(() => import('./sections/Resume').then(m => ({ default: m.Resume })));
const Contact = lazy(() => import('./sections/Contact').then(m => ({ default: m.Contact })));
const Footer = lazy(() => import('./sections/Footer').then(m => ({ default: m.Footer })));

const SectionFallback = () => (
  <div className="h-64 flex items-center justify-center">
    <div className="w-8 h-8 border-2 border-white/10 border-t-mint rounded-full animate-spin" />
  </div>
);

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="relative min-h-screen bg-bg-dark text-white selection:bg-mint selection:text-black">
      <AnimatePresence>
        {loading ? (
          <motion.div 
            key="loader"
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black flex flex-col items-center justify-center"
          >
<div className="relative">
  <div className="w-24 h-24 border-4 border-white/10 border-t-mint rounded-full animate-spin"></div>
  <div className="absolute inset-0 flex items-center justify-center font-heading font-black text-mint text-xl">
    A
  </div>
</div>
<p className="mt-4 font-heading tracking-[0.3em] text-xs text-white/40 uppercase">Initializing System</p>
          </motion.div>
        ) : null}
      </AnimatePresence>

      {!loading && (
        <>
          <Background3D />
          <Navbar />
          <main className="relative z-10">
            <Suspense fallback={<SectionFallback />}>
              <Hero />
              <About />
              <Education />
              <TechStack />
              <Projects />
              <Certifications />
              <Leadership />
              <Achievements />
              <Resume />
              <Contact />
            </Suspense>
          </main>
          <Suspense fallback={null}>
            <Footer />
          </Suspense>
        </>
      )}
    </div>
  )
}

export default App