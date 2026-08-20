import React, { useState } from 'react';
import { MascotSlot } from './MascotSlot';
import { PastelBlob, DoodleUnderline, DoodleStar } from './DoodleIcons';
import { Video, Image as ImageIcon, Cpu, Globe, ArrowRight, Check, Sparkles, Zap } from 'lucide-react';
import { ServiceItem } from '../types';

interface ServicesProps {
  onSelectService?: (serviceTitle: string) => void;
}

const servicesData: ServiceItem[] = [
  {
    id: 'ai-videos',
    title: 'AI Videos',
    badge: 'Viral UGC & Cinema',
    description: 'Stop spending $5k per film crew. We produce cinematic UGC reels, TikTok ads, dynamic product showcases, and AI voice/avatar videos that capture attention instantly.',
    icon: '🎬',
    blobColor: 'peach',
    features: [
      'Viral Hook Scripting & Storyboards',
      'Ultra-Realistic AI Voice & Avatar Clones',
      'Cinematic 4K Product B-Roll Generation',
      'Vertical Reel & TikTok Optimized (9:16)',
    ],
    sampleMetric: '3.4x Higher Engagement',
  },
  {
    id: 'ai-posters',
    title: 'AI Flyers & Posters',
    badge: 'Eye-Catching Visuals',
    description: 'High-impact promotional posters, restaurant menus, event banners, and thumb-stopping social ad creatives tailored with your branding and AI-generated artwork.',
    icon: '🎨',
    blobColor: 'yellow',
    features: [
      'Custom Illustrated & Photorealistic Art',
      'Promotional Posters & Event Flyers',
      'A/B Creative Ad Variation Batches',
      'Print-Ready (300 DPI) & Web Formats',
    ],
    sampleMetric: '48h Rapid Creative Delivery',
  },
  {
    id: 'ai-automation',
    title: 'AI Automation',
    badge: 'Self-Driving Workflows',
    description: 'Put your client acquisition on autopilot. We build automated lead scrapers, instant WhatsApp/Instagram DM responders, CRM synchronization, and smart quote bots.',
    icon: '⚡',
    blobColor: 'mint',
    features: [
      '24/7 Instagram & WhatsApp AI Auto-DMs',
      'Automated Lead Qualification & Booking',
      'Custom CRM & Zapier/Make AI Workflows',
      'Automated Review & Feedback Gatherers',
    ],
    sampleMetric: 'Saved 25+ Hours Weekly',
  },
  {
    id: 'ai-web',
    title: 'Websites & Landing Pages',
    badge: '3D & Mobile-Friendly',
    description: 'Blazing-fast, high-converting digital storefronts and landing pages with interactive 3D elements, hand-drawn polish, and mobile-first frictionless checkouts.',
    icon: '🌐',
    blobColor: 'lavender',
    features: [
      'Mobile-First Responsive Architecture',
      'Interactive 3D & Micro-Doodle Animations',
      'Conversion-Optimized Sales Funnels',
      'Zero-Lag Performance & SEO Supercharged',
    ],
    sampleMetric: '+42% Form Conversion Rate',
  },
];

