import React from 'react';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import Hero from './components/sections/Hero';
import About from './components/sections/About';
import Methodology from './components/sections/Methodology';
import Solutions from './components/sections/Solutions';
import Onboarding from './components/sections/Onboarding';
import ContactCTA from './components/sections/ContactCTA';
import TranslateButton from './components/ui/TranslateButton';

import SmoothScroll from './components/layout/SmoothScroll';

function App() {
  const [isLoaded, setIsLoaded] = React.useState(false);

  React.useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoaded(true);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <SmoothScroll>
      <div className={`min-h-screen bg-brand-dark flex flex-col font-inter transition-opacity duration-1000 ${isLoaded ? 'opacity-100' : 'opacity-0'}`}>
        <Header isLoaded={isLoaded} />
        <main className="flex-grow">
          <Hero isLoaded={isLoaded} />
          <About />
          <Methodology />
          <Solutions />
          <Onboarding />
          <ContactCTA />
        </main>
        <Footer />
        <TranslateButton />
      </div>
    </SmoothScroll>
  );
}

export default App;
