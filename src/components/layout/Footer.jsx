import React, { useState } from 'react';
import { Rocket, Mail, Phone, Instagram } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

const Footer = () => {
  const { content } = useLanguage();
  const [copied, setCopied] = useState(false);
  const handleSmoothScroll = (e, targetId) => {
    e.preventDefault();
    const id = targetId.startsWith('#') ? targetId.substring(1) : targetId;
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleCopy = (e, text) => {
    e.preventDefault();
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => {
      setCopied(false);
    }, 2000);
  };

  return (
    <footer className="bg-[#05080f] border-t border-white/5 pt-16 pb-8">
      <div className="container mx-auto px-4 md:px-8 max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <img src={content.global.logoImage} alt="Logo" className="w-12 h-12 object-contain brightness-125 drop-shadow-[0_0_15px_rgba(0,240,255,1)]" />
              <span className="text-2xl font-outfit font-bold tracking-wider text-white">
                {content.global.logoTextFirst}
                <span className="text-brand-primary">{content.global.logoTextHighlight}</span>
              </span>
            </div>
            <p className="text-brand-muted max-w-md leading-relaxed">
              {content.global.footerDescription}
            </p>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-6">Navegação</h4>
            <ul className="flex flex-col gap-3 text-brand-muted">
              {content.header.navLinks.slice(0, 4).map((link) => (
                <li key={link.name}>
                  <a 
                    href={link.href} 
                    className="hover:text-brand-accent transition-colors duration-300"
                    onClick={(e) => handleSmoothScroll(e, link.href)}
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-6">Contato</h4>
            <ul className="flex flex-col gap-4 text-brand-muted">
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-brand-secondary" />
                <button onClick={(e) => handleCopy(e, content.global.whatsapp)} className="hover:text-white transition-colors cursor-pointer text-left">
                  {content.global.whatsapp}
                </button>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-brand-secondary" />
                <a href={`mailto:${content.global.email}`} onClick={(e) => handleCopy(e, content.global.email)} className="hover:text-white transition-colors cursor-pointer">
                  {content.global.email}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Instagram className="w-5 h-5 text-brand-secondary" />
                <a href={content.global.instagramUrl} target="_blank" rel="noreferrer" className="hover:text-white transition-colors">
                  {content.global.instagramHandle}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row items-center justify-between text-sm text-brand-muted">
          <p>&copy; {new Date().getFullYear()} {content.global.companyName}. Todos os direitos reservados.</p>
          <p className="mt-2 md:mt-0">Dev by <a href="https://sagrette.myportfolio.com/" target="_blank" rel="noreferrer" className="text-brand-primary hover:text-brand-accent transition-colors">Sagrette</a></p>
        </div>
      </div>

      {/* Futuristic Toast Notification */}
      <div 
        className={`fixed bottom-8 left-1/2 -translate-x-1/2 z-[100] px-8 py-4 rounded-2xl bg-[#080b14]/90 backdrop-blur-md border border-brand-accent/50 shadow-[0_0_30px_rgba(255,118,94,0.4)] text-white font-semibold tracking-wide font-outfit flex items-center gap-3 transition-all duration-500 pointer-events-none ${copied ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-4 scale-95'}`}
      >
        <div className="w-2 h-2 rounded-full bg-brand-accent animate-pulse shadow-[0_0_8px_rgba(255,118,94,0.8)]" />
        Copiado para a área de transferência!
      </div>
    </footer>
  );
};

export default Footer;
