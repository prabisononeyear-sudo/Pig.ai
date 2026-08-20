import React, { useState } from 'react';
import { PastelBlob, DoodleUnderline, DoodleStar } from './DoodleIcons';
import { Sparkles, Eye, TrendingUp, Play, ArrowUpRight } from 'lucide-react';
import { PortfolioItem } from '../types';

const portfolioItems: PortfolioItem[] = [
  {
    id: '1',
    category: 'videos',
    title: 'Kinetic Espresso AI Commercial',
    client: 'Velvet Bean Artisan Roasters',
    result: '+480k Views & 4.1x ROAS',
    tag: 'AI Reel & UGC',
    color: '#FFE0B2',
    description: 'AI-generated hyper-realistic slow-motion coffee pours, dynamic steam physics, and synthesized cinematic voiceover for TikTok & Meta ads.',
  },
  {
    id: '2',
    category: 'posters',
    title: 'Cyberpunk Burger Festival Flyer Series',
    client: 'Neon Grill & Bar',
    result: '1,400+ Event Attendees',
    tag: 'AI Flyer / Print & Web',
    color: '#FEF3C7',
    description: 'Batch of 12 hand-crafted AI graphic posters blending neon comic illustration and mouth-watering food photography with customized typography.',
  },
  {
    id: '3',
    category: 'automation',
    title: 'Autonomous WhatsApp Booking Agent',
    client: 'Aura MediSpa & Wellness',
    result: '1,240 Appointments Booked',
    tag: '24/7 AI Bot',
    color: '#D5F5E3',
    description: 'Instant lead qualification, treatment recommendation engine, and Google Calendar sync with automated reminder sequence preventing 90% no-shows.',
  },
  {
    id: '4',
    category: 'web',
    title: 'Interactive 3D Matcha Studio Storefront',
    client: 'MatchaLab Tokyo',
    result: '5.2% Ecom Conversion Rate',
    tag: '3D Web & Mobile',
    color: '#E8DAEF',
    description: 'Ultra-fast mobile landing experience with doodle interactions, 3D rotating matcha tins, and 1-tap Apple Pay/Google Pay integration.',
  },
  {
    id: '5',
    category: 'videos',
    title: 'Viral Luxury Real Estate Tour',
    client: 'Summit Crest Properties',
    result: '$4.2M Property Sold in 14 Days',
    tag: 'AI Drone & B-Roll',
    color: '#FFE0B2',
    description: 'AI virtual staging, sun-trajectory lighting simulation, and cinematic vertical walkthrough driving 85 qualified buyer inquiries.',
  },
  {
    id: '6',
    category: 'automation',
    title: 'B2B Scraping & Personalized Video Outreach',
    client: 'Apex Solar Solutions',
    result: '38% Cold Reply Rate',
    tag: 'Cold Lead Engine',
    color: '#D5F5E3',
    description: 'AI-generated personalized landing pages with custom rooftop satellite analysis and synthetic founder video greetings sent on autopilot.',
  },
];

