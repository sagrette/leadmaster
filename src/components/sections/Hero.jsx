import React, { useState, useEffect } from 'react';
import Button from '../ui/Button';
import { ArrowRight, BarChart2 } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

const Hero = ({ isLoaded = true }) => {
  const { content, language } = useLanguage();
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // O fade-out calcula a opacidade com base no scroll. Em 0px é 100%, e vai desaparecendo até 500px.
  // Multiplicamos por 0.6 para que a opacidade máxima inicial da imagem seja 60%, criando uma mesclagem perfeita.
  const opacity = Math.max(0, 1 - scrollY / 500) * 0.6;

  const scrollToContact = (e) => {
    e.preventDefault();
    const target = document.getElementById('contact');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Base Blue Pattern Background */}
      <div className="absolute inset-0 bg-hero-pattern z-0" />
      
      {/* Background Image with Blend Mode and Scroll Fade Out Effect */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat mix-blend-overlay pointer-events-none transition-opacity duration-75"
        style={{ 
          backgroundImage: "url('/hero-bg.png')",
          opacity: opacity
        }}
      />

      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-brand-primary/20 rounded-full blur-[120px] z-0" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-brand-accent/10 rounded-full blur-[120px] z-0" />
      
      <div className="container mx-auto px-4 md:px-8 max-w-7xl relative z-10">
        <div className={`max-w-6xl mx-auto text-center transition-all duration-1000 transform ${isLoaded ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-8 backdrop-blur-sm">
            <span className="flex h-2 w-2 rounded-full bg-brand-accent animate-pulse shadow-[0_0_8px_rgba(255,118,94,0.8)]"></span>
            <span className="text-sm font-medium text-brand-text">{content.hero.badgeText}</span>
          </div>
          
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold text-white leading-tight mb-8 font-outfit">
            {content.hero.headlineLine1}{language === 'en' ? <br /> : ' '}
            <span className="text-gradient">
              {content.hero.headlineLine2.split(' ')[0]}{' '}
            </span>
            <span className="text-brand-accent drop-shadow-[0_0_15px_rgba(255,118,94,0.6)]">
              {content.hero.headlineLine2.split(' ').slice(1).join(' ')}
            </span>
          </h1>
          
          <p className="text-lg md:text-xl text-brand-muted mb-12 max-w-2xl mx-auto leading-relaxed">
            {content.hero.description}
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <Button onClick={scrollToContact} variant="primary" hoverEffect="accent" className="w-full sm:w-auto transition-all duration-500 hover:!text-white hover:!shadow-[0_0_40px_rgba(255,118,94,0.8)]">
              {content.hero.ctaPrimary}
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button onClick={scrollToContact} variant="secondary" hoverEffect="accent" className="w-full sm:w-auto transition-all duration-500 hover:!border-brand-accent hover:!text-white hover:!shadow-[0_0_40px_rgba(255,118,94,0.8)]">
              <BarChart2 className="mr-2 w-5 h-5 relative z-10" />
              {content.hero.ctaSecondary}
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
