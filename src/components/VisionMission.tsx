import { motion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';
import { t } from '../data/translations';

export default function VisionMission() {
  const { lang } = useLanguage();
  const content = t[lang].visionMission;

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
  };

  return (
    <section className="py-24 bg-[#F8F9FA] border-y border-gray-200">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid md:grid-cols-3 gap-8"
        >
          {/* Vision */}
          <motion.div variants={itemVariants} className="bg-white p-10 border-[0.5px] border-gray-200 rounded-sm hover:shadow-xl transition-shadow duration-300">
            <div className="text-4xl font-display font-bold text-gray-200 mb-6">01</div>
            <h3 className="text-2xl font-display font-bold text-navy mb-4">{content.visionTitle}</h3>
            <p className="text-gray-600 font-light leading-relaxed">{content.visionText}</p>
          </motion.div>
          
          {/* Mission */}
          <motion.div variants={itemVariants} className="bg-white p-10 border-[0.5px] border-gray-200 rounded-sm hover:shadow-xl transition-shadow duration-300">
            <div className="text-4xl font-display font-bold text-gray-200 mb-6">02</div>
            <h3 className="text-2xl font-display font-bold text-navy mb-4">{content.missionTitle}</h3>
            <p className="text-gray-600 font-light leading-relaxed">{content.missionText}</p>
          </motion.div>
          
          {/* Values */}
          <motion.div variants={itemVariants} className="bg-white p-10 border-[0.5px] border-gray-200 rounded-sm hover:shadow-xl transition-shadow duration-300">
            <div className="text-4xl font-display font-bold text-gray-200 mb-6">03</div>
            <h3 className="text-2xl font-display font-bold text-navy mb-4">{content.valuesTitle}</h3>
            <ul className="space-y-3">
              {content.values.map((val, idx) => (
                <li key={idx} className="flex items-center gap-3 font-light text-gray-600">
                  <span className="w-1.5 h-1.5 bg-gold rounded-full shrink-0" />
                  {val}
                </li>
              ))}
            </ul>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
