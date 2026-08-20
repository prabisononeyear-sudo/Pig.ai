import React, { useState } from 'react';
import { DoodlePig } from './DoodlePig';
import { Image as ImageIcon, Sparkles, RefreshCw, Upload } from 'lucide-react';

interface MascotSlotProps {
  label?: string;
  pose?: 'standing-grumpy' | 'laptop' | 'reading-book' | 'boss' | 'avatar';
  showSpeech?: boolean;
  speechText?: string;
  className?: string;
  aspect?: 'portrait' | 'square' | 'circle';
  customCaption?: string;
  size?: 'sm' | 'md' | 'lg' | 'hero';
}

export const MascotSlot: React.FC<MascotSlotProps> = ({
  label = "Hero Mascot Slot",
  pose = 'standing-grumpy',
  showSpeech = false,
  speechText,
  className = '',
  aspect = 'portrait',
  customCaption = "PIG.ai Grumpy Mascot 🐷",
  size = 'hero',
}) => {
  // Support custom uploaded image or custom URL via local state with default fallbacks
  const [customImage, setCustomImage] = useState<string | null>(null);
  const [showConfig, setShowConfig] = useState(false);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          setCustomImage(event.target.result as string);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const dimensions = {
    sm: 'w-24 h-24',
    md: 'w-40 h-44',
    lg: 'w-56 h-64',
    hero: 'w-72 sm:w-84 md:w-96 min-h-[340px] sm:min-h-[420px]',
  }[size];

  return (
    <div className={`relative group flex flex-col items-center ${className}`}>
      {/* Tape on top of card */}
      <div className="sketch-tape -top-3 left-1/2 -translate-x-1/2 opacity-90" />

      {/* Polaroid / Sketch Frame Container */}
      <div className={`relative bg-white border-2 border-[#2D2926] rounded-2xl p-4 sm:p-5 shadow-[6px_6px_0px_#2D2926] transition-transform duration-300 hover:rotate-1 ${dimensions} flex flex-col items-center justify-between`}>
        
        {/* Slot Label Badge */}
        <div className="w-full flex items-center justify-between gap-2 mb-2 pb-1 border-b border-dashed border-[#2D2926]/30">
          <span className="font-handwriting text-xs sm:text-sm font-bold text-[#2D2926] bg-[#FEE2E2] px-2.5 py-0.5 rounded-full border border-[#2D2926]">
            📌 {label}
          </span>
          <button
            onClick={() => setShowConfig(!showConfig)}
            title="Switch or replace mascot image"
            className="text-xs text-[#2D2926]/60 hover:text-[#2D2926] flex items-center gap-1 font-mono transition-colors p-1"
          >
            <RefreshCw className="w-3 h-3" />
            <span className="hidden sm:inline">Swap</span>
          </button>
        </div>

        {/* Upload / URL Config overlay if toggled */}
        {showConfig && (
          <div className="absolute inset-x-2 top-12 z-30 bg-[#F5ECD9] border-2 border-[#2D2926] rounded-xl p-3 shadow-xl text-xs space-y-2">
            <p className="font-bold text-[#2D2926]">Upload Your Pig Mascot File:</p>
            <label className="flex items-center justify-center gap-1.5 p-2 bg-white border border-[#2D2926] rounded-lg cursor-pointer hover:bg-stone-50">
              <Upload className="w-3.5 h-3.5" />
              <span>Choose PNG/JPG</span>
              <input type="file" accept="image/*" onChange={handleFileUpload} className="hidden" />
            </label>
            {customImage && (
              <button
                onClick={() => { setCustomImage(null); setShowConfig(false); }}
                className="w-full py-1 text-center bg-red-100 border border-red-500 rounded text-red-800 font-bold"
              >
                Reset to Default
              </button>
            )}
            <button
              onClick={() => setShowConfig(false)}
              className="w-full py-1 bg-[#2D2926] text-white rounded font-bold"
            >
              Done
            </button>
          </div>
        )}

        {/* Mascot Artwork Display */}
        <div className="relative w-full flex-1 flex items-center justify-center overflow-visible py-2">
          {customImage ? (
            <img
              src={customImage}
              alt="Grumpy Pink Pig Mascot"
              className="max-h-[300px] w-auto object-contain rounded-lg drop-shadow"
              referrerPolicy="no-referrer"
            />
          ) : (
            <DoodlePig
              pose={pose}
              showSpeech={showSpeech}
              speechText={speechText}
              className="w-full max-w-[280px] h-full"
            />
          )}
        </div>

        {/* Hand-written Polaroid Caption */}
        <div className="w-full text-center mt-2 pt-2 border-t border-[#2D2926]/10 flex items-center justify-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5 text-[#F08080]" />
          <span className="font-handwriting text-[#2D2926] text-base sm:text-lg font-bold">
            {customCaption}
          </span>
        </div>
      </div>
    </div>
  );
};
