import { motion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';
import { t } from '../data/translations';

export default function Services() {
  const { lang } = useLanguage();
  const content = t[lang].services;

  return (
    <section id="services" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-16 text-center">
          <h2 className="text-3xl md:text-5xl font-display font-bold text-navy mb-6">{content.title}</h2>
          <div className="w-16 h-1 bg-gold mx-auto" />
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {content.items.map((item, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="group p-8 border-[0.5px] border-gray-200 hover:border-gold transition-colors duration-300 bg-surface rounded-sm relative overflow-hidden"
            >
              <div className="absolute top-0 start-0 w-1 h-full bg-gold scale-y-0 group-hover:scale-y-100 transition-transform duration-300 origin-top" />
              <div className="text-gold font-display font-bold text-lg mb-4">{(idx + 1).toString().padStart(2, '0')}</div>
              <h3 className="text-xl font-display font-bold text-navy mb-3">{item.title}</h3>
              <p className="text-gray-600 font-light text-sm">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
