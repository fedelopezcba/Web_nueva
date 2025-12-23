import React from 'react';
import { Lightbulb, Instagram, Facebook, Linkedin } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-white pt-12 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-6">
          
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="bg-brand-orange p-1.5 rounded-lg text-white">
              <Lightbulb size={20} strokeWidth={2.5} />
            </div>
            <span className="font-bold text-xl tracking-tight">
              Design<span className="text-brand-orange">Flop</span>
            </span>
          </div>

          {/* Copyright */}
          <p className="text-gray-400 text-sm text-center">
            © {new Date().getFullYear()} Design Flop. Todos los derechos reservados.
          </p>

          {/* Socials */}
          <div className="flex gap-4">
            <a href="#" className="text-gray-400 hover:text-brand-orange transition-colors">
              <Instagram size={24} />
            </a>
            <a href="#" className="text-gray-400 hover:text-brand-orange transition-colors">
              <Facebook size={24} />
            </a>
            <a href="#" className="text-gray-400 hover:text-brand-orange transition-colors">
              <Linkedin size={24} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;