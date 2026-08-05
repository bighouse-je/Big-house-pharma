import { motion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';
import { t } from '../data/translations';

const images = [
  "/images/local_product1.jpg",
  "/images/local_product2.jpg",
  "/images/local_product3.jpg",
  "/images/local_product4.jpg",
  "/images/local_product5.jpg",
  "/images/local_product6.jpg",
  "/images/local_product7.jpg",
  "/images/local_product8.jpg"
];

export default function LocalProducts() {
  const { lang } = useLanguage();
  const content = t[lang].localProducts;

  return (
    <section className="py-24 bg-surface">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-display font-bold text-navy mb-6">{content.title}</h2>
          <p className="text-gray-600 max-w-2xl mx-auto mb-6 text-lg">{content.desc}</p>
          <div className="w-16 h-1 bg-gold mx-auto" />
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {images.map((img, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="relative overflow-hidden rounded-sm group bg-gray-100 aspect-square"
            >
              <img 
                src={img} 
                alt="Local Product" 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
              />
              <div className="absolute inset-0 ring-1 ring-inset ring-navy/10 pointer-events-none" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