export const Services: React.FC<ServicesProps> = ({ onSelectService }) => {
  const [activeCard, setActiveCard] = useState<string | null>(null);

  const getBlobBg = (color: string) => {
    switch (color) {
      case 'peach': return 'bg-[#FFE0B2]';
      case 'yellow': return 'bg-[#FEF3C7]';
      case 'mint': return 'bg-[#D5F5E3]';
      case 'lavender': return 'bg-[#E8DAEF]';
      default: return 'bg-[#FEF3C7]';
    }
  };

  const handleServiceClick = (service: ServiceItem) => {
    if (onSelectService) {
      onSelectService(service.title);
    } else {
      const el = document.getElementById('contact');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <section id="services" className="py-16 sm:py-24 relative overflow-hidden bg-[#F5ECD9]/60 border-t-2 border-[#2D2926]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 sm:mb-20">
          <div className="inline-flex items-center gap-2 mb-3">
            <span className="font-handwriting text-[#2D2926] text-xl font-bold bg-[#D1FAE5] px-3.5 py-1 rounded-full border border-[#2D2926] shadow-[2px_2px_0px_#2D2926]">
              ✨ End-To-End Growth Arsenal
            </span>
          </div>
          
          <h2 className="serif text-3xl sm:text-4xl md:text-5xl font-black text-[#2D2926] tracking-tight">
            What We Do{' '}
            <PastelBlob color="mint" className="text-[#2D2926]">
              For Your Business
            </PastelBlob>
          </h2>

          <p className="mt-4 text-[#2D2926]/85 text-lg sm:text-xl font-normal max-w-2xl mx-auto">
            Traditional marketing agencies take 6 weeks and charge $10k+. We use proprietary AI pipelines to deliver higher-quality output in 48 hours.
          </p>

          <div className="mt-2 flex justify-center">
            <DoodleUnderline color="#F08080" className="w-48 sm:w-64 h-4" />
          </div>
        </div>

        {/* 4 Doodle Service Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
          {servicesData.map((service, index) => {
            const blobColors = {
              peach: 'bg-[#FEE2E2]',
              yellow: 'bg-[#FEF3C7]',
              mint: 'bg-[#D1FAE5]',
              lavender: 'bg-[#EDE9FE]',
            }[service.blobColor] || 'bg-[#FEF3C7]';

            return (
              <div
                key={service.id}
                onMouseEnter={() => setActiveCard(service.id)}
                onMouseLeave={() => setActiveCard(null)}
                className="relative bg-white border-2 border-[#2D2926] rounded-3xl p-6 sm:p-8 shadow-[5px_5px_0px_#2D2926] hover:shadow-[7px_7px_0px_#2D2926] transition-all hover:-translate-y-1 flex flex-col justify-between group"
              >
                {/* Decorative corner doodle tape */}
                <div
                  className={`absolute -top-3 ${index % 2 === 0 ? '-left-2' : '-right-2'} sketch-tape opacity-80`}
                />

                <div>
                  {/* Card Header: Icon & Badge */}
                  <div className="flex items-center justify-between gap-4 mb-5">
                    <div className={`w-14 h-14 rounded-2xl border-2 border-[#2D2926] ${blobColors} flex items-center justify-center text-3xl shadow-[3px_3px_0px_#2D2926] group-hover:rotate-6 transition-transform`}>
                      <span>{service.icon}</span>
                    </div>

                    <span className="font-handwriting text-base sm:text-lg font-bold text-[#2D2926] bg-[#F5ECD9] px-3.5 py-1 rounded-full border border-[#2D2926]">
                      {service.badge}
                    </span>
                  </div>

                  {/* Title & Description */}
                  <h3 className="serif text-2xl sm:text-3xl font-extrabold text-[#2D2926] mb-3 group-hover:text-[#F08080] transition-colors">
                    {service.title}
                  </h3>

                  <p className="text-[#2D2926]/85 text-base sm:text-lg leading-relaxed mb-6 font-normal">
                    {service.description}
                  </p>

                  {/* Feature Checklist */}
                  <div className="space-y-2.5 mb-6 pt-4 border-t border-dashed border-[#2D2926]/20">
                    {service.features.map((feat, fIdx) => (
                      <div key={fIdx} className="flex items-start gap-2.5 text-[#2D2926] text-sm sm:text-base font-medium">
                        <div className="mt-0.5 rounded-full p-0.5 bg-[#D1FAE5] border border-[#2D2926] flex-shrink-0">
                          <Check className="w-3.5 h-3.5 text-[#2D2926]" />
                        </div>
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Card Footer: Metric & Action */}
                <div className="pt-4 border-t-2 border-[#2D2926]/10 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-1.5 text-xs sm:text-sm font-bold font-handwriting text-[#2D2926]">
                    <Zap className="w-4 h-4 text-[#F08080]" />
                    <span>{service.sampleMetric}</span>
                  </div>

                  <button
                    onClick={() => handleServiceClick(service)}
                    className="coral-btn py-2.5 px-4 sm:px-5 rounded-full text-xs uppercase tracking-wider font-bold flex items-center gap-1.5 cursor-pointer shadow-[3px_3px_0px_#2D2926]"
                  >
                    <span>Request {service.title.split(' ')[0]}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>

              </div>
            );
          })}
        </div>

        {/* Mascot section banner */}
        <div className="mt-16 bg-[#FEE2E2]/60 border-2 border-[#2D2926] rounded-3xl p-6 sm:p-8 shadow-[5px_5px_0px_#2D2926] flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-5 text-center md:text-left">
            <div className="w-20 h-20 sm:w-24 sm:h-24 flex-shrink-0">
              <MascotSlot
                label="Service Mascot"
                pose="laptop"
                size="sm"
                customCaption="Grumpy Dev Pig"
                className="w-full"
              />
            </div>
            <div>
              <div className="serif text-xl sm:text-2xl font-black text-[#2D2926]">
                Not sure which AI service your business needs?
              </div>
              <p className="text-[#2D2926]/85 text-sm sm:text-base mt-1">
                Tell us your current bottlenecks in our 2-minute form and our AI strategists will outline a free custom growth gameplan.
              </p>
            </div>
          </div>

          <a
            href="#contact"
            className="coral-btn py-3.5 px-7 rounded-full font-bold text-xs uppercase tracking-wider whitespace-nowrap shadow-[4px_4px_0px_#2D2926]"
          >
            Get Free AI Audit 🐷
          </a>
        </div>

      </div>
    </section>
  );
};
