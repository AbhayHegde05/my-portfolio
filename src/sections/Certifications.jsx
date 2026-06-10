import { motion } from 'framer-motion';
import { useState } from 'react';
import { certifications } from '../data/certifications';
import { GlassCard } from '../components/GlassCard';
import { Award, ExternalLink, X, CheckCircle } from 'lucide-react';
import { Button } from '../components/Button';

export const Certifications = () => {
  const mainCert = certifications[0];
  const otherCerts = certifications.slice(1);
  const [modalCert, setModalCert] = useState(null);

  return (
    <section className="py-32 bg-white/[0.01]">
      <div className="max-w-7xl mx-auto px-6">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-heading text-4xl text-white mb-20"
        >
          Certified <span className="text-white/20">Excellence</span>
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="md:col-span-2 md:row-span-2"
          >
            <GlassCard className="h-full border-mint/30 shadow-[0_0_60px_rgba(0,255,191,0.1)] flex flex-col justify-between p-12 hover:border-mint/60 cursor-pointer" onClick={() => setModalCert(mainCert)}>
              <div className="absolute -top-10 -right-10 opacity-5 group-hover:opacity-10 transition-opacity">
                <Award className="w-[15rem] h-[15rem] text-mint" />
              </div>
              <div>
                <span className="px-4 py-1 bg-mint text-black font-black rounded-full text-[10px] tracking-widest uppercase">
                  {mainCert.issuer}
                </span>
                <h3 className="text-4xl font-heading font-black text-white mt-8 leading-tight">{mainCert.title}</h3>
                <p className="text-slate-400 mt-6 max-w-sm">{mainCert.skills.join(' • ')}</p>
                <div className="flex items-center gap-2 mt-4">
                  <CheckCircle className="w-4 h-4 text-mint" />
                  <span className="text-xs text-mint font-bold uppercase tracking-widest">{mainCert.date}</span>
                </div>
              </div>
              <a href={mainCert.verificationLink} target="_blank" rel="noreferrer" onClick={(e) => e.stopPropagation()}>
                <Button variant="outline" className="w-fit mt-12 hover:bg-mint hover:text-black">
                  VERIFY CREDENTIAL
                </Button>
              </a>
            </GlassCard>
          </motion.div>

          {otherCerts.map((cert, idx) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
            >
              <GlassCard className="p-8 border-white/5 h-full flex flex-col justify-between group cursor-pointer hover:border-slate/30" onClick={() => setModalCert(cert)}>
                <h3 className="font-heading font-black text-xl text-white">{cert.title}</h3>
                <div className="flex items-center justify-between mt-10">
                  <div>
                    <span className="text-[10px] text-white/20 font-black uppercase tracking-widest block">{cert.issuer}</span>
                    <span className="text-[10px] text-mint font-bold uppercase tracking-widest mt-1 block">{cert.date}</span>
                  </div>
                  <a href={cert.verificationLink} target="_blank" rel="noreferrer" onClick={(e) => e.stopPropagation()}>
                    <ExternalLink className="w-6 h-6 text-slate/40 hover:text-slate transition-colors" />
                  </a>
                </div>
              </GlassCard>
            </motion.div>
          ))}

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="bg-slate/10 rounded-[32px] p-8 border border-slate/20 flex flex-col items-center justify-center text-center"
          >
            <span className="text-5xl font-heading font-black text-white">4+</span>
            <span className="text-[10px] text-white/40 uppercase tracking-[0.3em] mt-2">Verified Skillsets</span>
          </motion.div>
        </div>
      </div>

      {modalCert && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[200] flex items-center justify-center p-6 bg-black/80 backdrop-blur-sm"
          onClick={() => setModalCert(null)}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="glass rounded-[40px] p-10 max-w-lg w-full border border-white/10 relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setModalCert(null)}
              className="absolute top-6 right-6 p-2 rounded-full bg-white/5 hover:bg-white/10 transition-colors"
            >
              <X className="w-5 h-5 text-white/60" />
            </button>
            <div className="w-full h-48 rounded-2xl bg-gradient-to-br from-mint/20 to-slate/20 flex items-center justify-center mb-8 border border-white/5">
              <Award className="w-20 h-20 text-mint/60" />
            </div>
            <h3 className="font-heading font-black text-2xl text-white mb-2">{modalCert.title}</h3>
            <p className="text-slate font-bold text-sm uppercase tracking-widest mb-4">{modalCert.issuer}</p>
            <p className="text-slate-400 text-sm mb-6">{modalCert.skills.join(' • ')}</p>
            <div className="flex items-center justify-between">
              <span className="text-xs text-mint font-bold uppercase tracking-widest">{modalCert.date}</span>
              <a href={modalCert.verificationLink} target="_blank" rel="noreferrer">
                <Button variant="outline" size="sm">
                  <ExternalLink className="w-3 h-3" /> Verify
                </Button>
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </section>
  );
};
