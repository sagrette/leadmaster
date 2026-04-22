import React from 'react';
import { Map, LineChart, Target, Zap, Rocket, CheckCircle2 } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

const Methodology = () => {
  const { content } = useLanguage();
  const renderIcon = (idx) => {
    switch(idx) {
      case 0: return <Map className="w-8 h-8" />;
      case 1: return <LineChart className="w-8 h-8" />;
      case 2: return <Target className="w-8 h-8" />;
      case 3: return <Zap className="w-8 h-8" />;
      case 4: return <Rocket className="w-8 h-8" />;
      case 5: return <CheckCircle2 className="w-8 h-8" />;
      default: return <Map className="w-8 h-8" />;
    }
  };

  return (
    <section id="methodology" className="py-24 bg-[#080b14] relative border-y border-white/5">
      <div className="container mx-auto px-4 md:px-8 max-w-7xl">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-brand-accent font-semibold tracking-wider uppercase mb-4">{content.methodology.badge}</h2>
          <h3 className="text-4xl md:text-5xl font-bold text-white mb-6 font-outfit">
            {content.methodology.titleLine1} <span className="text-gradient">{content.methodology.titleHighlight}</span> {content.methodology.titleLine2}
          </h3>
          <p className="text-brand-muted text-lg">
            {content.methodology.description}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {content.methodology.steps.map((step, idx) => (
            <div key={idx} className="glass-card p-8 group relative overflow-hidden">
              <div 
                className="absolute -right-4 -top-4 text-[166px] font-black text-[#ff765e] opacity-60 [text-shadow:_0_0_10px_rgba(255,118,94,0.8)] group-hover:opacity-100 group-hover:[text-shadow:_0_0_5px_#ff765e,_0_0_15px_#ff765e] transition-all duration-500 pointer-events-none font-outfit leading-none"
                style={{ WebkitMaskImage: 'linear-gradient(to bottom, black 40%, transparent 90%)', maskImage: 'linear-gradient(to bottom, black 40%, transparent 90%)' }}
              >
                {step.letter}
              </div>
              
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-brand-primary/20 to-brand-secondary/20 flex items-center justify-center text-brand-primary mb-6 group-hover:scale-110 transition-transform duration-300">
                {renderIcon(idx)}
              </div>
              
              <h4 className="text-2xl font-bold text-white mb-4 relative z-10">{step.title}</h4>
              
              {/* Decorative line */}
              <div className="h-1 w-12 bg-brand-primary/30 group-hover:w-full group-hover:bg-brand-primary transition-all duration-500 rounded-full" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Methodology;
