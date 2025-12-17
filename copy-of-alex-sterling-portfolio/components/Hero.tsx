import React from 'react';
import { PERSONAL_DETAILS, SOCIAL_LINKS } from '../constants';

const Hero: React.FC = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      {/* Background Blobs */}
      <div className="absolute top-0 -left-4 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob"></div>
      <div className="absolute top-0 -right-4 w-72 h-72 bg-brand-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-2000"></div>
      <div className="absolute -bottom-8 left-20 w-72 h-72 bg-pink-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-4000"></div>

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <p className="text-brand-500 font-medium mb-4 tracking-wider uppercase text-sm">
          Welcome to my portfolio
        </p>
        <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight">
          Hi, I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-500 via-purple-500 to-pink-500">{PERSONAL_DETAILS.name}</span>
        </h1>
        <h2 className="text-2xl md:text-4xl text-dark-muted mb-8 font-light">
          {PERSONAL_DETAILS.role}
        </h2>
        <p className="text-dark-muted text-lg max-w-2xl mx-auto mb-10 leading-relaxed">
          {PERSONAL_DETAILS.tagline}
        </p>
        
        <div className="flex flex-col md:flex-row gap-4 justify-center items-center">
          <a href="#projects" className="px-8 py-3 rounded-lg bg-brand-600 hover:bg-brand-500 text-white font-medium transition-all shadow-lg shadow-brand-500/25 w-full md:w-auto">
            View My Work
          </a>
          <a href="#contact" className="px-8 py-3 rounded-lg border border-white/10 hover:bg-white/5 text-white font-medium transition-all w-full md:w-auto">
            Contact Me
          </a>
        </div>

        <div className="mt-12 flex gap-6 justify-center">
          {SOCIAL_LINKS.map((link) => (
            <a 
              key={link.platform} 
              href={link.url} 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-dark-muted hover:text-white text-2xl transition-transform hover:-translate-y-1"
              aria-label={link.platform}
            >
              <i className={link.icon}></i>
            </a>
          ))}
        </div>
      </div>
      
      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce text-dark-muted">
        <i className="fas fa-chevron-down"></i>
      </div>
    </section>
  );
};

export default Hero;