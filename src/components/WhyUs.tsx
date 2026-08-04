import { motion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';
import { t } from '../data/translations';
import { CheckCircle2 } from 'lucide-react';

export default function WhyUs() {
  const { lang } = useLanguage();
  const content = t[lang].whyUs;

  return (
    <section className="py-24 bg-surface">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-display font-bold text-navy mb-6">{content.title}</h2>
          <div className="w-16 h-1 bg-gold mx-auto" />
        </div>
        
        <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {content.items.map((item, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              className="bg-white p-6 border-[0.5px] border-gray-200 rounded-sm text-center flex flex-col items-center gap-4 hover:border-navy hover:shadow-lg transition-all duration-300"
            >
              <div className="w-10 h-10 rounded-full bg-surface flex items-center justify-center text-gold">
                <CheckCircle2 className="w-5 h-5" />
              </div>
              <p className="font-display font-bold text-navy text-sm">{item}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
