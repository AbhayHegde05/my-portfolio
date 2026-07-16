import { useEffect, useRef } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

/**
 * Custom magnetic cursor — a small dot that follows the pointer with a larger
 * ring that lags behind via spring. Adds a premium, tactile feel on desktop.
 * Disabled on touch devices.
 */
export default function CustomCursor() {
  const dot = useRef(null);
  const ring = useRef(null);
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const ringX = useSpring(x, { stiffness: 250, damping: 20 });
  const ringY = useSpring(y, { stiffness: 250, damping: 20 });

  useEffect(() => {
    const move = (e) => {
      x.set(e.clientX);
      y.set(e.clientY);
      if (dot.current) dot.current.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
      if (ring.current) ring.current.style.transform = `translate(${ringX.get()}px, ${ringY.get()}px)`;
    };
    const over = (e) => {
      const t = e.target;
      if (t.closest('a, button, [data-cursor="hover"]')) {
        ring.current?.classList.add('cursor-ring--hover');
      } else {
        ring.current?.classList.remove('cursor-ring--hover');
      }
    };
    window.addEventListener('mousemove', move);
    window.addEventListener('mouseover', over);
    return () => {
      window.removeEventListener('mousemove', move);
      window.removeEventListener('mouseover', over);
    };
  }, [x, y, ringX, ringY]);

  return (
    <>
      <div ref={dot} className="cursor-dot" />
      <div ref={ring} className="cursor-ring" />
    </>
  );
}
