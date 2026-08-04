import { useLanguage } from '../context/LanguageContext';
import { t } from '../data/translations';
import { MapPin, Phone, Mail } from 'lucide-react';

export default function Footer() {
  const { lang } = useLanguage();
  const content = t[lang].contact;

  return (
    <footer id="contact" className="bg-surface pt-24 pb-12 border-t-[0.5px] border-gray-200">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 mb-16">
          <div>
            <div className="flex items-center mb-6">
              <img src="/logo.png" alt="Big House Pharma" className="h-16 w-auto object-contain" />
            </div>
            <h3 className="text-2xl font-display font-bold text-navy mb-4">{content.title}</h3>
            <p className="text-gray-500 font-light mb-8 max-w-sm">{content.slogan}</p>
          </div>

          <div className="flex flex-col gap-6 justify-center">
            <a 
              href="https://wa.me/201000412119" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center gap-4 p-4 border-[0.5px] border-gray-200 rounded-sm hover:border-gold hover:shadow-md transition-all duration-300 bg-white group"
            >
              <div className="w-12 h-12 bg-surface flex items-center justify-center text-navy group-hover:text-gold transition-colors">
                <Phone className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs text-gray-400 uppercase tracking-wider mb-1 font-medium">Phone / WhatsApp</p>
                <p className="font-display font-bold text-navy text-lg">{content.phone}</p>
              </div>
            </a>

            <a 
              href={`mailto:${content.email}`}
              className="flex items-center gap-4 p-4 border-[0.5px] border-gray-200 rounded-sm hover:border-gold hover:shadow-md transition-all duration-300 bg-white group"
            >
              <div className="w-12 h-12 bg-surface flex items-center justify-center text-navy group-hover:text-gold transition-colors">
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs text-gray-400 uppercase tracking-wider mb-1 font-medium">Email</p>
                <p className="font-display font-bold text-navy text-lg">{content.email}</p>
              </div>
            </a>

            <div className="flex items-center gap-4 p-4 border-[0.5px] border-gray-200 rounded-sm bg-white">
              <div className="w-12 h-12 bg-surface flex items-center justify-center text-navy shrink-0">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs text-gray-400 uppercase tracking-wider mb-1 font-medium">Address</p>
                <p className="font-display font-bold text-navy text-sm md:text-base">{content.address}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="text-center border-t-[0.5px] border-gray-200 pt-8 text-gray-400 text-sm font-light">
          © {new Date().getFullYear()} Big House Pharma. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
