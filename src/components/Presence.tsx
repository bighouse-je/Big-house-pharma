import { motion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';
import { t } from '../data/translations';
import { MapPin } from 'lucide-react';

export default function Presence() {
  const { lang } = useLanguage();
  const content = t[lang].presence;

  return (
    <section className="py-24 bg-navy text-white relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="w-full h-full" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)', backgroundSize: '40px 40px' }} />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-display font-bold mb-6">{content.title}</h2>
          <p className="text-lg md:text-xl font-light text-white/80 mb-6">{content.subtitle}</p>
          <div className="w-16 h-1 bg-gold mx-auto" />
        </div>

        <div className="flex flex-wrap justify-center gap-4 md:gap-8 mb-16">
          {content.countries.map((country, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="flex items-center gap-3 bg-white/5 border-[0.5px] border-white/10 px-6 py-4 rounded-full backdrop-blur-sm hover:bg-white/10 hover:border-gold transition-colors duration-300"
            >
              <MapPin className="w-5 h-5 text-gold" />
              <span className="font-display font-bold text-lg">{country}</span>
            </motion.div>
          ))}
        </div>

        <motion.p 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="text-center text-white/70 max-w-2xl mx-auto font-light text-lg md:text-xl leading-relaxed"
        >
          "{content.text}"
        </motion.p>
      </div>
    </section>
  );
}
