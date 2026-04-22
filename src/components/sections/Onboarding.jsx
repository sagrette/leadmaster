import React from 'react';
import { useLanguage } from '../../context/LanguageContext';

const Onboarding = () => {
  const { content } = useLanguage();
  return (
    <section id="onboarding" className="py-24 bg-[#080b14] relative">
      <div className="container mx-auto px-4 md:px-8 max-w-7xl">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-brand-accent font-semibold tracking-wider uppercase mb-4">{content.onboarding.badge}</h2>
          <h3 className="text-4xl md:text-5xl font-bold text-white mb-6 font-outfit">
            {content.onboarding.titleLine1} <span className="text-gradient">{content.onboarding.titleHighlight}</span>
          </h3>
          <p className="text-brand-muted text-lg">
            {content.onboarding.description}
          </p>
        </div>

        <div className="relative">
          {/* Connecting Line (Desktop) */}
          <div className="hidden md:block absolute top-1/2 left-0 w-full h-[1px] bg-gradient-to-r from-brand-primary/10 via-brand-accent/30 to-brand-primary/10 -translate-y-1/2" />
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-6 relative z-10">
            {content.onboarding.steps.map((step, idx) => (
              <div key={idx} className="relative flex flex-col items-center text-center">
                
                <div className="w-16 h-16 rounded-full bg-brand-dark border-2 border-brand-accent flex items-center justify-center mb-6 shadow-[0_0_20px_rgba(255,118,94,0.2)]">
                  <span className="text-xl font-bold text-white font-outfit">{step.num}</span>
                </div>
                
                <h4 className="text-xl font-bold text-white mb-3">{step.title}</h4>
                <p className="text-brand-muted text-sm leading-relaxed max-w-[250px]">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Onboarding;
