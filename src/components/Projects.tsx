import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';
import { t } from '../data/translations';
import { ChevronDown, ChevronUp } from 'lucide-react';

const clients = [
  { name: "AstraZeneca", src: "/clients/AstraZeneca.png" },
  { name: "Eva Pharma", src: "/clients/Eva_pharma.png" },
  { name: "Rameda", src: "/clients/Rameda.jpeg" },
  { name: "ArabcoMed", src: "/clients/ArabcoMed.png" },
  { name: "القاهرة للأدوية", src: "/clients/CairoPharmaceuticals.jpg" },
  { name: "Eipico", src: "/clients/Eipico.jpeg" },
  { name: "Chemipharm", src: "/clients/Chemipharm.png" },
  { name: "CID", src: "/clients/CID.jpeg" },
  { name: "MUP", src: "/clients/MUP.png" },
  { name: "ArtPharma", src: "/clients/ArtPharma.png" },
  { name: "Ateco", src: "/clients/ateco.png" },
  { name: "Hochster", src: "/clients/hochster.png" },
  { name: "Badr Pharma", src: "/clients/badrpharma.png" },
  { name: "Horus Pharma", src: "/clients/horuspharma.jpeg" },
  { name: "Lilly", src: "/clients/lilly.jpeg" },
  { name: "Panax Pharma", src: "/clients/panaxpharma.jpg" },
  { name: "Sidco Pharma", src: "/clients/sidcopharma.png" }
];

export default function Projects() {
  const { lang } = useLanguage();
  const content = t[lang].projects;
  const [isExpanded, setIsExpanded] = useState(false);

  const gallery = Array.from({ length: 56 }, (_, i) => `/images/image${i + 1}.jpg`);
  const displayedGallery = isExpanded ? gallery : gallery.slice(0, 20);

  return (
    <section id="projects" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-display font-bold text-navy mb-6">{content.title}</h2>
          <div className="w-16 h-1 bg-gold mx-auto" />
        </div>
        
        <motion.div layout className="columns-1 sm:columns-2 lg:columns-4 gap-4 mb-12 space-y-4">
          <AnimatePresence>
            {displayedGallery.map((img, idx) => (
              <motion.div 
                layout
                key={img}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className="relative overflow-hidden rounded-sm group bg-gray-100 break-inside-avoid"
              >
                <img 
                  src={img} 
                  alt="Clean Room Project" 
                  className="w-full h-auto group-hover:scale-105 transition-transform duration-700 ease-out"
                />
                <div className="absolute inset-0 ring-1 ring-inset ring-navy/10 pointer-events-none" />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        <div className="flex justify-center mb-24">
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="group flex items-center gap-2 px-8 py-4 bg-navy text-white rounded-full font-medium hover:bg-navy/90 transition-all duration-300 shadow-lg hover:shadow-xl"
          >
            {isExpanded ? (
              <>
                <span>{content.showLess}</span>
                <ChevronUp className="w-5 h-5 group-hover:-translate-y-1 transition-transform" />
              </>
            ) : (
              <>
                <span>{content.showMore}</span>
                <ChevronDown className="w-5 h-5 group-hover:translate-y-1 transition-transform" />
              </>
            )}
          </button>
        </div>

        <div>
          <h3 className="text-center text-sm tracking-widest text-gray-400 uppercase mb-8 font-medium">
            {content.trustedBy}
          </h3>
          <div className="flex flex-wrap justify-center items-center gap-x-12 gap-y-12">
            {clients.map((client, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.05 }}
                className="w-28 h-20 md:w-40 md:h-24 flex items-center justify-center transition-all duration-300"
              >
                <img 
                  src={client.src} 
                  alt={client.name} 
                  className="max-w-full max-h-full object-contain mix-blend-multiply"
                />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
