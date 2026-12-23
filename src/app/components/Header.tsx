import React from 'react';
import logo from "../../imports/fb-logo.webp";
import { LanguageSwitcher } from './LanguageSwitcher';

export const Header: React.FC = () => {
  return (
    <header className="fb-site-header bg-white/80 backdrop-blur-sm border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <img
              src={logo}
              width={375}
              height={375}
              alt="FantasyBox logo"
              className="h-12 w-auto md:h-14"
          />
        <LanguageSwitcher />
      </div>
    </header>
  );
};

