import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { Check } from 'lucide-react';
import { Button } from '../components/Button';

const steps = [
  { label: "What's your name?", placeholder: 'Abhay Praveen Hegde', key: 'name' },
  { label: 'And your email?', placeholder: 'abhay@example.com', key: 'email' },
  { label: "What's on your mind?", placeholder: 'I want to build a...', key: 'message' },
];

export const Contact = () => {
  const [step, setStep] = useState(0);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const current = steps[step];

  const handleNext = () => {
    if (step < steps.length - 1) setStep(step + 1);
    else setIsSubmitted(true);
  };

  return (
    <section id="contact" className="py-32 px-6">
      <div className="max-w-4xl mx-auto glass rounded-[48px] p-12 md:p-20 border-white/10 relative overflow-hidden">
        <div className="relative z-10">
          <h2 className="font-heading text-4xl md:text-6xl font-black text-white mb-12">
            Let's build
            <br />
            <span className="text-mint">something impactful together.</span>
          </h2>

          <AnimatePresence mode="wait">
            {!isSubmitted ? (
              <motion.div
                key={step}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-12"
              >
                <div className="space-y-6">
                  <label className="font-heading text-2xl text-white/60">{current.label}</label>
                  <input
                    type="text"
                    autoFocus
                    value={formData[current.key]}
                    onChange={(e) => setFormData((prev) => ({ ...prev, [current.key]: e.target.value }))}
                    onKeyDown={(e) => e.key === 'Enter' && handleNext()}
                    className="w-full bg-transparent border-b-2 border-white/10 py-4 text-3xl font-heading outline-none focus:border-mint transition-colors text-white"
                    placeholder={current.placeholder}
                  />
                  <Button onClick={handleNext} variant="outline" className="px-8 py-4 uppercase text-xs">
                    {step === steps.length - 1 ? 'SEND MESSAGE' : 'NEXT QUESTION'}
                  </Button>
                </div>
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-12"
              >
                <div className="inline-block p-6 rounded-full bg-mint/10 text-mint mb-8">
                  <Check className="w-16 h-16" />
                </div>
                <h3 className="text-3xl font-heading font-black text-white">Message Sent!</h3>
                <p className="text-slate-500 mt-4">I'll get back to you within 24 hours.</p>
                <Button
                  onClick={() => {
                    setIsSubmitted(false);
                    setStep(0);
                    setFormData({ name: '', email: '', message: '' });
                  }}
                  variant="ghost"
                  className="mt-8 text-xs underline"
                >
                  Send another message
                </Button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};
