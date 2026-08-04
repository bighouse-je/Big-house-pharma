import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { t } from '../data/translations';
import { Globe } from 'lucide-react';

export default function Navbar() {
  const { lang, toggleLang } = useLanguage();
  const content = t[lang].nav;

  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav className="fixed top-0 w-full z-50 bg-white/90 backdrop-blur-md border-b border-gray-100 no-print transition-all duration-300">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <a href="#" className="flex items-center gap-3">
          <img src="/logo.png" alt="Big House Pharma" className="h-12 w-auto object-contain" />
        </a>
        
        <div className="hidden md:flex items-center gap-8">
          {[
            { id: 'about', label: content.about },
            { id: 'services', label: content.services },
            { id: 'products', label: content.products },
            { id: 'projects', label: content.projects },
            { id: 'contact', label: content.contact },
          ].map((item) => (
            <a 
              key={item.id} 
              href={`#${item.id}`}
              onClick={(e) => handleScroll(e, item.id)}
              className="text-sm font-medium text-navy/70 hover:text-navy transition-colors"
            >
              {item.label}
            </a>
          ))}
        </div>

        <button 
          onClick={toggleLang}
          className="flex items-center gap-2 px-4 py-2 rounded-full border border-gray-200 hover:border-gold hover:text-gold transition-colors text-sm font-medium text-navy"
        >
          <Globe className="w-4 h-4" />
          {lang === 'en' ? 'العربية' : 'English'}
        </button>
      </div>
    </nav>
  );
}
