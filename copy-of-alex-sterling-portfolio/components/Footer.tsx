import React from 'react';
import { PERSONAL_DETAILS } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="py-8 border-t border-white/5 bg-dark-bg text-center">
      <p className="text-dark-muted text-sm">
        © {new Date().getFullYear()} {PERSONAL_DETAILS.name}. All rights reserved.
      </p>
      <p className="text-xs text-dark-muted mt-2 opacity-50">
        Built with React, Tailwind, and Gemini AI.
      </p>
    </footer>
  );
};

export default Footer;