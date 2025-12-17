import React, { useState, useEffect } from 'react';
import { NAV_LINKS, PERSONAL_DETAILS } from '../constants';

const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-dark-bg/90 backdrop-blur-md shadow-lg border-b border-white/10' : 'bg-transparent'}`}>
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24 flex justify-between items-center h-20">
        <a href="#" className="text-2xl font-bold bg-gradient-to-r from-brand-500 to-purple-500 bg-clip-text text-transparent">
          {PERSONAL_DETAILS.name.split(' ')[0]}<span className="text-white">.dev</span>
        </a>

        {/* Desktop Menu */}
        <div className="hidden md:flex gap-8">
          {NAV_LINKS.map((link) => (
            <a 
              key={link.name} 
              href={link.href}
              className="text-dark-muted hover:text-brand-500 transition-colors font-medium text-sm"
            >
              {link.name}
            </a>
          ))}
          <a href={PERSONAL_DETAILS.resumeLink} className="text-sm font-medium px-4 py-2 rounded-full border border-brand-500 text-brand-500 hover:bg-brand-500 hover:text-white transition-all">
            Resume
          </a>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-white text-2xl"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <i className={`fas ${menuOpen ? 'fa-times' : 'fa-bars'}`}></i>
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-dark-card border-b border-white/10 absolute w-full">
          <div className="flex flex-col p-6 gap-4">
             {NAV_LINKS.map((link) => (
              <a 
                key={link.name} 
                href={link.href}
                className="text-dark-text hover:text-brand-500 py-2"
                onClick={() => setMenuOpen(false)}
              >
                {link.name}
              </a>
            ))}
            <a href={PERSONAL_DETAILS.resumeLink} className="text-center font-medium px-4 py-2 rounded-lg bg-brand-500 text-white hover:bg-brand-600 transition-all">
              Download Resume
            </a>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;