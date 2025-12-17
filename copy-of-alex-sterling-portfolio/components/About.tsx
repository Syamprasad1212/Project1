import React from 'react';
import Section from './Section';
import { PERSONAL_DETAILS } from '../constants';

const About: React.FC = () => {
  return (
    <Section id="about" className="bg-dark-bg">
      <div className="grid md:grid-cols-2 gap-12 items-center">
        <div className="relative group">
          <div className="absolute -inset-1 bg-gradient-to-r from-brand-500 to-purple-600 rounded-2xl blur opacity-25 group-hover:opacity-75 transition duration-1000 group-hover:duration-200"></div>
          <div className="relative aspect-square rounded-2xl overflow-hidden bg-dark-card border border-white/10">
             <img 
               src="https://picsum.photos/800/800?grayscale" 
               alt={PERSONAL_DETAILS.name} 
               className="object-cover w-full h-full hover:scale-105 transition-transform duration-500"
             />
          </div>
        </div>
        
        <div>
          <h2 className="text-3xl font-bold mb-6 flex items-center gap-3">
            <span className="w-12 h-1 bg-brand-500 rounded-full"></span>
            About Me
          </h2>
          <p className="text-dark-muted text-lg leading-relaxed mb-6">
            {PERSONAL_DETAILS.about}
          </p>
          <div className="grid grid-cols-2 gap-4 mb-8">
            <div className="p-4 rounded-lg bg-dark-card border border-white/5">
              <h3 className="text-3xl font-bold text-brand-500 mb-1">6+</h3>
              <p className="text-sm text-dark-muted">Years Experience</p>
            </div>
            <div className="p-4 rounded-lg bg-dark-card border border-white/5">
              <h3 className="text-3xl font-bold text-purple-500 mb-1">50+</h3>
              <p className="text-sm text-dark-muted">Projects Completed</p>
            </div>
          </div>
          <a href="#ai-chat" className="inline-flex items-center gap-2 text-brand-400 hover:text-brand-300 transition-colors">
            Ask my AI assistant for more details <i className="fas fa-arrow-right"></i>
          </a>
        </div>
      </div>
    </Section>
  );
};

export default About;