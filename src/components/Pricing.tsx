import React from 'react';
import { MascotSlot } from './MascotSlot';
import { PastelBlob, DoodleUnderline, DoodleStar } from './DoodleIcons';
import { Check, Sparkles, Zap, ShieldCheck, Flame, ArrowRight } from 'lucide-react';
import { PricingPackage } from '../types';

interface PricingProps {
  onSelectPackage?: (pkgName: string) => void;
}

const packages: PricingPackage[] = [
  {
    id: 'piglet',
    name: 'Piglet',
    tagline: 'Ideal for local shops, cafes & solo founders starting with AI.',
    price: '$1,000',
    period: '/ sprint',
    popular: false,
    blobColor: 'mint',
    bestFor: 'Fast starter boost with 0 risk',
    features: [
      '4x High-Converting AI Short Videos (Reels/TikToks)',
      '8x Custom AI Ad Flyers & Event Posters',
      '1x Automated WhatsApp / Instagram Auto-DM Bot',
      'Full scriptwriting & hyper-realistic AI voiceovers',
      '48-72h turnaround per batch',
      '1 revision round included',
    ],
    ctaText: 'Get Piglet Package',
  },
  {
    id: 'boar',
    name: 'Boar',
    tagline: 'The ultimate 10x growth engine for scaling businesses.',
    price: '$2,500',
    period: '/ month or sprint',
    popular: true,
    badge: 'MOST POPULAR 🔥',
    blobColor: 'peach',
    bestFor: 'Full-funnel takeover & rapid customer scaling',
    features: [
      '12x Viral AI UGC Videos & Cinematic Commercials',
      '20x Multi-Format AI Ad Posters & Social Creatives',
      'Complete AI Lead Pipeline (Auto-DM + CRM + Email follow-ups)',
      '1x Custom High-Converting Landing Page or Storefront',
      'Weekly performance review & trend spotting',
      'Priority 24-48h sprint cycles & private Slack channel',
      'Unlimited revisions on all deliverables',
    ],
    ctaText: 'Get Boar Package',
  },
  {
    id: 'boss-hog',
    name: 'Boss Hog',
    tagline: 'Bespoke AI powerhouse tailored for high-volume enterprises.',
    price: '$5,000',
    period: '/ custom scope',
    popular: false,
    badge: 'ENTERPRISE 👑',
    blobColor: 'yellow',
    bestFor: 'Custom fine-tuned AI models & autonomous workflows',
    features: [
      'Unlimited AI Video & Motion Graphic Generation',
      'Autonomous Multi-Agent AI Workforce (Sales + Support + Content)',
      'Full 3D Web App / Interactive Web Experience',
      'Custom Brand AI Model Fine-Tuning & Custom LoRA Avatars',
      'Multi-channel ad campaign management & analytics',
      'Direct 1-on-1 strategy access to agency founders',
      '24/7 dedicated support & SLA guarantees',
    ],
    ctaText: 'Get Boss Hog Package',
  },
];

