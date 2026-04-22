import React from 'react';
import { Target, TrendingUp, Cpu } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

const About = () => {
  const { content } = useLanguage();
  const renderIcon = (idx) => {
    switch(idx) {
      case 0: return <Target className="w-6 h-6 text-brand-primary" />;
      case 1: return <TrendingUp className="w-6 h-6 text-brand-secondary" />;
      case 2: return <Cpu className="w-6 h-6 text-brand-primary" />;
      default: return <Target className="w-6 h-6 text-brand-primary" />;
    }
  };

  return (
    <section id="about" className="py-24 bg-brand-dark relative">
      <div className="container mx-auto px-4 md:px-8 max-w-7xl">
        
        {/* Top Section: Text and CEO Photo */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-16">
          
          {/* Content (Left) */}
          <div>
            <h2 className="text-brand-accent font-semibold tracking-wider uppercase mb-4">{content.about.badge}</h2>
            <h3 className="text-4xl md:text-5xl font-bold text-white mb-8 font-outfit leading-tight">
              {content.about.titleLine1} <span className="text-gradient">{content.about.titleHighlight}</span>
            </h3>
            
            <p className="text-brand-muted text-lg leading-relaxed mb-8">
              {content.about.description}
            </p>
            
            <div className="p-6 glass-card border-l-4 border-l-brand-accent">
              <p className="text-white font-medium">
                "{content.about.quote}"
              </p>
            </div>
          </div>
          
          {/* CEO Photo (Right) */}
          <div className="relative">
            <div className="absolute inset-0 bg-brand-primary/10 blur-[80px] rounded-full" />
            <div className="relative z-10 rounded-3xl overflow-hidden border border-brand-primary/30 shadow-[0_0_30px_rgba(0,240,255,0.15)] glass-card p-2">
              <img 
                src={content.about.ceoImage} 
                alt={content.global.ceoName} 
                className="w-full h-auto rounded-2xl object-cover opacity-90 hover:opacity-100 transition-opacity duration-500"
              />
            </div>
          </div>
          
        </div>

        {/* Bottom Section: Horizontal Pillars */}
        <div className="pt-8 border-t border-white/5">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative">
            {content.about.differentials.map((diff, idx) => (
              <div key={idx} className="glass-card p-8 relative z-10 flex flex-col items-center text-center group">
                <div className="w-14 h-14 rounded-2xl bg-brand-primary/10 flex items-center justify-center mb-6 shadow-[0_0_15px_rgba(0,240,255,0.1)] group-hover:scale-110 transition-transform duration-300">
                  {renderIcon(idx)}
                </div>
                <h4 className="text-xl font-bold text-white mb-3">{diff.title}</h4>
                <p className="text-brand-muted">{diff.desc}</p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default About;
