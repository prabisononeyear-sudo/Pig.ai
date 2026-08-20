import React from 'react';
import { DoodlePig } from './DoodlePig';
import { ArrowUp, Heart, Sparkles, Mail, Instagram } from 'lucide-react';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#2D2926] text-[#F5ECD9] border-t-2 border-[#2D2926] pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#F5ECD9]/15">
          
          {/* Brand Col */}
          <div className="md:col-span-5 flex flex-col items-start">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-full bg-[#FEE2E2] border-2 border-white p-0.5 shadow-sm">
                <DoodlePig pose="avatar" className="w-full h-full" />
              </div>
              <span className="serif text-3xl font-black text-white tracking-tight">
                PIG<span className="text-[#F08080]">.ai</span>
              </span>
            </div>

            <p className="text-[#F5ECD9]/75 text-sm sm:text-base leading-relaxed max-w-sm mb-6 font-normal">
              The AI growth agency empowering ambitious small business owners to scale 10x with viral video ads, custom automations, and modern web experiences.
            </p>

            <div className="flex items-center gap-3">
              <a
                href="https://www.instagram.com/pig.ai00/?hl=en"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-[#3D3834] border border-[#F5ECD9]/20 flex items-center justify-center text-white hover:bg-[#F08080] hover:text-[#2D2926] transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="mailto:blast.ai.grow@gmail.com"
                className="w-10 h-10 rounded-full bg-[#3D3834] border border-[#F5ECD9]/20 flex items-center justify-center text-white hover:bg-[#F08080] hover:text-[#2D2926] transition-colors"
                aria-label="Email"
              >
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3">
            <h4 className="serif text-lg font-bold text-white mb-4">
              Quick Navigation
            </h4>
            <ul className="space-y-2.5 text-sm font-medium text-[#F5ECD9]/75">
              <li>
                <a href="#services" className="hover:text-[#F08080] transition-colors">
                  🛠️ AI Services
                </a>
              </li>
              <li>
                <a href="#work" className="hover:text-[#F08080] transition-colors">
                  🎨 Client Work & Deliverables
                </a>
              </li>
              <li>
                <a href="#pricing" className="hover:text-[#F08080] transition-colors">
                  📦 Growth Packages (Piglet, Boar, Boss)
                </a>
              </li>
              <li>
                <a href="#prompt-book" className="hover:text-[#F08080] transition-colors">
                  📖 AI Prompt Book ($49)
                </a>
              </li>
              <li>
                <a href="#why-us" className="hover:text-[#F08080] transition-colors">
                  ⭐ Why Choose PIG.ai
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Direct */}
          <div className="md:col-span-4">
            <h4 className="serif text-lg font-bold text-white mb-4">
              Direct Contact
            </h4>
            <div className="space-y-3 text-sm text-[#F5ECD9]/75">
              <p>
                Ready to chat? Message us on Instagram or drop an email.
              </p>
              <div className="p-3.5 bg-[#3D3834] border border-[#F5ECD9]/15 rounded-2xl">
                <div className="text-xs text-[#F5ECD9]/60 font-bold uppercase tracking-wider">Agency Email</div>
                <a
                  href="mailto:blast.ai.grow@gmail.com"
                  className="font-mono text-sm font-bold text-[#F08080] hover:underline"
                >
                  blast.ai.grow@gmail.com
                </a>
              </div>
              <div className="p-3.5 bg-[#3D3834] border border-[#F5ECD9]/15 rounded-2xl">
                <div className="text-xs text-[#F5ECD9]/60 font-bold uppercase tracking-wider">Instagram Official</div>
                <a
                  href="https://www.instagram.com/pig.ai00/?hl=en"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-sm font-bold text-[#F08080] hover:underline"
                >
                  @pig.ai00 (DM 'GROW')
                </a>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar with Back to Top */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#F5ECD9]/70">
          <div className="flex items-center gap-1.5 font-handwriting text-base text-[#F5ECD9]">
            <span>Crafted with grumpy pink pigs, strong coffee & AI precision 🐷</span>
          </div>

          <div className="flex items-center gap-6">
            <span>© {new Date().getFullYear()} PIG.ai. All rights reserved.</span>
            <button
              onClick={scrollToTop}
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#3D3834] border border-[#F5ECD9]/20 text-[#F5ECD9] hover:text-white hover:bg-[#4D4742] transition-colors cursor-pointer"
            >
              <span>Back to top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};
