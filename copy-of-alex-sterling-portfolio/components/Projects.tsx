import React from 'react';
import Section from './Section';
import { PROJECTS } from '../constants';

const Projects: React.FC = () => {
  return (
    <Section id="projects">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">Featured Projects</h2>
        <p className="text-dark-muted max-w-2xl mx-auto">
          Selected works that demonstrate my ability to solve complex problems.
        </p>
      </div>

      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {PROJECTS.map((project) => (
          <article key={project.id} className="group bg-dark-card rounded-xl overflow-hidden border border-white/5 hover:border-brand-500/30 transition-all hover:shadow-xl hover:shadow-brand-900/20 flex flex-col">
            <div className="relative overflow-hidden h-48">
              <div className="absolute inset-0 bg-brand-900/20 group-hover:bg-transparent transition-colors z-10"></div>
              <img 
                src={project.image} 
                alt={project.title} 
                className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
              />
            </div>
            
            <div className="p-6 flex-1 flex flex-col">
              <h3 className="text-xl font-bold mb-2 group-hover:text-brand-400 transition-colors">
                {project.title}
              </h3>
              <p className="text-dark-muted text-sm mb-4 line-clamp-3">
                {project.problem}
              </p>
              
              <div className="mb-4">
                <p className="text-xs font-semibold text-white/60 mb-2 uppercase tracking-wide">Key Outcome</p>
                <p className="text-sm text-green-400">{project.outcome}</p>
              </div>

              <div className="mt-auto">
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tech.slice(0, 3).map(t => (
                    <span key={t} className="text-xs px-2 py-1 rounded bg-white/5 text-dark-muted">{t}</span>
                  ))}
                  {project.tech.length > 3 && <span className="text-xs px-2 py-1 text-dark-muted">+{project.tech.length - 3}</span>}
                </div>

                <div className="flex gap-4">
                  {project.githubLink && (
                    <a href={project.githubLink} className="text-sm flex items-center gap-2 text-white hover:text-brand-400 transition-colors">
                      <i className="fab fa-github"></i> Code
                    </a>
                  )}
                   {project.liveLink && (
                    <a href={project.liveLink} className="text-sm flex items-center gap-2 text-white hover:text-brand-400 transition-colors">
                      <i className="fas fa-external-link-alt"></i> Live Demo
                    </a>
                  )}
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
};

export default Projects;