import { motion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';
import { t } from '../data/translations';

const clients = [
  { name: "AstraZeneca", src: "/clients/AstraZeneca.png" },
  { name: "GSK", src: "/clients/GSK.png" },
  { name: "Eva Pharma", src: "/clients/Eva_pharma.png" },
  { name: "Rameda", src: "/clients/Rameda.jpeg" },
  { name: "ArabcoMed", src: "/clients/ArabcoMed.png" },
  { name: "القاهرة للأدوية", src: "/clients/CairoPharmaceuticals.jpg" },
  { name: "Eipico", src: "/clients/Eipico.jpeg" },
  { name: "Chemipharm", src: "/clients/Chemipharm.png" },
  { name: "CID", src: "/clients/CID.jpeg" },
  { name: "MUP", src: "/clients/MUP.png" }
];

export default function Projects() {
  const { lang } = useLanguage();
  const content = t[lang].projects;

  const gallery = [
    "/images/image8.jpg",
    "/images/image9.jpg",
    "/images/image10.jpg",
    "/images/image11.jpg",
    "/images/image12.jpg",
    "/images/image13.jpg",
    "/images/image14.jpg",
    "/images/image15.jpg"
  ];

  return (
    <section id="projects" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-display font-bold text-navy mb-6">{content.title}</h2>
          <div className="w-16 h-1 bg-gold mx-auto" />
        </div>
        
        <div className="columns-1 sm:columns-2 lg:columns-4 gap-4 mb-20 space-y-4">
          {gallery.map((img, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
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
