import { motion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';
import { t } from '../data/translations';

export default function Hero() {
  const { lang } = useLanguage();
  const content = t[lang].hero;

  const handleContactClick = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden bg-navy">
      <div className="absolute inset-0 z-0">
        <motion.img 
          src="/images/image1.jpg"
          alt="Clean Room Background"
          className="w-full h-full object-cover opacity-40"
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ duration: 25, ease: "linear", repeat: Infinity }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/80 to-transparent" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center text-white flex flex-col items-center">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="mb-8"
        >
          <img 
            src="/logo.png" 
            alt="Big House Pharma Logo" 
            className="h-28 md:h-36 w-auto mx-auto object-contain mb-6 drop-shadow-2xl" 
          />
          <h1 className="font-display font-bold text-5xl md:text-7xl tracking-tight mb-2">
            BIG HOUSE
          </h1>
          <div className="flex items-center justify-center gap-4">
            <div className="h-[1px] w-12 bg-gold/50" />
            <h2 className="font-display text-gold text-xl md:text-2xl tracking-[0.3em]">
              PHARMA
            </h2>
            <div className="h-[1px] w-12 bg-gold/50" />
          </div>
        </motion.div>

        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="text-sm md:text-base tracking-widest text-white/70 uppercase mb-8 font-medium"
        >
          {content.subtitle}
        </motion.p>

        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="text-xl md:text-2xl font-light text-white max-w-2xl mx-auto leading-relaxed mb-12"
        >
          {content.tagline}
        </motion.p>

        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
          onClick={handleContactClick}
          className="bg-gold text-navy hover:bg-white px-8 py-4 text-sm font-bold tracking-wider uppercase transition-colors duration-300 border-none outline-none cursor-pointer"
        >
          {content.cta}
        </motion.button>
      </div>
    </section>
  );
}
