
import React, { useState, useEffect } from 'react';

const Header: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 py-4 ${
        scrolled ? 'py-3' : 'py-6'
      }`}
    >
      <div className={`max-w-7xl mx-auto rounded-full glass px-8 py-3 flex items-center justify-between transition-all duration-300 ${
        scrolled ? 'shadow-2xl shadow-blue-500/10 border-white/20' : 'border-white/10'
      }`}>
        <div 
          className="text-2xl font-extrabold tracking-tighter text-white cursor-pointer"
          onClick={() => scrollTo('hero')}
        >
          HYENA<span className="text-blue-500">AI</span>
        </div>

        <nav className="hidden md:flex items-center gap-8">
          {['Home', 'Features', 'Plans', 'Contact'].map((item) => (
            <button
              key={item}
              onClick={() => scrollTo(item.toLowerCase())}
              className="text-sm font-medium text-slate-300 hover:text-white transition-colors"
            >
              {item}
            </button>
          ))}
        </nav>

        <button 
          onClick={() => scrollTo('plans')}
          className="bg-gradient-premium text-white px-5 py-2 rounded-full text-sm font-semibold hover:opacity-90 transition-opacity"
        >
          Get Started
        </button>
      </div>
    </header>
  );
};

export default Header;
