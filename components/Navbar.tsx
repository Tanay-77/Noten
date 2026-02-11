
import React, { useState, useEffect } from 'react';
import { Twitter, Disc as Discord, Instagram, Menu, X } from 'lucide-react';

const Navbar: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-[100] px-6 py-8 pointer-events-none flex justify-between items-start">
        
        {/* Left Island - Logo + Menu */}
        <div className="pointer-events-auto bg-white/5 backdrop-blur-xl border border-white/10 rounded-full pl-6 pr-8 py-3 flex items-center gap-8 shadow-lg shadow-black/20">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center text-[#c1ff00]">
              <div className="grid grid-cols-2 gap-0.5 transform rotate-45">
                <div className="w-1.5 h-1.5 bg-[#c1ff00] rounded-full"></div>
                <div className="w-1.5 h-1.5 bg-[#c1ff00] rounded-full"></div>
                <div className="w-1.5 h-1.5 bg-[#c1ff00] rounded-full"></div>
                <div className="w-1.5 h-1.5 bg-transparent rounded-full"></div>
              </div>
            </div>
            <span className="font-bold text-white tracking-widest uppercase font-display text-lg">NOTEN</span>
          </div>
          
          {/* Menu Items - Divider */}
          <div className="w-[1px] h-4 bg-white/20 hidden md:block"></div>

          {/* Menu Items */}
          <div className="hidden md:flex items-center gap-8 text-[11px] font-bold tracking-[0.15em] text-gray-400 uppercase">
            <a href="#home" className="hover:text-white transition-colors">Home</a>
            <a href="#about" className="hover:text-white transition-colors">Discover</a>
            <a href="#artwork" className="hover:text-white transition-colors">Pages</a>
            <a href="#faq" className="hover:text-white transition-colors">Contact</a>
          </div>
        </div>

        {/* Right Island - Socials + Wallet */}
        <div className="pointer-events-auto flex items-center gap-8">
          <div className="hidden md:flex items-center gap-5 text-gray-400">
            <a href="#" className="hover:text-white transition-colors"><Twitter size={18} /></a>
            <a href="#" className="hover:text-white transition-colors"><Discord size={18} /></a>
            <a href="#" className="hover:text-white transition-colors"><Instagram size={18} /></a>
          </div>
          
          <button className="group relative px-6 py-3 bg-[#c1ff00] text-black font-black text-[10px] uppercase tracking-widest rounded-full hover:bg-[#d4ff4d] transition-all transform hover:scale-105 shadow-[0_0_20px_rgba(193,255,0,0.3)] hover:shadow-[0_0_30px_rgba(193,255,0,0.5)] flex items-center gap-2">
            <span className="text-lg leading-none mb-0.5">+</span> CONNECT WALLET
          </button>
          
          {/* Mobile Toggle */}
          <button className="md:hidden text-white bg-white/10 p-3 rounded-full backdrop-blur-md border border-white/10" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-[90] bg-black/95 backdrop-blur-2xl flex flex-col justify-center items-center space-y-8 animate-in fade-in duration-200">
          <a href="#home" onClick={() => setMobileMenuOpen(false)} className="text-2xl uppercase font-display font-bold text-white tracking-widest">Home</a>
          <a href="#about" onClick={() => setMobileMenuOpen(false)} className="text-2xl uppercase font-display font-bold text-white tracking-widest">Discover</a>
          <a href="#artwork" onClick={() => setMobileMenuOpen(false)} className="text-2xl uppercase font-display font-bold text-white tracking-widest">Pages</a>
          <a href="#faq" onClick={() => setMobileMenuOpen(false)} className="text-2xl uppercase font-display font-bold text-white tracking-widest">Contact</a>
          
          <div className="flex space-x-6 pt-4 border-t border-white/10 w-1/2 justify-center">
            <a href="#" className="text-white hover:text-[#c1ff00] transition-colors"><Twitter size={24} /></a>
            <a href="#" className="text-white hover:text-[#c1ff00] transition-colors"><Discord size={24} /></a>
            <a href="#" className="text-white hover:text-[#c1ff00] transition-colors"><Instagram size={24} /></a>
          </div>
          
          <button className="px-8 py-4 bg-[#c1ff00] text-black font-bold rounded-xl text-lg uppercase tracking-wider">
            Connect Wallet
          </button>
        </div>
      )}
    </>
  );
};

export default Navbar;
