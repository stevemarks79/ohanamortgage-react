import React from 'react';
import { Instagram, Facebook, Linkedin } from 'lucide-react';
import { BRAND_ASSETS } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="bg-ohana-dark border-t border-slate-800 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          
          <div className="col-span-1 md:col-span-1">
            <div className="mb-6">
              <img src={BRAND_ASSETS.logoFullWhite} alt="Ohana Mortgage Team" className="h-10 w-auto" />
            </div>
            <p className="text-slate-400 text-sm leading-relaxed mb-6">
              Helping families in Hawaiʻi, California, and Washington build wealth through real estate with transparency, speed, and aloha.
            </p>
            <div className="flex gap-4">
              <a href="#" className="text-slate-500 hover:text-ohana-aqua transition-colors"><Instagram size={20} /></a>
              <a href="#" className="text-slate-500 hover:text-ohana-aqua transition-colors"><Facebook size={20} /></a>
              <a href="#" className="text-slate-500 hover:text-ohana-aqua transition-colors"><Linkedin size={20} /></a>
            </div>
          </div>

          <div>
            <h4 className="font-bold text-white mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li><a href="#home" className="hover:text-ohana-aqua transition-colors">Home</a></li>
              <li><a href="#calculator" className="hover:text-ohana-aqua transition-colors">Mortgage Calculator</a></li>
              <li><a href="#team" className="hover:text-ohana-aqua transition-colors">Meet the Team</a></li>
              <li><a href="#knowledge" className="hover:text-ohana-aqua transition-colors">Knowledge Base</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-white mb-4">Contact</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li>Kapolei, HI 96707</li>
              <li><a href="mailto:aloha@ohanamortgage.com" className="hover:text-ohana-aqua transition-colors">aloha@ohanamortgage.com</a></li>
              <li>(808) 555-0123</li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-white mb-4">Licensing</h4>
            <p className="text-xs text-slate-500 leading-relaxed mb-4">
              ʻOhana Mortgage Team is powered by Edge Home Finance Corporation.<br/>
              Edge NMLS #891464 | Steve Marks NMLS #1683233
            </p>
            <div className="flex items-center gap-3 mb-4">
               <img 
                 src={BRAND_ASSETS.equalHousingLogo} 
                 alt="Equal Housing Opportunity" 
                 className="h-10 w-auto opacity-80 hover:opacity-100 transition-opacity"
               />
               <span className="text-xs text-slate-500">Equal Housing Opportunity</span>
            </div>
            <div className="flex flex-col gap-2 text-xs text-slate-500">
              <a href="#" className="hover:text-slate-300 transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-slate-300 transition-colors">Terms of Service</a>
              <a href="https://www.nmlsconsumeraccess.org/" target="_blank" rel="noreferrer" className="hover:text-slate-300 transition-colors">NMLS Consumer Access</a>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-8 text-center">
          <p className="text-slate-600 text-sm">© {new Date().getFullYear()} ʻOhana Mortgage Team. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;