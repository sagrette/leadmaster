import React from 'react';
import { MousePointerClick, RefreshCcw, Lightbulb } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

const Solutions = () => {
  const { content } = useLanguage();
  const renderIcon = (idx) => {
    switch(idx) {
      case 0: return <MousePointerClick className="w-10 h-10" />;
      case 1: return <RefreshCcw className="w-10 h-10" />;
      case 2: return <Lightbulb className="w-10 h-10" />;
      default: return <MousePointerClick className="w-10 h-10" />;
    }
  };

  return (
    <section id="solutions" className="py-24 bg-brand-dark relative">
      <div className="absolute top-0 inset-x-0 h-px w-full bg-gradient-to-r from-transparent via-brand-primary/50 to-transparent" />
      
      <div className="container mx-auto px-4 md:px-8 max-w-7xl">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-brand-accent font-semibold tracking-wider uppercase mb-4">{content.solutions.badge}</h2>
          <h3 className="text-4xl md:text-5xl font-bold text-white mb-6 font-outfit">
            {content.solutions.titleLine1} <span className="text-gradient">{content.solutions.titleHighlight}</span>
          </h3>
          <p className="text-brand-muted text-lg">
            {content.solutions.description}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {content.solutions.items.map((sol, idx) => (
            <div key={idx} className="glass-card p-10 flex flex-col h-full relative group border-t-4 border-t-transparent hover:border-t-brand-accent transition-all">
              
              <div className="w-20 h-20 rounded-full bg-brand-dark border border-white/10 flex items-center justify-center text-brand-primary mb-8 group-hover:bg-brand-primary group-hover:text-brand-dark transition-colors duration-300 shadow-[0_0_20px_rgba(0,240,255,0.1)] group-hover:shadow-[0_0_30px_rgba(0,240,255,0.4)]">
                {renderIcon(idx)}
              </div>
              
              <h4 className="text-2xl font-bold text-white mb-4 font-outfit">{sol.title}</h4>
              <p className="text-brand-muted leading-relaxed mb-8 flex-grow">
                {sol.desc}
              </p>
              
              <ul className="space-y-3 mt-auto pt-8 border-t border-white/10">
                {sol.features.map((feat, fidx) => (
                  <li key={fidx} className="flex items-center text-sm text-brand-text">
                    <div className="w-1.5 h-1.5 rounded-full bg-brand-accent mr-3" />
                    {feat}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Solutions;
