import { useEffect, useState, lazy, Suspense } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import CustomCursor from './components/CustomCursor';
import GrainOverlay from './components/GrainOverlay';

const Hero = lazy(() => import('./sections/Hero').then((m) => ({ default: m.default })));
const About = lazy(() => import('./sections/About').then((m) => ({ default: m.default })));
const Education = lazy(() => import('./sections/Education').then((m) => ({ default: m.default })));
const TechStack = lazy(() => import('./sections/TechStack').then((m) => ({ default: m.default })));
const Projects = lazy(() => import('./sections/Projects').then((m) => ({ default: m.default })));
const Certifications = lazy(() => import('./sections/Certifications').then((m) => ({ default: m.default })));
const Leadership = lazy(() => import('./sections/Leadership').then((m) => ({ default: m.default })));
const Achievements = lazy(() => import('./sections/Achievements').then((m) => ({ default: m.default })));
const Resume = lazy(() => import('./sections/Resume').then((m) => ({ default: m.default })));
const Contact = lazy(() => import('./sections/Contact').then((m) => ({ default: m.default })));
const Footer = lazy(() => import('./sections/Footer').then((m) => ({ default: m.default })));
const Navbar = lazy(() => import('./components/Navbar').then((m) => ({ default: m.default })));

const SectionFallback = () => (
  <div className="h-64 flex items-center justify-center">
    <div className="w-8 h-8 border-2 border-white/10 border-t-[var(--accent-2)] rounded-full animate-spin" />
  </div>
);

function Loader() {
  return (
    <motion.div
      key="loader"
      exit={{ opacity: 0, scale: 1.1 }}
      transition={{ duration: 0.8 }}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center"
      style={{ background: 'var(--bg)' }}
    >
      <div className="relative">
        <div className="w-24 h-24 border-4 border-white/10 border-t-[var(--accent-2)] rounded-full animate-spin" />
        <div className="absolute inset-0 flex items-center justify-center font-black text-2xl text-[var(--accent-2)]">
          A
        </div>
      </div>
      <p className="mt-5 tracking-[0.35em] text-xs text-white/40 uppercase">
        Booting Experience
      </p>
    </motion.div>
  );
}

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1800);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="relative min-h-screen text-white">
      <AnimatePresence>{loading && <Loader />}</AnimatePresence>

      {!loading && (
        <>
          <GrainOverlay />
          <CustomCursor />
          <Suspense fallback={null}>
            <Navbar />
          </Suspense>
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
  );
}

export default App;
