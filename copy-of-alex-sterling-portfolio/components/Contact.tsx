import React from 'react';
import Section from './Section';
import { PERSONAL_DETAILS } from '../constants';

const Contact: React.FC = () => {
  return (
    <Section id="contact">
      <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-12">
        <div>
          <h2 className="text-3xl font-bold mb-4">Let's Connect</h2>
          <p className="text-dark-muted mb-8">
            I'm currently open to new opportunities. Whether you have a question or just want to say hi, I'll try my best to get back to you!
          </p>
          
          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-brand-500/10 flex items-center justify-center text-brand-400">
                <i className="fas fa-envelope text-xl"></i>
              </div>
              <div>
                <p className="text-sm text-dark-muted">Email</p>
                <a href={`mailto:${PERSONAL_DETAILS.email}`} className="text-white hover:text-brand-400 transition-colors">
                  {PERSONAL_DETAILS.email}
                </a>
              </div>
            </div>
             <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-brand-500/10 flex items-center justify-center text-brand-400">
                <i className="fas fa-map-marker-alt text-xl"></i>
              </div>
              <div>
                <p className="text-sm text-dark-muted">Location</p>
                <p className="text-white">
                  {PERSONAL_DETAILS.location}
                </p>
              </div>
            </div>
          </div>
        </div>

        <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-dark-muted mb-1">Name</label>
            <input 
              type="text" 
              id="name" 
              className="w-full bg-dark-card border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-brand-500 transition-colors"
              placeholder="Your Name"
            />
          </div>
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-dark-muted mb-1">Email</label>
            <input 
              type="email" 
              id="email" 
              className="w-full bg-dark-card border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-brand-500 transition-colors"
              placeholder="your@email.com"
            />
          </div>
          <div>
            <label htmlFor="message" className="block text-sm font-medium text-dark-muted mb-1">Message</label>
            <textarea 
              id="message" 
              rows={4}
              className="w-full bg-dark-card border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-brand-500 transition-colors"
              placeholder="What's on your mind?"
            ></textarea>
          </div>
          <button type="submit" className="w-full bg-gradient-to-r from-brand-600 to-purple-600 text-white font-medium py-3 rounded-lg hover:opacity-90 transition-opacity">
            Send Message
          </button>
        </form>
      </div>
    </Section>
  );
};

export default Contact;