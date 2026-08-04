import { motion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';
import { t } from '../data/translations';

export default function About() {
  const { lang } = useLanguage();
  const content = t[lang].about;

  return (
    <section id="about" className="py-24 bg-white overflow-hidden">
      <div className="max-w-4xl mx-auto px-6 text-center flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <h2 className="text-3xl md:text-5xl font-display font-bold text-navy mb-8 leading-tight">
            {content.title}
          </h2>
          <div className="w-16 h-1 bg-gold mb-8 mx-auto" />
          <p className="text-lg md:text-xl text-gray-600 leading-relaxed font-light">
            {content.text}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
