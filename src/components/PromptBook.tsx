import React, { useState } from 'react';
import { MascotSlot } from './MascotSlot';
import { PastelBlob, DoodleUnderline, DoodleStar } from './DoodleIcons';
import { BookOpen, Sparkles, Check, Copy, CheckCheck, ShoppingBag, ArrowRight } from 'lucide-react';
import { PromptSample } from '../types';

const samplePrompts: PromptSample[] = [
  {
    category: 'Local Cafe & Restaurant',
    title: 'Cinematic Viral Reel Hook Generator',
    tool: 'ChatGPT / Claude',
    prompt: 'You are an award-winning TikTok food director. Write 5 high-converting, 7-second viral video hooks for a local artisan bakery promoting our [Signature Sourdough Cinnamon Roll]. Focus on ASMR crunch sound cues, extreme close-up visual staging, and a punchy text overlay that stops doom-scrolling instantly.',
  },
  {
    category: 'E-Commerce & Retail',
    title: 'Hyper-Targeted Meta Ad Copy Matrix',
    tool: 'Midjourney + ChatGPT',
    prompt: 'Act as a top 1% direct-response copywriter. Analyze this product: [Eco-Friendly Ceramic Mug]. Generate 3 angles: 1) The Relatable Problem (leaky generic mugs), 2) The Aesthetic Luxury Flex, 3) The Unbelievable Durability test. Output headlines, primary text, and Midjourney image prompts for each.',
  },
  {
    category: 'Service & Contractors',
    title: 'Automated 24/7 Lead Qualification Bot Flow',
    tool: 'Voiceflow / WhatsApp AI',
    prompt: 'Create a conversational script for an AI chatbot handling incoming roofing and renovation inquiries. It must ask 3 polite questions to estimate square footage, timeline, and budget, then automatically book a phone estimate directly into Google Calendar while sounding warm and reassuring.',
  },
];

