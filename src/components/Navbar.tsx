import React, { useState } from 'react';
import { DoodlePig } from './DoodlePig';
import { Menu, X, ArrowUpRight, Sparkles } from 'lucide-react';

interface NavbarProps {
  onNavigate?: (sectionId: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onNavigate }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleScroll = (id: string) => {
    setMobileMenuOpen(false);
    if (onNavigate) {
      onNavigate(id);
    } else {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-[#F5ECD9]/95 backdrop-blur-md border-b-2 border-[#2D2926] transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo with Grumpy Pig avatar */}
          <a
            href="#"
            onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
            className="flex items-center gap-3 group"
            id="nav-logo-brand"
          >
            <div className="w-12 h-12 rounded-full bg-[#FEE2E2] border-2 border-[#2D2926] p-0.5 shadow-[3px_3px_0px_#2D2926] group-hover:rotate-6 transition-transform">
              <DoodlePig pose="avatar" className="w-full h-full" />
            </div>
            <div className="flex flex-col">
              <span className="serif text-2xl sm:text-3xl font-extrabold tracking-tight text-[#2D2926] leading-none">
                PIG<span className="text-[#F08080]">.ai</span>
              </span>
              <span className="font-handwriting text-xs font-bold text-[#2D2926]/80 -mt-0.5">
                10x AI Growth Agency 🐷
              </span>
            </div>
          </a>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center gap-8 font-medium text-sm text-[#2D2926]">
            <button
              onClick={() => handleScroll('services')}
              className="hover:underline hover:text-[#F08080] transition-colors relative py-1 hover:-translate-y-0.5 cursor-pointer font-semibold"
            >
              Services
            </button>
            <button
              onClick={() => handleScroll('work')}
              className="hover:underline hover:text-[#F08080] transition-colors relative py-1 hover:-translate-y-0.5 cursor-pointer font-semibold"
            >
              Work
            </button>
            <button
              onClick={() => handleScroll('pricing')}
              className="hover:underline hover:text-[#F08080] transition-colors relative py-1 hover:-translate-y-0.5 cursor-pointer font-semibold"
            >
              Packages
            </button>
            <button
              onClick={() => handleScroll('prompt-book')}
              className="hover:underline hover:text-[#F08080] transition-colors relative py-1 hover:-translate-y-0.5 cursor-pointer font-semibold flex items-center gap-1.5"
            >
              <span>Prompt Book</span>
              <span className="bg-[#FEF3C7] text-[#2D2926] text-[11px] font-handwriting font-bold px-2 py-0.5 rounded-full border border-[#2D2926]">
                Hot 🔥
              </span>
            </button>
            <button
              onClick={() => handleScroll('why-us')}
              className="hover:underline hover:text-[#F08080] transition-colors relative py-1 hover:-translate-y-0.5 cursor-pointer font-semibold"
            >
              Why Us
            </button>
          </nav>

          {/* Desktop CTA Button */}
          <div className="hidden md:flex items-center gap-4">
            <button
              onClick={() => handleScroll('contact')}
              id="nav-get-started-btn"
              className="coral-btn px-6 py-2.5 rounded-full text-xs uppercase tracking-wider font-bold flex items-center gap-2 cursor-pointer shadow-[4px_4px_0px_#2D2926]"
            >
              <span>Get Started</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="flex items-center gap-2 md:hidden">
            <button
              onClick={() => handleScroll('contact')}
              className="coral-btn px-3 py-1.5 text-xs font-bold rounded-full uppercase"
            >
              Start 🐷
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2.5 rounded-xl border-2 border-[#2D2926] bg-white text-[#2D2926] shadow-[2px_2px_0px_#2D2926] focus:outline-none"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile dropdown menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#F5ECD9] border-b-2 border-[#2D2926] px-5 pt-3 pb-6 shadow-xl space-y-4 animate-in slide-in-from-top duration-200">
          <div className="flex flex-col space-y-3 font-semibold text-lg text-[#2D2926]">
            <button
              onClick={() => handleScroll('services')}
              className="text-left py-2 px-3 rounded-lg hover:bg-stone-200/60 transition-colors"
            >
              🛠️ What We Do (Services)
            </button>
            <button
              onClick={() => handleScroll('work')}
              className="text-left py-2 px-3 rounded-lg hover:bg-stone-200/60 transition-colors"
            >
              🎨 Our Work & Deliverables
            </button>
            <button
              onClick={() => handleScroll('pricing')}
              className="text-left py-2 px-3 rounded-lg hover:bg-stone-200/60 transition-colors"
            >
              📦 Packages & Pricing
            </button>
            <button
              onClick={() => handleScroll('prompt-book')}
              className="text-left py-2 px-3 rounded-lg hover:bg-stone-200/60 transition-colors flex items-center justify-between"
            >
              <span>📖 AI Prompt Book</span>
              <span className="bg-[#FEF3C7] text-[#2D2926] text-xs font-handwriting font-bold px-2 py-0.5 rounded-full border border-[#2D2926]">
                $49 Deal
              </span>
            </button>
            <button
              onClick={() => handleScroll('why-us')}
              className="text-left py-2 px-3 rounded-lg hover:bg-stone-200/60 transition-colors"
            >
              ⭐ Why Choose PIG.ai
            </button>
          </div>

          <div className="pt-2 border-t border-[#2D2926]/20 flex flex-col gap-3">
            <button
              onClick={() => handleScroll('contact')}
              className="w-full coral-btn py-3.5 rounded-full text-center text-sm font-bold uppercase tracking-wider shadow-[4px_4px_0px_#2D2926]"
            >
              Get Started Now 🐷
            </button>
            <div className="flex items-center justify-center gap-4 text-xs text-[#2D2926]/70 font-handwriting text-base">
              <span>⚡ Fast 48h Delivery</span>
              <span>•</span>
              <span>100% Done For You</span>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
