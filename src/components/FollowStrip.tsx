import React from 'react';
import { PastelBlob, DoodleStar } from './DoodleIcons';
import { Instagram, Youtube, Facebook, ArrowUpRight } from 'lucide-react';

export const FollowStrip: React.FC = () => {
  const socials = [
    {
      name: 'Instagram',
      handle: '@pig.ai00',
      tag: 'Daily AI Breakdowns & Reels',
      link: 'https://www.instagram.com/pig.ai00/?hl=en',
      color: 'bg-[#FEE2E2]',
      icon: <Instagram className="w-6 h-6 text-[#2D2926]" />,
    },
    {
      name: 'TikTok',
      handle: '@pig.ai',
      tag: 'Viral Video Experiments',
      link: 'https://www.instagram.com/pig.ai00/?hl=en', // fallback to active link
      color: 'bg-[#FEF3C7]',
      icon: (
        <svg viewBox="0 0 24 24" className="w-6 h-6 fill-current text-[#2D2926]">
          <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64c.298-.002.595.042.88.13V9.4a6.33 6.33 0 0 0-1-.08A6.34 6.34 0 0 0 3 15.66a6.34 6.34 0 0 0 10.82 4.47c1.78-1.78 1.83-4.5 1.83-4.7V9.04a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-.83-.47z"/>
        </svg>
      ),
    },
    {
      name: 'YouTube',
      handle: '@pig_ai_agency',
      tag: 'Full AI Build Tutorials',
      link: 'https://www.instagram.com/pig.ai00/?hl=en',
      color: 'bg-[#D1FAE5]',
      icon: <Youtube className="w-6 h-6 text-[#2D2926]" />,
    },
    {
      name: 'Facebook',
      handle: 'PIG.ai Agency',
      tag: 'Case Studies & Community',
      link: 'https://www.instagram.com/pig.ai00/?hl=en',
      color: 'bg-[#EDE9FE]',
      icon: <Facebook className="w-6 h-6 text-[#2D2926]" />,
    },
  ];

  return (
    <section className="py-14 sm:py-18 relative bg-[#F5ECD9]/90 border-t-2 border-[#2D2926]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-2xl mx-auto mb-8">
          <div className="inline-flex items-center gap-2 mb-2">
            <DoodleStar className="w-5 h-5 text-[#F59E0B]" />
            <span className="font-handwriting text-[#2D2926] text-lg font-bold">
              Join Our Fast-Growing AI Community
            </span>
            <DoodleStar className="w-5 h-5 text-[#F59E0B]" />
          </div>

          <h3 className="serif text-2xl sm:text-3xl font-black text-[#2D2926]">
            Follow the Grumpy Pig on Socials 🐷
          </h3>
        </div>

        {/* Social Cards Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {socials.map((soc, idx) => (
            <a
              key={idx}
              href={soc.link}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white border-2 border-[#2D2926] rounded-2xl p-5 shadow-[4px_4px_0px_#2D2926] hover:shadow-[6px_6px_0px_#2D2926] hover:-translate-y-1 transition-all flex items-center justify-between group"
            >
              <div className="flex items-center gap-3.5">
                <div className={`w-12 h-12 rounded-xl border-2 border-[#2D2926] ${soc.color} flex items-center justify-center shadow-[2px_2px_0px_#2D2926] group-hover:scale-110 transition-transform`}>
                  {soc.icon}
                </div>
                <div>
                  <div className="serif text-lg font-bold text-[#2D2926] flex items-center gap-1">
                    <span>{soc.name}</span>
                  </div>
                  <div className="text-xs font-bold font-mono text-[#F08080]">
                    {soc.handle}
                  </div>
                  <div className="text-[11px] text-[#2D2926]/70 font-handwriting">
                    {soc.tag}
                  </div>
                </div>
              </div>

              <div className="w-8 h-8 rounded-full bg-[#F5ECD9] border border-[#2D2926] flex items-center justify-center text-[#2D2926] group-hover:bg-[#F08080] group-hover:text-white transition-colors">
                <ArrowUpRight className="w-4 h-4" />
              </div>
            </a>
          ))}
        </div>

      </div>
    </section>
  );
};
