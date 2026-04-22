import React from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { Globe } from 'lucide-react';

const TranslateButton = () => {
  const { language, toggleLanguage } = useLanguage();

  return (
    <button
      onClick={toggleLanguage}
      className="fixed bottom-8 right-8 z-[100] bg-brand-dark/80 backdrop-blur-md border border-brand-primary/30 p-4 rounded-full shadow-[0_0_20px_rgba(0,240,255,0.2)] hover:shadow-[0_0_30px_rgba(0,240,255,0.5)] hover:-translate-y-1 transition-all duration-300 group flex items-center justify-center"
      aria-label="Translate"
    >
      <Globe className="w-6 h-6 text-brand-primary group-hover:text-brand-accent transition-colors duration-300" />
      <span className="absolute -top-10 bg-brand-dark/90 text-white text-xs px-3 py-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 border border-white/10 pointer-events-none">
        {language === 'pt' ? 'English' : 'Português'}
      </span>
      <span className="absolute text-[10px] font-bold mt-8 text-brand-text group-hover:text-brand-accent transition-colors duration-300">
        {language.toUpperCase()}
      </span>
    </button>
  );
};

export default TranslateButton;
