import React, { useState } from 'react';
import { MascotSlot } from './MascotSlot';
import { PastelBlob, DoodleUnderline, DoodleStar, DoodleArrow } from './DoodleIcons';
import { Instagram, Mail, Send, Copy, CheckCheck, Sparkles, MessageCircle, ArrowRight } from 'lucide-react';

interface ContactProps {
  selectedPackage?: string;
}

export const Contact: React.FC<ContactProps> = ({ selectedPackage }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    business: '',
    service: selectedPackage || 'Boar ($2,500 Package)',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);
  const [copiedCode, setCopiedCode] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleCopyGrowCode = () => {
    navigator.clipboard.writeText('GROW');
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2500);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Construct mailto link
    const subject = encodeURIComponent(`Growth Inquiry from ${formData.name} - ${formData.business || 'Business'}`);
    const body = encodeURIComponent(
      `Hi PIG.ai Team,\n\nName: ${formData.name}\nEmail: ${formData.email}\nBusiness: ${formData.business}\nSelected Package / Service: ${formData.service}\n\nProject Details:\n${formData.message}\n\nLooking forward to scaling 10x with AI!`
    );
    
    // Open mail client
    window.location.href = `mailto:blast.ai.grow@gmail.com?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-16 sm:py-24 relative overflow-hidden bg-[#F5ECD9] border-t-2 border-[#2D2926]">
      
      {/* Background Pastel Blobs */}
      <div className="absolute top-1/3 left-10 w-72 h-72 rounded-full bg-[#D1FAE5]/40 blur-3xl pointer-events-none -z-10" />
      <div className="absolute bottom-10 right-10 w-96 h-96 rounded-full bg-[#FEE2E2]/40 blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header: Conversion Moment */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 mb-3">
            <span className="font-handwriting text-[#2D2926] text-xl font-bold bg-[#FEE2E2] px-3.5 py-1 rounded-full border border-[#2D2926] shadow-[2px_2px_0px_#2D2926]">
              🚀 The Conversion Moment
            </span>
          </div>

          <h2 className="serif text-4xl sm:text-5xl md:text-6xl font-black text-[#2D2926] tracking-tight">
            Let's grow your business{' '}
            <span className="inline-block transform hover:rotate-12 transition-transform cursor-pointer">
              🐷
            </span>
          </h2>

          <p className="mt-4 text-[#2D2926]/85 text-lg sm:text-xl font-normal max-w-2xl mx-auto">
            Ready to stop doing manual marketing and put your growth on autopilot? Reach out directly below or send us a quick inquiry.
          </p>

          <div className="mt-2 flex justify-center">
            <DoodleUnderline color="#F08080" className="w-56 sm:w-80 h-4" />
          </div>
        </div>

        {/* TWO BIG PRIMARY BUTTONS (Thumb Friendly) */}
        <div className="max-w-3xl mx-auto grid grid-cols-1 sm:grid-cols-2 gap-5 mb-12">
          
          {/* Instagram DM Button */}
          <a
            href="https://www.instagram.com/pig.ai00/?hl=en"
            target="_blank"
            rel="noopener noreferrer"
            id="contact-instagram-btn"
            className="coral-btn py-4 px-6 rounded-full text-xs uppercase tracking-wider font-bold flex items-center justify-center gap-3 shadow-[4px_4px_0px_#2D2926] hover:shadow-[2px_2px_0px_#2D2926] active:translate-y-1 transition-all group"
          >
            <span className="text-xl group-hover:scale-110 transition-transform">📩</span>
            <span>DM us on Instagram</span>
          </a>

          {/* Email Us Button */}
          <a
            href="mailto:blast.ai.grow@gmail.com?subject=Grow%20My%20Business%20with%20PIG.ai&body=Hi%20PIG.ai%20Team%2C%0A%0AI'm%20ready%20to%20grow%20my%20business%2010x%20with%20AI.%0A%0AMy%20Business%3A%0AMy%20Goal%3A%0ABest%20Contact%20Number%3A"
            id="contact-email-btn"
            className="sketch-btn-secondary py-4 px-6 rounded-full text-xs uppercase tracking-wider font-bold flex items-center justify-center gap-3 shadow-[4px_4px_0px_#2D2926] hover:shadow-[2px_2px_0px_#2D2926] active:translate-y-1 transition-all group"
          >
            <span className="text-xl group-hover:scale-110 transition-transform">✉️</span>
            <span>Email us directly</span>
          </a>

        </div>

        {/* QUICK CHAT CALLOUT BOX */}
        <div className="max-w-2xl mx-auto mb-14 bg-[#FEF3C7] border-2 border-[#2D2926] rounded-2xl p-4 sm:p-5 shadow-[4px_4px_0px_#2D2926] flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-white border-2 border-[#2D2926] flex items-center justify-center text-xl shadow-sm flex-shrink-0">
              💬
            </div>
            <div>
              <div className="serif text-lg font-bold text-[#2D2926]">
                Prefer a quick chat?
              </div>
              <div className="text-sm font-semibold text-[#2D2926]">
                DM us <span className="bg-white px-2 py-0.5 rounded border border-[#2D2926] font-mono font-black text-[#F08080]">"GROW"</span> on Instagram.
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleCopyGrowCode}
              className="px-3.5 py-2 bg-white border-2 border-[#2D2926] rounded-full text-xs font-bold text-[#2D2926] flex items-center gap-1.5 hover:bg-[#FFF9F0] transition-colors shadow-[2px_2px_0px_#2D2926] cursor-pointer"
            >
              {copiedCode ? <CheckCheck className="w-4 h-4 text-green-600" /> : <Copy className="w-4 h-4" />}
              <span>{copiedCode ? 'Copied "GROW"!' : 'Copy "GROW"'}</span>
            </button>
            <a
              href="https://www.instagram.com/pig.ai00/?hl=en"
              target="_blank"
              rel="noopener noreferrer"
              className="coral-btn px-4 py-2 rounded-full text-xs uppercase tracking-wider font-bold whitespace-nowrap shadow-[2px_2px_0px_#2D2926]"
            >
              Open IG ↗
            </a>
          </div>
        </div>

        {/* MAIN CONTACT FORM & MASCOT GRID */}
        <div className="max-w-4xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left / Top Form Card */}
          <div className="lg:col-span-8 bg-white border-2 border-[#2D2926] rounded-3xl p-6 sm:p-8 shadow-[7px_7px_0px_#2D2926]">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-6 pb-3 border-b-2 border-dashed border-[#2D2926]/20">
              <div>
                <h3 className="serif text-2xl font-black text-[#2D2926]">
                  Send a Growth Inquiry
                </h3>
                <p className="text-[#2D2926]/70 text-xs sm:text-sm">
                  We review your business and reply in under 4 hours.
                </p>
              </div>
              <span className="font-handwriting text-[#2D2926] text-sm sm:text-base font-bold bg-[#D1FAE5] px-3 py-1 rounded-full border border-[#2D2926]">
                ⚡ Direct to blast.ai.grow@gmail.com
              </span>
            </div>

            {submitted ? (
              <div className="bg-[#D1FAE5] border-2 border-[#2D2926] rounded-2xl p-6 text-center space-y-3 animate-in zoom-in-95">
                <span className="text-4xl">🎉</span>
                <h4 className="serif text-2xl font-black text-[#2D2926]">
                  Inquiry Generated!
                </h4>
                <p className="text-[#2D2926] text-sm">
                  Your email client has opened with your pre-filled inquiry. If it didn't open automatically, you can email us directly at:
                </p>
                <div className="bg-white border border-[#2D2926] rounded-xl p-3 font-mono font-bold text-sm text-[#2D2926] select-all">
                  blast.ai.grow@gmail.com
                </div>
                <button
                  onClick={() => setSubmitted(false)}
                  className="sketch-btn-secondary py-2 px-5 rounded-full text-xs uppercase tracking-wider font-bold mt-2 cursor-pointer"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Name */}
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#2D2926] mb-1">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      placeholder="e.g. Sarah Jenkins"
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-[#FFFDF9] border-2 border-[#2D2926] rounded-xl text-[#2D2926] font-medium placeholder-[#2D2926]/40 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#F08080]"
                    />
                  </div>

                  {/* Email */}
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#2D2926] mb-1">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      placeholder="sarah@yourbusiness.com"
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-[#FFFDF9] border-2 border-[#2D2926] rounded-xl text-[#2D2926] font-medium placeholder-[#2D2926]/40 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#F08080]"
                    />
                  </div>
                </div>

                {/* Business */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#2D2926] mb-1">
                    Business Name & Instagram / Website
                  </label>
                  <input
                    type="text"
                    name="business"
                    placeholder="e.g. Peak Coffee Roasters (@peakcoffeeroasters)"
                    value={formData.business}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-[#FFFDF9] border-2 border-[#2D2926] rounded-xl text-[#2D2926] font-medium placeholder-[#2D2926]/40 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#F08080]"
                  />
                </div>

                {/* What package / service */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#2D2926] mb-1">
                    What are you looking for?
                  </label>
                  <select
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-[#FFFDF9] border-2 border-[#2D2926] rounded-xl text-[#2D2926] font-medium focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#F08080]"
                  >
                    <option value="Boar ($2,500 Package) - Most Popular">🐗 Boar ($2,500 Package) - Most Popular</option>
                    <option value="Piglet ($1,000 Package) - Starter Sprint">🐷 Piglet ($1,000 Package) - Starter Sprint</option>
                    <option value="Boss Hog ($5,000 / Custom Enterprise)">👑 Boss Hog ($5,000 / Custom Enterprise)</option>
                    <option value="AI Prompt Book ($49 Playbook)">📖 AI Prompt Book ($49 Playbook)</option>
                    <option value="Custom AI Video / Automation Project">⚡ Custom AI Video / Automation Project</option>
                  </select>
                </div>

                {/* What you need textarea */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#2D2926] mb-1">
                    Tell us what you need & your timeline
                  </label>
                  <textarea
                    name="message"
                    rows={3}
                    placeholder="e.g. We want to produce 8 short video ads for our summer product launch and automate our incoming customer DMs..."
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-[#FFFDF9] border-2 border-[#2D2926] rounded-xl text-[#2D2926] font-medium placeholder-[#2D2926]/40 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#F08080] resize-none"
                  />
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  id="contact-form-submit-btn"
                  className="w-full coral-btn py-4 px-6 rounded-full font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer shadow-[4px_4px_0px_#2D2926]"
                >
                  <Send className="w-4 h-4" />
                  <span>Submit Inquiry to blast.ai.grow@gmail.com 🚀</span>
                </button>
              </form>
            )}
          </div>

          {/* Right Mascot Column */}
          <div className="lg:col-span-4 flex flex-col items-center justify-center space-y-4">
            <MascotSlot
              label="Contact Mascot Slot"
              pose="boss"
              showSpeech={true}
              speechText="Ready to make real money with AI? Let's talk!"
              customCaption="Boss Hog Mascot 👑"
              size="md"
            />

            <div className="w-full bg-white border-2 border-[#2D2926] rounded-2xl p-4 text-center shadow-[3px_3px_0px_#2D2926]">
              <div className="font-handwriting text-base font-bold text-[#2D2926]">
                Official Agency Email:
              </div>
              <a
                href="mailto:blast.ai.grow@gmail.com"
                className="font-mono text-xs sm:text-sm font-bold text-[#F08080] hover:underline break-all"
              >
                blast.ai.grow@gmail.com
              </a>
              <div className="mt-2 pt-2 border-t border-[#2D2926]/10 text-xs text-[#2D2926]/70 font-handwriting">
                Response Time: &lt; 4 Hours ⏱️
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