export const PromptBook: React.FC = () => {
  const [activePromptIdx, setActivePromptIdx] = useState(0);
  const [copied, setCopied] = useState(false);
  const [checkoutModalOpen, setCheckoutModalOpen] = useState(false);

  const activePrompt = samplePrompts[activePromptIdx];

  const handleCopyPrompt = () => {
    navigator.clipboard.writeText(activePrompt.prompt);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="prompt-book" className="py-16 sm:py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 mb-3">
            <span className="font-handwriting text-[#2D2926] text-xl font-bold bg-[#FEE2E2] px-3.5 py-1 rounded-full border border-[#2D2926] shadow-[2px_2px_0px_#2D2926]">
              📖 Digital Product Spotlight
            </span>
          </div>

          <h2 className="serif text-3xl sm:text-4xl md:text-5xl font-black text-[#2D2926] tracking-tight">
            The Small Business{' '}
            <PastelBlob color="peach" className="text-[#2D2926]">
              AI Prompt Playbook
            </PastelBlob>
          </h2>

          <p className="mt-4 text-[#2D2926]/85 text-lg sm:text-xl font-normal max-w-2xl mx-auto">
            150+ battle-tested, copy-paste prompts designed specifically for local shops, service businesses, and solo creators to generate revenue today.
          </p>

          <div className="mt-2 flex justify-center">
            <DoodleUnderline color="#F08080" className="w-52 sm:w-68 h-4" />
          </div>
        </div>

        {/* Product Showcase Card */}
        <div className="bg-white border-2 border-[#2D2926] rounded-3xl p-6 sm:p-10 shadow-[8px_8px_0px_#2D2926] grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Left Column: Mascot & Book Doodle Mockup */}
          <div className="lg:col-span-5 flex flex-col items-center">
            <div className="relative w-full max-w-sm flex justify-center">
              
              {/* Mascot Slot for Book Reader */}
              <MascotSlot
                label="Prompt Book Mascot"
                pose="reading-book"
                showSpeech={true}
                speechText="I tested all 150+ prompts myself. They print money!"
                customCaption="Grumpy Pig Study Session 📚"
                size="lg"
              />

              {/* Discount Ribbon Tag */}
              <div className="absolute -top-4 -right-4 bg-[#F08080] text-white font-bold text-xs uppercase tracking-wider px-3.5 py-1.5 rounded-full border-2 border-[#2D2926] shadow-[3px_3px_0px_#2D2926] rotate-12 z-20">
                SAVE 62% TODAY
              </div>
            </div>

            {/* Quick feature pill tags */}
            <div className="mt-6 flex flex-wrap justify-center gap-2">
              <span className="bg-[#FEF3C7] border border-[#2D2926] text-[#2D2926] text-xs font-bold px-3 py-1 rounded-full">
                ⚡ Instant PDF + Notion Sync
              </span>
              <span className="bg-[#D1FAE5] border border-[#2D2926] text-[#2D2926] text-xs font-bold px-3 py-1 rounded-full">
                🔄 Lifetime Free Updates
              </span>
            </div>
          </div>

          {/* Right Column: Book Details & Interactive Sample */}
          <div className="lg:col-span-7 flex flex-col items-start">
            
            <div className="flex items-center gap-2 mb-2">
              <span className="bg-[#FEF3C7] text-[#2D2926] text-xs font-bold px-2.5 py-0.5 rounded-md border border-[#2D2926] font-mono">
                EDITION 2026
              </span>
              <div className="flex text-amber-500">
                {'★★★★★'.split('').map((s, i) => (
                  <span key={i} className="text-sm">★</span>
                ))}
              </div>
              <span className="text-xs font-bold text-[#2D2926]/70 font-handwriting text-base">
                (4.9/5 from 420+ founders)
              </span>
            </div>

            <h3 className="serif text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#2D2926] mb-3">
              150+ AI Prompts That Generate Real Customers
            </h3>

            <p className="text-[#2D2926]/80 text-base sm:text-lg mb-6 leading-relaxed">
              Stop getting generic, robotic answers from AI. These structured prompt templates are crafted specifically to write viral hooks, design ads, write email newsletters, and handle customer replies in minutes.
            </p>

            {/* Included highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 w-full mb-6 text-[#2D2926] text-sm font-semibold">
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded-full bg-[#D1FAE5] border border-[#2D2926] flex items-center justify-center text-[10px] text-[#2D2926]">✓</div>
                <span>Viral Video Script Frameworks</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded-full bg-[#D1FAE5] border border-[#2D2926] flex items-center justify-center text-[10px] text-[#2D2926]">✓</div>
                <span>Midjourney Ad Creative Recipes</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded-full bg-[#D1FAE5] border border-[#2D2926] flex items-center justify-center text-[10px] text-[#2D2926]">✓</div>
                <span>WhatsApp Auto-Responder Prompts</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded-full bg-[#D1FAE5] border border-[#2D2926] flex items-center justify-center text-[10px] text-[#2D2926]">✓</div>
                <span>Local SEO Google Review Generators</span>
              </div>
            </div>

            {/* Interactive Prompt Sneak Peek Box */}
            <div className="w-full bg-[#F5ECD9] border-2 border-[#2D2926] rounded-2xl p-4 mb-6 shadow-[3px_3px_0px_#2D2926]">
              <div className="flex items-center justify-between gap-2 mb-2 pb-2 border-b border-[#2D2926]/20">
                <span className="font-handwriting text-[#2D2926] font-bold text-base flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-[#F08080]" />
                  <span>Interactive Sample #{activePromptIdx + 1}: {activePrompt.category}</span>
                </span>
                <span className="bg-white border border-[#2D2926] text-[#2D2926] text-xs px-2 py-0.5 rounded font-mono font-bold">
                  {activePrompt.tool}
                </span>
              </div>

              <div className="flex gap-2 mb-3">
                {samplePrompts.map((p, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActivePromptIdx(idx)}
                    className={`text-xs font-bold px-3 py-1 rounded-full border transition-all ${
                      activePromptIdx === idx
                        ? 'bg-[#2D2926] text-[#F5ECD9] border-[#2D2926]'
                        : 'bg-white text-[#2D2926] border-[#2D2926]/40 hover:bg-[#FFF9F0]'
                    }`}
                  >
                    Sample {idx + 1}
                  </button>
                ))}
              </div>

              <p className="font-mono text-xs sm:text-sm text-[#2D2926] bg-white p-3 rounded-xl border border-[#2D2926]/30 leading-relaxed max-h-28 overflow-y-auto">
                "{activePrompt.prompt}"
              </p>

              <div className="mt-2.5 flex justify-end">
                <button
                  onClick={handleCopyPrompt}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#2D2926] bg-white px-3 py-1.5 rounded-full border border-[#2D2926] hover:bg-[#FFF9F0] transition-colors shadow-sm cursor-pointer"
                >
                  {copied ? <CheckCheck className="w-3.5 h-3.5 text-green-600" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copied ? 'Copied Prompt!' : 'Copy Sample Prompt'}</span>
                </button>
              </div>
            </div>

            {/* Pricing & Buy Button */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full">
              <div className="flex items-baseline gap-2">
                <span className="serif text-4xl font-black text-[#2D2926]">
                  $49
                </span>
                <span className="text-[#2D2926]/40 line-through serif text-xl font-bold">
                  $129
                </span>
                <span className="font-handwriting text-[#2D2926]/80 font-bold text-sm">
                  (One-time investment)
                </span>
              </div>

              <button
                onClick={() => setCheckoutModalOpen(true)}
                id="prompt-book-buy-btn"
                className="coral-btn py-3 px-7 rounded-full font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 sm:ml-auto cursor-pointer shadow-[3px_3px_0px_#2D2926]"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Buy Prompt Book Now</span>
              </button>
            </div>

          </div>

        </div>

        {/* Checkout Link / Modal */}
        {checkoutModalOpen && (
          <div className="fixed inset-0 z-50 bg-[#2D2926]/60 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="bg-[#F5ECD9] border-2 border-[#2D2926] rounded-3xl p-6 sm:p-8 max-w-md w-full shadow-[8px_8px_0px_#2D2926] relative animate-in zoom-in-95 duration-150">
              <button
                onClick={() => setCheckoutModalOpen(false)}
                className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white border-2 border-[#2D2926] flex items-center justify-center text-[#2D2926] font-bold hover:bg-[#FFF9F0] cursor-pointer"
              >
                ✕
              </button>

              <div className="text-center mb-5">
                <span className="text-4xl">📖</span>
                <h3 className="serif text-2xl font-black text-[#2D2926] mt-2">
                  Order The AI Prompt Book
                </h3>
                <p className="text-[#2D2926]/75 text-sm mt-1">
                  Instant PDF & Notion Download + Updates
                </p>
              </div>

              <div className="bg-white border-2 border-[#2D2926] rounded-2xl p-4 mb-4 shadow-[2px_2px_0px_#2D2926]">
                <div className="flex justify-between items-center pb-2 border-b border-[#2D2926]/20">
                  <span className="font-bold text-[#2D2926]">AI Prompt Playbook 2026</span>
                  <span className="serif font-black text-[#2D2926] text-lg">$49.00</span>
                </div>
                <div className="flex justify-between items-center pt-2 text-xs text-[#2D2926]/70">
                  <span>Format</span>
                  <span className="font-bold text-[#2D2926]">PDF + Notion Template</span>
                </div>
              </div>

              <div className="space-y-3">
                <a
                  href="https://www.instagram.com/pig.ai00/?hl=en"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full coral-btn py-3 px-4 rounded-full font-bold text-center block text-xs uppercase tracking-wider shadow-[3px_3px_0px_#2D2926]"
                >
                  📩 DM 'PROMPTS' on Instagram
                </a>

                <a
                  href="mailto:blast.ai.grow@gmail.com?subject=Order%20AI%20Prompt%20Book%20(%2449)&body=Hi%20PIG.ai%20Team%2C%0A%0AI%20would%20like%20to%20order%20The%20Small%20Business%20AI%20Prompt%20Book%20(%2449).%0A%0AMy%20Name%3A%0AMy%20Email%3A"
                  className="w-full sketch-btn-secondary py-3 px-4 rounded-full font-bold text-center block text-xs uppercase tracking-wider"
                >
                  ✉️ Order via Email
                </a>
              </div>

              <div className="mt-4 text-center text-xs text-[#2D2926]/75 font-handwriting text-base">
                🐷 100% 30-Day Money-Back Guarantee
              </div>
            </div>
          </div>
        )}

      </div>
    </section>
  );
};
