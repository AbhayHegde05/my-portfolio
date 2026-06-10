import { motion } from 'framer-motion';
import { skillCategories } from '../data/skills';
import { MousePointer2 } from 'lucide-react';
import { useRef, useEffect } from 'react';

export const TechStack = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let particles = [];

    const mouse = { x: 0, y: 0 };
    let animationFrameId = 0;

    const initCanvas = () => {
      canvas.width = canvas.parentElement?.offsetWidth ?? window.innerWidth;
      canvas.height = canvas.parentElement?.offsetHeight ?? 600;
    };

    class Particle {
      constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 1.5 + 0.5;
        this.baseX = this.x;
        this.baseY = this.y;
        this.density = Math.random() * 40 + 5;
        this.color = Math.random() > 0.5 ? '#00FFBF' : '#6A5ACD';
      }
      draw() {
        ctx.fillStyle = this.color;
        ctx.globalAlpha = 0.4;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.closePath();
        ctx.fill();
      }

      update() {
        const dx = mouse.x - this.x;
        const dy = mouse.y - this.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        const maxDistance = 150;

        if (distance < maxDistance) {
          const force = (maxDistance - distance) / maxDistance;
          const directionX = (dx / distance) * force * this.density;
          const directionY = (dy / distance) * force * this.density;
          this.x -= directionX;
          this.y -= directionY;
        } else {
          if (this.x !== this.baseX) this.x -= (this.x - this.baseX) / 15;
          if (this.y !== this.baseY) this.y -= (this.y - this.baseY) / 15;
        }
      }
    }

    const init = () => {
      initCanvas();
      particles = [];
      for (let i = 0; i < 600; i++) particles.push(new Particle());
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (let i = 0; i < particles.length; i++) {
        particles[i].draw();
        particles[i].update();
      }
      animationFrameId = requestAnimationFrame(animate);
    };

    const handleMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    };

    init();
    animate();

    window.addEventListener('resize', init);
    canvas.addEventListener('mousemove', handleMouseMove);

    return () => {
      window.removeEventListener('resize', init);
      canvas.removeEventListener('mousemove', handleMouseMove);
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <section id="tech" className="py-32 px-6">
      <div className="max-w-7xl mx-auto flex flex-col items-center">
        <motion.h2
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="font-heading text-5xl md:text-7xl font-black text-white mb-24"
        >
          Arsenal.
        </motion.h2>

        <div className="relative w-full h-[650px] glass rounded-[40px] overflow-hidden group border-white/5 shadow-inner">
          <canvas ref={canvasRef} className="absolute inset-0 z-0 opacity-40" />

          <div className="absolute inset-0 z-10 flex flex-wrap content-center justify-center gap-6 p-12 pointer-events-none group-hover:pointer-events-auto">
            {skillCategories.map((cat, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-black/40 backdrop-blur-xl border border-white/10 p-8 rounded-3xl w-full max-w-[280px] hover:border-mint/50 transition-all duration-500"
              >
                <cat.icon className="w-10 h-10 mb-6" style={{ color: cat.color }} />
                <h3 className="font-heading font-black text-xl text-white mb-4">{cat.title}</h3>
                <div className="flex flex-wrap gap-2">
                  {cat.skills.map((skill, sIdx) => (
                    <span
                      key={sIdx}
                      className="text-[10px] px-2 py-1 bg-white/5 rounded border border-white/10 text-white/60 uppercase"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          <div className="absolute inset-0 flex items-center justify-center pointer-events-none group-hover:opacity-0 transition-opacity duration-500">
            <div className="text-center">
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="inline-block p-4 rounded-full border border-white/10 mb-6"
              >
                <MousePointer2 className="w-6 h-6 text-mint" />
              </motion.div>
              <p className="font-heading text-xl tracking-[0.5em] text-white/20">MOVE TO ACTIVATE</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
