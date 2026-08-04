import { useState, useEffect } from 'react';
import { MessageCircle } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { t } from '../data/translations';
import { motion } from 'motion/react';

export default function FloatingWhatsApp() {
  const { lang } = useLanguage();
  const text = t[lang].contact.whatsapp;
  
  const [displayText, setDisplayText] = useState('');
  const [isTyping, setIsTyping] = useState(true);

  useEffect(() => {
    let timeout: NodeJS.Timeout;
    
    if (isTyping) {
      if (displayText.length < text.length) {
        timeout = setTimeout(() => {
          setDisplayText(text.slice(0, displayText.length + 1));
        }, 100);
      } else {
        timeout = setTimeout(() => {
          setIsTyping(false);
        }, 3000);
      }
    } else {
      if (displayText.length > 0) {
        timeout = setTimeout(() => {
          setDisplayText(text.slice(0, displayText.length - 1));
        }, 50);
      } else {
        timeout = setTimeout(() => {
          setIsTyping(true);
        }, 1000);
      }
    }

    return () => clearTimeout(timeout);
  }, [displayText, isTyping, text]);

  // Reset when language changes
  useEffect(() => {
    setDisplayText('');
    setIsTyping(true);
  }, [lang]);

  return (
    <a
      href="https://wa.me/201000412119"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 end-6 z-50 flex items-center gap-3 bg-white border border-gray-100 px-2 py-2 pe-6 rounded-full shadow-xl hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 no-print"
    >
      <motion.div
        animate={{ 
          scale: [1, 1.1, 1],
          rotate: [0, -10, 10, -10, 0]
        }}
        transition={{ duration: 2, repeat: Infinity, repeatDelay: 1 }}
        className="w-12 h-12 bg-[#25D366] rounded-full flex items-center justify-center shrink-0"
      >
        <MessageCircle className="w-6 h-6 text-white fill-current" />
      </motion.div>
      <div className="flex flex-col items-start min-w-[100px] h-5 justify-center overflow-hidden">
        <span className="text-sm font-display font-medium text-navy whitespace-nowrap flex items-center">
          {displayText}
          <motion.span 
            animate={{ opacity: [1, 0] }} 
            transition={{ duration: 0.8, repeat: Infinity }}
            className="inline-block w-0.5 h-4 bg-[#25D366] ms-1"
          />
        </span>
      </div>
    </a>
  );
}
