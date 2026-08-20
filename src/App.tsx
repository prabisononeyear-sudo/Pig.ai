import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Services } from './components/Services';
import { Portfolio } from './components/Portfolio';
import { Pricing } from './components/Pricing';
import { PromptBook } from './components/PromptBook';
import { WhyUs } from './components/WhyUs';
import { Contact } from './components/Contact';
import { FollowStrip } from './components/FollowStrip';
import { Footer } from './components/Footer';

export default function App() {
  const [selectedPackage, setSelectedPackage] = useState<string>('Boar ($2,500 Package) - Most Popular');

  const handleSelectPackage = (pkgName: string) => {
    setSelectedPackage(`${pkgName} Package`);
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectService = (serviceTitle: string) => {
    setSelectedPackage(`Custom ${serviceTitle} Project`);
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#F5ECD9] text-[#2D2926] flex flex-col selection:bg-[#F08080] selection:text-white">
      {/* Sticky Navigation Bar */}
      <Navbar />

      <main className="flex-grow">
        {/* Hero Section */}
        <Hero onContactClick={() => handleSelectPackage('Boar')} />

        {/* What We Do (4 Doodle Services) */}
        <Services onSelectService={handleSelectService} />

        {/* Our Work Portfolio Showcase */}
        <Portfolio />

        {/* Packages / Pricing (Piglet, Boar, Boss Hog) */}
        <Pricing onSelectPackage={handleSelectPackage} />

        {/* Digital Products Feature: AI Prompt Book */}
        <PromptBook />

        {/* Why Us Strip */}
        <WhyUs />

        {/* Contact Section: The Conversion Moment */}
        <Contact selectedPackage={selectedPackage} />

        {/* Follow Strip (Instagram, TikTok, YouTube, Facebook) */}
        <FollowStrip />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
