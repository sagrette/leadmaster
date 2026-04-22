import React, { useState, useEffect } from 'react';
import { Menu, X, Rocket } from 'lucide-react';
import Button from '../ui/Button';
import { useLanguage } from '../../context/LanguageContext';

const Header = ({ isLoaded = true }) => {
  const { content } = useLanguage();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [typedChars, setTypedChars] = useState(0);

  const fullText1 = content.global.logoTextFirst;
  const fullText2 = content.global.logoTextHighlight;
  const totalLength = fullText1.length + fullText2.length;

  useEffect(() => {
    if (!isLoaded) return;
    const interval = setInterval(() => {
      setTypedChars(prev => {
        if (prev >= totalLength) {
          clearInterval(interval);
          return totalLength;
        }
        return prev + 1;
      });
    }, 1500 / totalLength);
    return () => clearInterval(interval);
  }, [isLoaded, totalLength]);

  const currentText1 = fullText1.substring(0, typedChars);
  const currentText2 = fullText2.substring(0, Math.max(0, typedChars - fullText1.length));

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSmoothScroll = (e, targetId) => {
    e.preventDefault();
    const id = targetId.startsWith('#') ? targetId.substring(1) : targetId;
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
      setMobileMenuOpen(false);
    }
  };

  return (
    <header className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-brand-dark/90 backdrop-blur-md py-4' : 'bg-transparent py-6'}`}>
      <div className="container mx-auto px-4 md:px-8 max-w-7xl">
        <div className="flex items-center justify-between">
          <div 
            className={`flex items-center gap-2 cursor-pointer transition-all duration-1000 transform ${isLoaded ? 'translate-y-0 opacity-100' : '-translate-y-10 opacity-0'}`}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            <img src={content.global.logoImage} alt="Logo" className="w-12 h-12 object-contain brightness-125 drop-shadow-[0_0_15px_rgba(0,240,255,1)]" />
            <span className="text-2xl font-outfit font-bold tracking-wider text-white min-w-[150px]">
              {currentText1}
              <span className="text-brand-primary">{currentText2}</span>
            </span>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            <ul className="flex gap-8 text-sm font-medium text-brand-muted">
              {content.header.navLinks.map((link) => (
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
            <Button href="#contact" onClick={(e) => handleSmoothScroll(e, 'contact')} variant="outline">{content.header.ctaButton}</Button>
          </nav>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden text-white"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-brand-dark border-b border-white/10 py-4 px-4 shadow-2xl">
          <ul className="flex flex-col gap-4 text-center">
            {content.header.navLinks.map((link) => (
              <li key={link.name}>
                <a
                  href={link.href}
                  className="block py-2 text-brand-text hover:text-brand-accent transition-colors duration-300"
                  onClick={(e) => handleSmoothScroll(e, link.href)}
                >
                  {link.name}
                </a>
              </li>
            ))}
            <li>
              <Button href="#contact" onClick={(e) => handleSmoothScroll(e, 'contact')} variant="primary" className="w-full mt-2">{content.header.ctaButton}</Button>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
};

export default Header;
