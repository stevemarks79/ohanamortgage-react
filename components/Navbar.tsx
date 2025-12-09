import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS, BRAND_ASSETS } from '../constants';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-ohana-dark/90 backdrop-blur-md border-b border-ohana-card py-2' : 'bg-transparent py-4'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center cursor-pointer" onClick={() => window.scrollTo(0, 0)}>
            <img 
              src={BRAND_ASSETS.logoFullWhite} 
              alt="ʻOhana Mortgage Team" 
              className="h-10 md:h-12 w-auto object-contain transition-transform hover:scale-105"
            />
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {NAV_LINKS.map((link) => {
              const Icon = link.icon;
              return (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-slate-300 hover:text-white font-medium transition-colors duration-200 flex items-center gap-2 group"
                >
                  <Icon className="w-4 h-4 text-ohana-aqua opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all duration-300" />
                  {link.name}
                </a>
              );
            })}
            <a
              href="#process"
              className="bg-gradient-to-r from-ohana-purple to-ohana-pink text-white px-6 py-2.5 rounded-full font-bold shadow-lg shadow-purple-900/50 transition-all hover:scale-105 active:scale-95 hover:shadow-purple-500/30"
            >
              Get Pre-Approved
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-slate-300 hover:text-white p-2 focus:outline-none"
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isOpen && (
        <div className="md:hidden absolute top-20 left-0 w-full bg-ohana-card border-b border-slate-800 shadow-xl animate-in slide-in-from-top-5 fade-in duration-200">
          <div className="px-4 pt-2 pb-6 space-y-2">
            {NAV_LINKS.map((link) => {
              const Icon = link.icon;
              return (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="block px-3 py-3 rounded-md text-base font-medium text-slate-300 hover:text-white hover:bg-white/5 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-ohana-aqua"><Icon className="w-5 h-5" /></span>
                    {link.name}
                  </div>
                </a>
              );
            })}
            <div className="pt-4 mt-2 border-t border-slate-700">
              <a
                href="#process"
                onClick={() => setIsOpen(false)}
                className="block w-full text-center bg-gradient-to-r from-ohana-purple to-ohana-pink text-white px-5 py-3 rounded-xl font-bold shadow-md active:scale-95 transition-transform"
              >
                Get Pre-Approved
              </a>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;