export const Pricing: React.FC<PricingProps> = ({ onSelectPackage }) => {
  const handleGetPackage = (pkg: PricingPackage) => {
    if (onSelectPackage) {
      onSelectPackage(pkg.name);
    } else {
      const el = document.getElementById('contact');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <section id="pricing" className="py-16 sm:py-24 relative overflow-hidden bg-[#F5ECD9]/70 border-t-2 border-[#2D2926]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 sm:mb-20">
          <div className="inline-flex items-center gap-2 mb-3">
            <span className="font-handwriting text-[#2D2926] text-xl font-bold bg-[#FEF3C7] px-3.5 py-1 rounded-full border border-[#2D2926] shadow-[2px_2px_0px_#2D2926]">
              💰 Transparent Growth Packages
            </span>
          </div>

          <h2 className="serif text-3xl sm:text-4xl md:text-5xl font-black text-[#2D2926] tracking-tight">
            Predictable Pricing,{' '}
            <PastelBlob color="yellow" className="text-[#2D2926]">
              Outsized 10x ROI
            </PastelBlob>
          </h2>

          <p className="mt-4 text-[#2D2926]/85 text-lg sm:text-xl font-normal max-w-2xl mx-auto">
            No endless hourly billing. No bloated agency overhead. Just clear deliverables, lightning turnaround, and measurable business growth.
          </p>

          <div className="mt-2 flex justify-center">
            <DoodleUnderline color="#F08080" className="w-56 sm:w-72 h-4" />
          </div>
        </div>

        {/* 3 Pricing Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-6 items-stretch">
          {packages.map((pkg) => {
            const isPopular = pkg.popular;
            return (
              <div
                key={pkg.id}
                className={`relative bg-white border-2 border-[#2D2926] rounded-3xl p-6 sm:p-8 flex flex-col justify-between transition-all ${
                  isPopular
                    ? 'shadow-[8px_8px_0px_#2D2926] lg:-translate-y-4 bg-gradient-to-b from-[#FFFDF9] to-[#FFF9F3] ring-4 ring-[#F08080]/30'
                    : 'shadow-[5px_5px_0px_#2D2926] hover:shadow-[7px_7px_0px_#2D2926] hover:-translate-y-1'
                }`}
              >
                {/* Popular Badge */}
                {isPopular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-[#F08080] text-white font-bold text-xs uppercase tracking-wider px-4 py-1.5 rounded-full border-2 border-[#2D2926] shadow-[2px_2px_0px_#2D2926] flex items-center gap-1.5 whitespace-nowrap z-20">
                    <Flame className="w-4 h-4 text-white fill-white" />
                    <span>{pkg.badge}</span>
                  </div>
                )}

                {!isPopular && pkg.badge && (
                  <div className="absolute -top-3.5 left-6 bg-[#FEF3C7] text-[#2D2926] font-bold text-xs px-3 py-1 rounded-full border border-[#2D2926] shadow-[2px_2px_0px_#2D2926] z-20">
                    {pkg.badge}
                  </div>
                )}

                <div>
                  {/* Top Name & Tagline */}
                  <div className="flex items-center justify-between mb-3 mt-1">
                    <div className="flex items-center gap-2">
                      <span className="text-3xl">
                        {pkg.id === 'piglet' ? '🐷' : pkg.id === 'boar' ? '🐗' : '👑'}
                      </span>
                      <h3 className="serif text-3xl font-black text-[#2D2926]">
                        {pkg.name}
                      </h3>
                    </div>
                  </div>

                  <p className="text-[#2D2926]/75 text-sm leading-relaxed mb-6">
                    {pkg.tagline}
                  </p>

                  {/* Price Tag */}
                  <div className="bg-[#F5ECD9]/80 border-2 border-[#2D2926] rounded-2xl p-4 mb-6 shadow-[2px_2px_0px_#2D2926]">
                    <div className="flex items-baseline gap-1.5">
                      <span className="serif text-4xl sm:text-5xl font-black text-[#2D2926]">
                        {pkg.price}
                      </span>
                      <span className="text-[#2D2926]/70 font-semibold text-sm">
                        {pkg.period}
                      </span>
                    </div>
                    <div className="mt-1 text-xs font-handwriting font-bold text-[#2D2926]">
                      🎯 {pkg.bestFor}
                    </div>
                  </div>

                  {/* Feature Checklist */}
                  <div className="space-y-3 mb-8">
                    <div className="text-xs font-bold uppercase tracking-wider text-[#2D2926]/60 mb-2">
                      What's Included:
                    </div>
                    {pkg.features.map((feat, fIdx) => (
                      <div key={fIdx} className="flex items-start gap-2.5 text-[#2D2926] text-sm sm:text-base">
                        <div className="mt-0.5 rounded-full p-0.5 bg-[#D1FAE5] border border-[#2D2926] flex-shrink-0">
                          <Check className="w-3.5 h-3.5 text-[#2D2926]" />
                        </div>
                        <span className="leading-snug">{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Card Action Button */}
                <div className="pt-4 border-t border-dashed border-[#2D2926]/20">
                  <button
                    onClick={() => handleGetPackage(pkg)}
                    id={`pricing-btn-${pkg.id}`}
                    className={`w-full py-3.5 px-6 rounded-full font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer shadow-[3px_3px_0px_#2D2926] transition-all ${
                      isPopular
                        ? 'coral-btn'
                        : 'sketch-btn-secondary'
                    }`}
                  >
                    <span>{pkg.ctaText}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <div className="mt-2 text-center text-xs text-[#2D2926]/70 font-handwriting">
                    ⚡ Instant booking via Instagram DM or Email
                  </div>
                </div>

              </div>
            );
          })}
        </div>

        {/* Guarantee stamp */}
        <div className="mt-14 max-w-xl mx-auto text-center bg-white border-2 border-[#2D2926] rounded-2xl p-4 shadow-[4px_4px_0px_#2D2926] flex items-center justify-center gap-3">
          <ShieldCheck className="w-8 h-8 text-[#10B981] flex-shrink-0" />
          <span className="font-handwriting text-[#2D2926] text-lg sm:text-xl font-bold">
            "If you don't love the first creative sprint draft, we iterate 100% free of charge." 🐷
          </span>
        </div>

      </div>
    </section>
  );
};
