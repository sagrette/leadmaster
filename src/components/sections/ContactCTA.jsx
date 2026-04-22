import React from 'react';
import Button from '../ui/Button';
import { MessageSquare } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

const ContactCTA = () => {
  const { content } = useLanguage();
  return (
    <section id="contact" className="py-32 relative overflow-hidden">
      {/* Background with glowing effect */}
      <div className="absolute inset-0 bg-brand-dark" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-brand-primary/10 rounded-full blur-[150px] pointer-events-none" />

      <div className="container mx-auto px-4 md:px-8 max-w-5xl relative z-10">
        <div className="glass-card p-12 md:p-20 text-center rounded-[3rem] border border-brand-primary/20 relative overflow-hidden transition-all duration-700 hover:shadow-[40px_0_100px_rgba(255,118,94,0.15)]">

          <div className="absolute top-0 right-0 w-64 h-64 bg-brand-accent/15 blur-[100px]" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-brand-primary/20 blur-[100px]" />

          <div className="relative z-10">
            <h2 className="text-5xl md:text-6xl font-bold text-white mb-8 font-outfit leading-tight">
              {content.contact.titleLine1} <br />
              <span className="text-gradient">{content.contact.titleHighlight}</span>
            </h2>

            <p className="text-brand-text text-xl mb-12 max-w-2xl mx-auto">
              {content.contact.description}
            </p>

            <a href={`https://wa.me/${content.global.whatsapp.replace(/\D/g, '')}`} target="_blank" rel="noreferrer">
              <Button variant="primary" hoverEffect="accent" className="text-xl px-12 py-6 shadow-[0_0_30px_rgba(0,240,255,0.3)] transition-all duration-500 hover:!text-white hover:!shadow-[0_0_40px_rgba(255,118,94,0.6)]">
                <MessageSquare className="mr-3 w-6 h-6 relative z-10" />
                {content.contact.ctaText}
              </Button>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactCTA;