export const Portfolio: React.FC = () => {
  const [filter, setFilter] = useState<'all' | 'videos' | 'posters' | 'automation' | 'web'>('all');
  const [selectedItem, setSelectedItem] = useState<PortfolioItem | null>(null);

  const filteredItems = filter === 'all'
    ? portfolioItems
    : portfolioItems.filter(item => item.category === filter);

  return (
    <section id="work" className="py-16 sm:py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 mb-3">
            <span className="font-handwriting text-[#2D2926] text-xl font-bold bg-[#FEE2E2] px-3.5 py-1 rounded-full border border-[#2D2926] shadow-[2px_2px_0px_#2D2926]">
              📸 Client Showcase
            </span>
          </div>

          <h2 className="serif text-3xl sm:text-4xl md:text-5xl font-black text-[#2D2926] tracking-tight">
            Our Work in the{' '}
            <PastelBlob color="peach" className="text-[#2D2926]">
              Real World
            </PastelBlob>
          </h2>

          <p className="mt-4 text-[#2D2926]/85 text-lg sm:text-xl font-normal max-w-2xl mx-auto">
            From local cafes to high-growth DTC brands, see how PIG.ai turns AI creativity into tangible revenue and explosive organic reach.
          </p>

          {/* Filter Pills */}
          <div className="mt-8 flex flex-wrap justify-center gap-2.5 sm:gap-3">
            {[
              { id: 'all', label: '🌟 All Deliverables' },
              { id: 'videos', label: '🎬 AI Videos' },
              { id: 'posters', label: '🎨 Posters & Ads' },
              { id: 'automation', label: '⚡ Automations' },
              { id: 'web', label: '🌐 Websites' },
            ].map((tab) => {
              const isActive = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setFilter(tab.id as any)}
                  className={`px-4 sm:px-5 py-2 rounded-full text-xs uppercase tracking-wider font-bold transition-all border-2 border-[#2D2926] ${
                    isActive
                      ? 'coral-btn shadow-[3px_3px_0px_#2D2926] translate-y-[-1px]'
                      : 'bg-white text-[#2D2926] hover:bg-[#FFF9F0] shadow-[2px_2px_0px_#2D2926]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Polaroid / Sketch Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredItems.map((item, idx) => (
            <div
              key={item.id}
              onClick={() => setSelectedItem(item)}
              className="relative bg-white border-2 border-[#2D2926] rounded-2xl p-5 shadow-[5px_5px_0px_#2D2926] hover:shadow-[7px_7px_0px_#2D2926] transition-all hover:-translate-y-1 cursor-pointer flex flex-col justify-between group"
            >
              {/* Polaroid Top Tape */}
              <div className="sketch-tape -top-3 left-1/2 -translate-x-1/2 opacity-80" />

              <div>
                {/* Visual Preview Box (Sketch Frame) */}
                <div
                  className="w-full h-48 rounded-xl border-2 border-[#2D2926] mb-4 p-4 flex flex-col justify-between relative overflow-hidden"
                  style={{ backgroundColor: item.color }}
                >
                  <div className="flex items-center justify-between z-10">
                    <span className="bg-white/95 backdrop-blur-sm border border-[#2D2926] text-[#2D2926] text-xs font-bold px-2.5 py-1 rounded-full font-handwriting">
                      {item.tag}
                    </span>
                    <span className="w-8 h-8 rounded-full bg-white/95 border border-[#2D2926] flex items-center justify-center text-xs font-bold shadow-sm text-[#2D2926]">
                      #{idx + 1}
                    </span>
                  </div>

                  {/* Icon / Mini Illustration Graphic */}
                  <div className="my-auto text-center flex flex-col items-center justify-center">
                    <div className="w-12 h-12 rounded-full bg-white border-2 border-[#2D2926] flex items-center justify-center text-2xl shadow-[2px_2px_0px_#2D2926] group-hover:scale-110 transition-transform">
                      {item.category === 'videos' && '🎥'}
                      {item.category === 'posters' && '🖼️'}
                      {item.category === 'automation' && '🤖'}
                      {item.category === 'web' && '💻'}
                    </div>
                    <span className="font-handwriting text-sm font-bold text-[#2D2926] mt-2">
                      Client: {item.client}
                    </span>
                  </div>

                  {/* Bottom Metric Pill */}
                  <div className="z-10 bg-[#2D2926] text-[#FEF3C7] text-xs font-mono font-bold px-3 py-1 rounded-lg border border-[#2D2926] flex items-center justify-center gap-1.5 shadow-sm">
                    <TrendingUp className="w-3.5 h-3.5 text-[#10B981]" />
                    <span>{item.result}</span>
                  </div>
                </div>

                {/* Card Title & Info */}
                <h3 className="serif text-xl sm:text-2xl font-bold text-[#2D2926] mb-2 leading-tight">
                  {item.title}
                </h3>

                <p className="text-[#2D2926]/75 text-sm leading-relaxed mb-4 line-clamp-2">
                  {item.description}
                </p>
              </div>

              {/* Card Footer Link */}
              <div className="pt-3 border-t border-dashed border-[#2D2926]/20 flex items-center justify-between text-xs font-bold text-[#2D2926]">
                <span className="text-[#F08080] font-handwriting text-base">Click for full breakdown</span>
                <span className="flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                  <span>View Details</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </span>
              </div>

            </div>
          ))}
        </div>

        {/* Modal for Deliverable Detail */}
        {selectedItem && (
          <div className="fixed inset-0 z-50 bg-[#2D2926]/60 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="bg-[#F5ECD9] border-2 border-[#2D2926] rounded-3xl p-6 sm:p-8 max-w-lg w-full shadow-[8px_8px_0px_#2D2926] relative animate-in zoom-in-95 duration-150">
              <button
                onClick={() => setSelectedItem(null)}
                className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white border-2 border-[#2D2926] flex items-center justify-center text-[#2D2926] font-bold hover:bg-[#FFF9F0] cursor-pointer"
              >
                ✕
              </button>

              <div className="inline-block bg-[#FEE2E2] border border-[#2D2926] text-[#2D2926] font-handwriting text-base font-bold px-3 py-1 rounded-full mb-3">
                {selectedItem.tag}
              </div>

              <h3 className="serif text-2xl sm:text-3xl font-black text-[#2D2926] mb-2">
                {selectedItem.title}
              </h3>

              <div className="font-semibold text-[#2D2926]/80 text-sm mb-4">
                Client: <span className="text-[#2D2926] font-bold">{selectedItem.client}</span>
              </div>

              <div className="bg-white border-2 border-[#2D2926] rounded-2xl p-4 mb-4 shadow-[3px_3px_0px_#2D2926]">
                <div className="text-xs font-bold text-[#2D2926]/60 uppercase tracking-wider mb-1">Growth Outcome:</div>
                <div className="serif text-xl font-bold text-[#10B981] flex items-center gap-2">
                  <span>🚀</span>
                  <span>{selectedItem.result}</span>
                </div>
              </div>

              <p className="text-[#2D2926]/90 text-base leading-relaxed mb-6 font-normal">
                {selectedItem.description}
              </p>

              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href="#contact"
                  onClick={() => setSelectedItem(null)}
                  className="coral-btn py-3 px-6 rounded-full font-bold text-center flex-1 text-xs uppercase tracking-wider shadow-[3px_3px_0px_#2D2926]"
                >
                  Get Similar AI System 🐷
                </a>
                <button
                  onClick={() => setSelectedItem(null)}
                  className="sketch-btn-secondary py-3 px-5 rounded-full font-bold text-center text-xs uppercase tracking-wider cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        )}

      </div>
    </section>
  );
};
