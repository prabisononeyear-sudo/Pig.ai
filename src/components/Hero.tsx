import React from 'react';
import { MascotSlot } from './MascotSlot';
import { DoodleArrow, DoodleStar, DoodleUnderline, PastelBlob } from './DoodleIcons';
import { Instagram, Mail, Sparkles, Zap, TrendingUp, CheckCircle2 } from 'lucide-react';

interface HeroProps {
  onContactClick?: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onContactClick }) => {
  return (
    <section className="relative overflow-hidden pt-8 pb-16 sm:pt-14 sm:pb-24 lg:pt-20 lg:pb-28">
      {/* Background Soft Pastel Blob Accents */}
      <div className="absolute top-10 left-1/2 -translate-x-1/2 w-full max-w-7xl h-full pointer-events-none -z-10 overflow-hidden">
        <div className="absolute top-4 left-4 sm:left-12 w-64 sm:w-96 h-64 sm:h-96 rounded-full bg-[#D1FAE5]/50 blur-3xl" />
        <div className="absolute top-40 right-10 w-72 sm:w-[450px] h-72 sm:h-[450px] rounded-full bg-[#FEE2E2]/50 blur-3xl" />
        <div className="absolute -bottom-10 left-1/3 w-80 h-80 rounded-full bg-[#FEF3C7]/50 blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top agency pill badge */}
        <div className="flex justify-center md:justify-start mb-6">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border-2 border-[#2D2926] bg-white shadow-[3px_3px_0px_#2D2926] rotate-[-1deg] hover:rotate-0 transition-transform">
            <span className="flex h-2.5 w-2.5 rounded-full bg-[#10B981] animate-pulse" />
            <span className="font-handwriting text-[#2D2926] text-base sm:text-lg font-bold">
              🚀 Now Booking Q1-Q2 AI Growth Sprints
            </span>
            <span className="bg-[#FEF3C7] text-[#2D2926] text-xs px-2.5 py-0.5 rounded-full border border-[#2D2926] font-bold ml-1">
              4 Spots Left
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          
          {/* Left Column: Hero Copy & CTA Buttons */}
          <div className="lg:col-span-7 text-center md:text-left flex flex-col items-center md:items-start">
            
            {/* Main Serif Headline with Pastel Blobs */}
            <h1 className="serif text-4xl sm:text-5xl md:text-6xl lg:text-6xl font-black text-[#2D2926] leading-[1.12] tracking-tight">
              Grow Your Business{' '}
              <span className="relative inline-block whitespace-nowrap">
                <PastelBlob color="yellow" className="px-2 sm:px-3 text-[#2D2926] font-black">
                  10x With AI
                </PastelBlob>
                <div className="absolute -bottom-2.5 left-0 right-0">
                  <DoodleUnderline color="#F08080" className="w-full h-3 sm:h-4" />
                </div>
              </span>{' '}
              <span className="inline-block transform hover:scale-125 transition-transform cursor-default">
                🐷
              </span>
            </h1>

            {/* One-Line Subheading */}
            <p className="mt-6 text-lg sm:text-xl text-[#2D2926]/85 max-w-2xl leading-relaxed font-normal">
              We engineer viral AI videos, high-converting ad posters, autonomous client-getting workflows, and modern websites so small business owners scale effortlessly.
            </p>

            {/* Micro value props with hand-drawn checkmarks */}
            <div className="mt-6 flex flex-wrap items-center justify-center md:justify-start gap-y-2 gap-x-5 text-sm sm:text-base font-semibold text-[#2D2926]">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-5 h-5 text-[#10B981]" />
                100% Done-For-You
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-5 h-5 text-[#10B981]" />
                48h Fast Turnaround
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-5 h-5 text-[#10B981]" />
                Zero Tech Headaches
              </span>
            </div>

            {/* Two Primary Action Buttons (Thumb friendly, coral accent) */}
            <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto">
              
              {/* Instagram DM Button */}
              <a
                href="https://www.instagram.com/pig.ai00/?hl=en"
                target="_blank"
                rel="noopener noreferrer"
                id="hero-instagram-dm-btn"
                className="coral-btn py-4 px-6 sm:px-8 rounded-full text-base sm:text-lg font-bold flex items-center justify-center gap-3 shadow-[4px_4px_0px_#2D2926] hover:shadow-[5px_5px_0px_#2D2926] group tracking-wide uppercase text-xs sm:text-sm"
              >
                <span className="text-xl group-hover:scale-110 transition-transform">📩</span>
                <span>DM us on Instagram</span>
              </a>

              {/* Email Us Button */}
              <a
                href="mailto:blast.ai.grow@gmail.com?subject=Grow%20My%20Business%20with%20PIG.ai&body=Hi%20PIG.ai%20Team%2C%0A%0AI'm%20interested%20in%20scaling%20my%20business%20using%20AI.%0A%0ABusiness%20Name%3A%0AServices%20Needed%3A%0ABudget%2FTimeline%3A"
                id="hero-email-us-btn"
                className="sketch-btn-secondary py-4 px-6 sm:px-8 rounded-full text-base sm:text-lg font-bold flex items-center justify-center gap-3 shadow-[4px_4px_0px_#2D2926] hover:shadow-[5px_5px_0px_#2D2926] group tracking-wide uppercase text-xs sm:text-sm"
              >
                <span className="text-xl group-hover:scale-110 transition-transform">✉️</span>
                <span>Email us</span>
              </a>

            </div>

            {/* Doodle annotation below buttons */}
            <div className="mt-4 flex items-center gap-2 text-[#2D2926]/75 font-handwriting text-base sm:text-lg">
              <DoodleStar className="w-5 h-5 text-[#F59E0B]" />
              <span>Average client achieves 3.8x ROAS within 30 days</span>
              <DoodleStar className="w-5 h-5 text-[#F59E0B]" />
            </div>

          </div>

          {/* Right Column: Hero Mascot Illustration & Floating Doodle Cards */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center relative mt-6 lg:mt-0">
            
            {/* Hand-drawn arrow pointing to mascot */}
            <div className="hidden lg:block absolute -top-8 -left-12 z-20 pointer-events-none">
              <div className="flex flex-col items-end">
                <span className="font-handwriting text-[#2D2926] text-lg font-bold rotate-[-6deg] bg-[#FEF3C7] px-2.5 py-0.5 rounded-full border border-[#2D2926] shadow-sm">
                  Our Chief Grumpy Officer 👑
                </span>
                <DoodleArrow direction="curve-down" className="w-16 h-12 text-[#2D2926] -mt-1 mr-4" />
              </div>
            </div>

            {/* Mascot Container */}
            <div className="relative w-full flex justify-center">
              <MascotSlot
                label="Hero Mascot Slot"
                pose="standing-grumpy"
                showSpeech={true}
                speechText="Stop doing manual work! Let AI do the heavy lifting."
                customCaption="Grumpy Pig Mascot (AI Growth Specialist)"
                size="hero"
              />

              {/* Floating Stat Badge 1: 10x Speed */}
              <div className="absolute -bottom-5 -left-2 sm:-left-6 bg-white border-2 border-[#2D2926] rounded-2xl px-3.5 py-2 shadow-[4px_4px_0px_#2D2926] rotate-[-4deg] flex items-center gap-2 z-20">
                <div className="w-8 h-8 rounded-xl bg-[#D1FAE5] border border-[#2D2926] flex items-center justify-center font-bold text-[#2D2926] text-sm">
                  ⚡
                </div>
                <div>
                  <div className="font-extrabold text-[#2D2926] text-sm leading-tight">10x Speed</div>
                  <div className="font-handwriting text-[#2D2926]/70 text-xs font-bold">Videos in 48h</div>
                </div>
              </div>

              {/* Floating Stat Badge 2: Cost Saver */}
              <div className="absolute -top-4 -right-2 sm:-right-4 bg-white border-2 border-[#2D2926] rounded-2xl px-3.5 py-2 shadow-[4px_4px_0px_#2D2926] rotate-[3deg] flex items-center gap-2 z-20">
                <div className="w-8 h-8 rounded-xl bg-[#FEE2E2] border border-[#2D2926] flex items-center justify-center font-bold text-[#2D2926] text-sm">
                  💰
                </div>
                <div>
                  <div className="font-extrabold text-[#2D2926] text-sm leading-tight">1/10th Cost</div>
                  <div className="font-handwriting text-[#2D2926]/70 text-xs font-bold">vs big agencies</div>
                </div>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
