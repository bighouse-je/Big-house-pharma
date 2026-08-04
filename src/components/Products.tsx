import { motion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';
import { t } from '../data/translations';

export default function Products() {
  const { lang } = useLanguage();
  const content = t[lang].products;

  const productImages = [
    "/images/image4.jpg",
    "/images/image38.jpg",
    "/images/image54.jpg",
    "/images/image7.jpg"
  ];

  return (
    <section id="products" className="py-24 bg-navy text-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-16">
          <h2 className="text-3xl md:text-5xl font-display font-bold mb-6">{content.title}</h2>
          <div className="w-16 h-1 bg-gold mb-8" />
          <p className="text-white/70 max-w-3xl font-light leading-relaxed border-s-2 border-gold ps-4">{content.disclaimer}</p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {content.items.map((item, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              className="bg-navy-light rounded-sm overflow-hidden group border-[0.5px] border-white/5"
            >
              <div className="h-48 relative overflow-hidden">
                <img 
                  src={productImages[idx]} 
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-in-out opacity-80 group-hover:opacity-100"
                />
                <div className="absolute inset-0 bg-navy/20 group-hover:bg-transparent transition-colors duration-500" />
              </div>
              <div className="p-6">
                <h3 className="text-lg font-display font-bold mb-2 text-white">{item.title}</h3>
                <p className="text-white/60 font-light text-sm">{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
