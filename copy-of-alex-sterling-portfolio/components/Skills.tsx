import React from 'react';
import Section from './Section';
import { SKILLS } from '../constants';

const Skills: React.FC = () => {
  return (
    <Section id="skills" className="bg-dark-bg/50">
       <div className="text-center mb-16">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">Technical Proficiency</h2>
        <p className="text-dark-muted max-w-2xl mx-auto">
          A collection of tools and technologies I use to build scalable products.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {SKILLS.map((skillGroup, index) => (
          <div key={index} className="bg-dark-card p-6 rounded-xl border border-white/5 hover:border-brand-500/30 transition-all hover:-translate-y-1">
            <h3 className="text-xl font-semibold mb-4 text-white">{skillGroup.category}</h3>
            <div className="flex flex-wrap gap-2">
              {skillGroup.items.map((skill) => (
                <span 
                  key={skill} 
                  className="px-3 py-1 text-sm rounded-md bg-white/5 text-dark-muted border border-white/5 hover:bg-white/10 hover:text-white transition-colors cursor-default"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
};

export default Skills;