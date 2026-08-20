import React from 'react';
import { PastelBlob, DoodleUnderline, DoodleStar } from './DoodleIcons';
import { Zap, Clock, Brain, Target, ShieldCheck, Sparkles } from 'lucide-react';

export const WhyUs: React.FC = () => {
  const trustPillars = [
    {
      icon: <Target className="w-7 h-7 text-[#2D2926]" />,
      title: '100% Done-For-You',
      desc: 'No complicated AI tools for you to learn. We handle scripting, filming, coding, prompt engineering, and automation setup.',
      badge: 'Zero Friction',
      color: 'bg-[#D1FAE5]',
    },
    {
      icon: <Clock className="w-7 h-7 text-[#2D2926]" />,
      title: '48-72h Turnaround',
      desc: 'Old-school agencies drag projects out for months. Our custom AI pipeline delivers finished, polished assets in days.',
      badge: 'Lightning Fast',
      color: 'bg-[#FEE2E2]',
    },
    {
      icon: <Brain className="w-7 h-7 text-[#2D2926]" />,
      title: 'Cutting-Edge AI Models',
      desc: 'We leverage state-of-the-art vision, video, voice synthesis, and reasoning models for Hollywood-grade quality.',
      badge: 'Modern Tech',
      color: 'bg-[#FEF3C7]',
    },
    {
      icon: <Zap className="w-7 h-7 text-[#2D2926]" />,
      title: 'Results & ROI Focused',
      desc: 'We care about leads, conversions, and actual cash in your register. Every creative asset is engineered to sell.',
      badge: 'Real Revenue',
      color: 'bg-[#EDE9FE]',
    },
  ];

  return (
    <section id="why-us" className="py-16 sm:py-20 relative overflow-hidden bg-[#F5ECD9] border-t-2 border-[#2D2926]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header with Trust Line */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 mb-3">
            <span className="font-handwriting text-[#2D2926] text-xl font-bold bg-[#D1FAE5] px-3.5 py-1 rounded-full border border-[#2D2926] shadow-[2px_2px_0px_#2D2926]">
              ⭐ Why Small Businesses Choose PIG.ai
            </span>
          </div>

          <h2 className="serif text-3xl sm:text-4xl md:text-5xl font-black text-[#2D2926] tracking-tight">
            The Agency Model Is Broken.{' '}
            <PastelBlob color="mint" className="text-[#2D2926]">
              We Fixed It.
            </PastelBlob>
          </h2>

          <p className="mt-4 text-[#2D2926]/85 text-lg sm:text-xl font-normal max-w-2xl mx-auto">
            Traditional agencies give you 20-page slide decks. We give you real working video ads, live booking bots, and high-converting pages in 48 hours.
          </p>

          <div className="mt-2 flex justify-center">
            <DoodleUnderline color="#F08080" className="w-48 sm:w-60 h-4" />
          </div>
        </div>

        {/* 4 Trust Line Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {trustPillars.map((pillar, idx) => (
            <div
              key={idx}
              className="bg-white border-2 border-[#2D2926] rounded-2xl p-6 shadow-[5px_5px_0px_#2D2926] hover:shadow-[7px_7px_0px_#2D2926] transition-all hover:-translate-y-1 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className={`w-12 h-12 rounded-xl border-2 border-[#2D2926] ${pillar.color} flex items-center justify-center shadow-[2px_2px_0px_#2D2926]`}>
                    {pillar.icon}
                  </div>
                  <span className="font-handwriting text-xs sm:text-sm font-bold text-[#2D2926] bg-[#F5ECD9] px-2.5 py-0.5 rounded-full border border-[#2D2926]">
                    {pillar.badge}
                  </span>
                </div>

                <h3 className="serif text-xl font-extrabold text-[#2D2926] mb-2">
                  {pillar.title}
                </h3>

                <p className="text-[#2D2926]/75 text-sm leading-relaxed">
                  {pillar.desc}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-dashed border-[#2D2926]/20 flex items-center gap-1 text-[#2D2926] font-handwriting text-base font-bold">
                <DoodleStar className="w-4 h-4 text-[#F59E0B]" />
                <span>PIG.ai Guarantee</span>
              </div>
            </div>
          ))}
        </div>

        {/* Client Quote Strip */}
        <div className="mt-12 max-w-4xl mx-auto bg-[#FEE2E2]/60 border-2 border-[#2D2926] rounded-3xl p-6 sm:p-8 shadow-[4px_4px_0px_#2D2926] text-center">
          <div className="flex justify-center gap-1 text-amber-500 mb-2">
            {'★★★★★'.split('').map((s, i) => (
              <span key={i} className="text-lg">★</span>
            ))}
          </div>
          <p className="serif text-lg sm:text-xl font-bold text-[#2D2926] max-w-2xl mx-auto italic">
            "PIG.ai replaced our $4,500/mo marketing retainer with an AI video workflow that got us 3x more local inquiries in our very first week."
          </p>
          <div className="mt-3 font-handwriting text-[#2D2926] text-lg font-bold">
            — Marcus Vance, Founder @ Peak Fitness Studios 🏋️
          </div>
        </div>

      </div>
    </section>
  );
};
