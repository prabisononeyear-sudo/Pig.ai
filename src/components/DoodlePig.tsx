import React from 'react';

interface DoodlePigProps {
  pose?: 'standing-grumpy' | 'laptop' | 'reading-book' | 'boss' | 'avatar';
  className?: string;
  mood?: 'grumpy' | 'smug' | 'busy';
  showSpeech?: boolean;
  speechText?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
}

export const DoodlePig: React.FC<DoodlePigProps> = ({
  pose = 'standing-grumpy',
  className = '',
  showSpeech = false,
  speechText = "Stop wasting hours on manual marketing!",
}) => {
  return (
    <div className={`relative inline-flex flex-col items-center select-none ${className}`}>
      {/* Hand-drawn speech bubble */}
      {showSpeech && (
        <div className="absolute -top-14 -left-6 sm:-left-12 z-20 max-w-[200px] sm:max-w-[240px] bg-white border-2 border-stone-900 rounded-2xl px-3 py-2 shadow-[3px_3px_0px_#1C1917] font-handwriting text-stone-900 text-base sm:text-lg font-bold leading-tight transform -rotate-2 animate-bounce duration-1000">
          <span>{speechText}</span>
          <div className="absolute -bottom-2.5 left-10 w-0 h-0 border-l-[8px] border-l-transparent border-r-[8px] border-r-transparent border-t-[10px] border-t-stone-900" />
          <div className="absolute -bottom-1.5 left-[41px] w-0 h-0 border-l-[7px] border-l-transparent border-r-[7px] border-r-transparent border-t-[8px] border-t-white" />
        </div>
      )}

      {pose === 'avatar' && (
        <svg viewBox="0 0 100 100" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Hand drawn outer circle */}
          <circle cx="50" cy="50" r="45" fill="#FFE5EC" stroke="#1C1917" strokeWidth="3.5" strokeDasharray="300" strokeLinecap="round" />
          {/* Grumpy face */}
          <path d="M28 32 C26 22 34 20 38 28 Z" fill="#FFAEC0" stroke="#1C1917" strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M72 32 C74 22 66 20 62 28 Z" fill="#FFAEC0" stroke="#1C1917" strokeWidth="2.5" strokeLinejoin="round" />
          {/* Head */}
          <circle cx="50" cy="52" r="32" fill="#FFCCD5" stroke="#1C1917" strokeWidth="3" />
          {/* Hair spikes */}
          <path d="M47 18 L48 24 M51 17 L51 24 M55 19 L53 25" stroke="#1C1917" strokeWidth="2.5" strokeLinecap="round" />
          {/* Angry eyebrows */}
          <path d="M34 40 L46 44" stroke="#1C1917" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M66 40 L54 44" stroke="#1C1917" strokeWidth="3.5" strokeLinecap="round" />
          {/* Eyes */}
          <circle cx="41" cy="48" r="4.5" fill="#FFFFFF" stroke="#1C1917" strokeWidth="2" />
          <circle cx="41" cy="48" r="2" fill="#1C1917" />
          <circle cx="59" cy="48" r="4.5" fill="#FFFFFF" stroke="#1C1917" strokeWidth="2" />
          <circle cx="59" cy="48" r="2" fill="#1C1917" />
          {/* Snout */}
          <ellipse cx="50" cy="60" rx="10" ry="7" fill="#FF94A8" stroke="#1C1917" strokeWidth="2.5" />
          <ellipse cx="46" cy="60" rx="2" ry="2.5" fill="#1C1917" />
          <ellipse cx="54" cy="60" rx="2" ry="2.5" fill="#1C1917" />
          {/* Grumpy mouth */}
          <path d="M43 72 Q50 68 57 72" stroke="#1C1917" strokeWidth="2.5" strokeLinecap="round" fill="none" />
        </svg>
      )}

      {pose === 'standing-grumpy' && (
        <svg viewBox="0 0 200 240" className="w-full h-full drop-shadow-sm" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Shadow beneath */}
          <ellipse cx="100" cy="226" rx="55" ry="8" fill="#1C1917" fillOpacity="0.12" />

          {/* Left Ear */}
          <path d="M42 65 C22 45 35 22 55 42 C50 50 46 58 42 65 Z" fill="#FFAEC0" stroke="#1C1917" strokeWidth="3" strokeLinejoin="round" />
          <path d="M43 50 C36 42 42 34 49 43" stroke="#1C1917" strokeWidth="1.5" strokeLinecap="round" />

          {/* Right Ear */}
          <path d="M158 65 C178 45 165 22 145 42 C150 50 154 58 158 65 Z" fill="#FFAEC0" stroke="#1C1917" strokeWidth="3" strokeLinejoin="round" />
          <path d="M157 50 C164 42 158 34 151 43" stroke="#1C1917" strokeWidth="1.5" strokeLinecap="round" />

          {/* Body */}
          <ellipse cx="100" cy="155" rx="58" ry="60" fill="#FFCCD5" stroke="#1C1917" strokeWidth="3.5" />

          {/* Belly highlight & cross-hatch shading */}
          <ellipse cx="100" cy="165" rx="38" ry="36" fill="#FFE5EC" />
          <path d="M72 175 C80 190 120 190 128 175" stroke="#FFAEC0" strokeWidth="2" strokeLinecap="round" fill="none" />
          {/* Subtle belly hatch */}
          <path d="M78 182 L86 190 M88 180 L96 188 M98 180 L106 188 M108 182 L116 190" stroke="#1C1917" strokeWidth="1" strokeOpacity="0.3" strokeLinecap="round" />

          {/* Belly button */}
          <circle cx="100" cy="180" r="1.5" fill="#1C1917" />

          {/* Left Foot */}
          <path d="M76 210 L74 224 C74 227 88 227 88 224 L86 210 Z" fill="#FF94A8" stroke="#1C1917" strokeWidth="3" strokeLinejoin="round" />
          <path d="M81 220 L81 226" stroke="#1C1917" strokeWidth="2" strokeLinecap="round" />

          {/* Right Foot */}
          <path d="M124 210 L122 224 C122 227 136 227 136 224 L134 210 Z" fill="#FF94A8" stroke="#1C1917" strokeWidth="3" strokeLinejoin="round" />
          <path d="M129 220 L129 226" stroke="#1C1917" strokeWidth="2" strokeLinecap="round" />

          {/* Left Arm (stubby at side) */}
          <path d="M48 135 C38 150 42 165 52 168 C58 170 60 155 58 142 Z" fill="#FFAEC0" stroke="#1C1917" strokeWidth="3" strokeLinejoin="round" />
          {/* Right Arm */}
          <path d="M152 135 C162 150 158 165 148 168 C142 170 140 155 142 142 Z" fill="#FFAEC0" stroke="#1C1917" strokeWidth="3" strokeLinejoin="round" />

          {/* Head */}
          <ellipse cx="100" cy="85" rx="55" ry="48" fill="#FFCCD5" stroke="#1C1917" strokeWidth="3.5" />

          {/* Hair spikes on top */}
          <path d="M94 36 L96 44 M100 34 L100 45 M106 37 L103 45" stroke="#1C1917" strokeWidth="2.5" strokeLinecap="round" />

          {/* Forehead wrinkles (extra grumpy) */}
          <path d="M88 52 C95 49 105 49 112 52" stroke="#1C1917" strokeWidth="2" strokeLinecap="round" fill="none" />
          <path d="M92 58 C97 56 103 56 108 58" stroke="#1C1917" strokeWidth="1.5" strokeLinecap="round" fill="none" />

          {/* Big angry eyebrows */}
          <path d="M68 62 L94 70" stroke="#1C1917" strokeWidth="4.5" strokeLinecap="round" />
          <path d="M132 62 L106 70" stroke="#1C1917" strokeWidth="4.5" strokeLinecap="round" />

          {/* Eyes (wide, intense stare) */}
          <ellipse cx="82" cy="80" rx="14" ry="16" fill="#FFFFFF" stroke="#1C1917" strokeWidth="3" />
          <circle cx="85" cy="80" r="4" fill="#1C1917" />
          <circle cx="83" cy="78" r="1.5" fill="#FFFFFF" />

          <ellipse cx="118" cy="80" rx="14" ry="16" fill="#FFFFFF" stroke="#1C1917" strokeWidth="3" />
          <circle cx="115" cy="80" r="4" fill="#1C1917" />
          <circle cx="113" cy="78" r="1.5" fill="#FFFFFF" />

          {/* Snout */}
          <ellipse cx="100" cy="100" rx="18" ry="12" fill="#FF94A8" stroke="#1C1917" strokeWidth="3" />
          <ellipse cx="93" cy="100" rx="3.5" ry="4.5" fill="#1C1917" />
          <ellipse cx="107" cy="100" rx="3.5" ry="4.5" fill="#1C1917" />

          {/* Grumpy scowl mouth */}
          <path d="M80 120 C90 114 110 114 120 120" stroke="#1C1917" strokeWidth="3.5" strokeLinecap="round" fill="none" />

          {/* Cheek blush spots (watercolor sketch look) */}
          <circle cx="62" cy="98" r="6" fill="#FFAEC0" fillOpacity="0.6" />
          <circle cx="138" cy="98" r="6" fill="#FFAEC0" fillOpacity="0.6" />

          {/* Sweat / stress doodles */}
          <path d="M152 74 C155 70 158 72 156 76 C155 78 152 78 152 74 Z" fill="#93C5FD" stroke="#1C1917" strokeWidth="1.5" />
          <path d="M45 74 C42 70 39 72 41 76 C42 78 45 78 45 74 Z" fill="#93C5FD" stroke="#1C1917" strokeWidth="1.5" />
        </svg>
      )}

      {pose === 'laptop' && (
        <svg viewBox="0 0 220 220" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
          <ellipse cx="110" cy="200" rx="70" ry="8" fill="#1C1917" fillOpacity="0.12" />

          {/* Body sitting */}
          <ellipse cx="110" cy="140" rx="50" ry="45" fill="#FFCCD5" stroke="#1C1917" strokeWidth="3" />

          {/* Head */}
          <ellipse cx="110" cy="75" rx="46" ry="40" fill="#FFCCD5" stroke="#1C1917" strokeWidth="3" />

          {/* Ears */}
          <path d="M68 50 C55 35 62 20 78 35 Z" fill="#FFAEC0" stroke="#1C1917" strokeWidth="2.5" />
          <path d="M152 50 C165 35 158 20 142 35 Z" fill="#FFAEC0" stroke="#1C1917" strokeWidth="2.5" />

          {/* Eyebrows */}
          <path d="M84 60 L102 66" stroke="#1C1917" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M136 60 L118 66" stroke="#1C1917" strokeWidth="3.5" strokeLinecap="round" />

          {/* Eyes looking at laptop */}
          <circle cx="95" cy="72" r="8" fill="#FFFFFF" stroke="#1C1917" strokeWidth="2.5" />
          <circle cx="96" cy="74" r="3" fill="#1C1917" />
          <circle cx="125" cy="72" r="8" fill="#FFFFFF" stroke="#1C1917" strokeWidth="2.5" />
          <circle cx="124" cy="74" r="3" fill="#1C1917" />

          {/* Snout */}
          <ellipse cx="110" cy="90" rx="14" ry="10" fill="#FF94A8" stroke="#1C1917" strokeWidth="2.5" />
          <circle cx="105" cy="90" r="2.5" fill="#1C1917" />
          <circle cx="115" cy="90" r="2.5" fill="#1C1917" />

          {/* Mouth */}
          <path d="M96 106 C105 102 115 102 124 106" stroke="#1C1917" strokeWidth="2.5" strokeLinecap="round" fill="none" />

          {/* Laptop Screen with glowing AI logo */}
          <rect x="65" y="115" width="90" height="55" rx="6" fill="#1E293B" stroke="#1C1917" strokeWidth="3" transform="rotate(-3 110 140)" />
          <rect x="70" y="120" width="80" height="45" rx="3" fill="#D7F3E3" />
          <text x="76" y="145" fontFamily="var(--font-serif)" fontSize="13" fontWeight="bold" fill="#1C1917">⚡ 10X AI RUN</text>
          <path d="M76 153 L135 153" stroke="#10B981" strokeWidth="3" strokeLinecap="round" />

          {/* Laptop base keyboard */}
          <path d="M50 178 L170 178 L160 192 L60 192 Z" fill="#CBD5E1" stroke="#1C1917" strokeWidth="3" strokeLinejoin="round" />

          {/* Pig hands on keyboard */}
          <ellipse cx="85" cy="176" rx="8" ry="6" fill="#FFAEC0" stroke="#1C1917" strokeWidth="2.5" />
          <ellipse cx="135" cy="176" rx="8" ry="6" fill="#FFAEC0" stroke="#1C1917" strokeWidth="2.5" />

          {/* Coffee mug steaming beside laptop */}
          <rect x="175" y="165" width="18" height="22" rx="3" fill="#F08080" stroke="#1C1917" strokeWidth="2" />
          <path d="M193 170 C198 170 198 180 193 180" stroke="#1C1917" strokeWidth="2" fill="none" />
          <path d="M180 158 C180 154 185 154 185 150" stroke="#78716C" strokeWidth="1.5" strokeLinecap="round" fill="none" />
        </svg>
      )}

      {pose === 'reading-book' && (
        <svg viewBox="0 0 200 220" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
          <ellipse cx="100" cy="200" rx="60" ry="8" fill="#1C1917" fillOpacity="0.12" />

          {/* Body */}
          <ellipse cx="100" cy="130" rx="45" ry="42" fill="#FFCCD5" stroke="#1C1917" strokeWidth="3" />

          {/* Head with reading glasses */}
          <ellipse cx="100" cy="70" rx="44" ry="38" fill="#FFCCD5" stroke="#1C1917" strokeWidth="3" />
          <path d="M65 45 C52 32 58 18 74 32 Z" fill="#FFAEC0" stroke="#1C1917" strokeWidth="2.5" />
          <path d="M135 45 C148 32 142 18 126 32 Z" fill="#FFAEC0" stroke="#1C1917" strokeWidth="2.5" />

          {/* Glasses */}
          <rect x="70" y="58" width="24" height="20" rx="6" fill="#FEF3C7" fillOpacity="0.5" stroke="#1C1917" strokeWidth="3" />
          <rect x="106" y="58" width="24" height="20" rx="6" fill="#FEF3C7" fillOpacity="0.5" stroke="#1C1917" strokeWidth="3" />
          <path d="M94 68 L106 68" stroke="#1C1917" strokeWidth="3" />

          {/* Eyes looking down at book */}
          <circle cx="82" cy="68" r="3" fill="#1C1917" />
          <circle cx="118" cy="68" r="3" fill="#1C1917" />

          {/* Snout */}
          <ellipse cx="100" cy="85" rx="13" ry="9" fill="#FF94A8" stroke="#1C1917" strokeWidth="2.5" />
          <circle cx="96" cy="85" r="2" fill="#1C1917" />
          <circle cx="104" cy="85" r="2" fill="#1C1917" />

          {/* Big Open AI Prompt Book */}
          <path d="M35 125 L100 135 L100 185 L35 175 Z" fill="#FFFBEB" stroke="#1C1917" strokeWidth="3" strokeLinejoin="round" />
          <path d="M100 135 L165 125 L165 175 L100 185 Z" fill="#FFFBEB" stroke="#1C1917" strokeWidth="3" strokeLinejoin="round" />
          <path d="M100 135 L100 185" stroke="#1C1917" strokeWidth="3" />

          {/* Cover spine */}
          <path d="M33 176 L100 187 L167 176" stroke="#F08080" strokeWidth="5" strokeLinecap="round" fill="none" />

          {/* Prompt lines inside book */}
          <path d="M45 142 L90 148 M45 152 L85 157 M45 162 L88 167" stroke="#94A3B8" strokeWidth="2" strokeLinecap="round" />
          <path d="M110 148 L155 142 M112 157 L150 152 M110 167 L155 162" stroke="#94A3B8" strokeWidth="2" strokeLinecap="round" />

          {/* Glowing star on book */}
          <path d="M100 115 L103 122 L110 123 L105 128 L107 135 L100 131 L93 135 L95 128 L90 123 L97 122 Z" fill="#FBBF24" stroke="#1C1917" strokeWidth="1.5" />

          {/* Hands holding book */}
          <ellipse cx="40" cy="155" rx="8" ry="6" fill="#FFAEC0" stroke="#1C1917" strokeWidth="2.5" />
          <ellipse cx="160" cy="155" rx="8" ry="6" fill="#FFAEC0" stroke="#1C1917" strokeWidth="2.5" />
        </svg>
      )}

      {pose === 'boss' && (
        <svg viewBox="0 0 200 220" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
          <ellipse cx="100" cy="205" rx="60" ry="8" fill="#1C1917" fillOpacity="0.12" />

          {/* Golden Crown */}
          <path d="M75 35 L82 15 L100 28 L118 15 L125 35 Z" fill="#FBBF24" stroke="#1C1917" strokeWidth="2.5" strokeLinejoin="round" />
          <circle cx="82" cy="14" r="2.5" fill="#EF4444" />
          <circle cx="100" cy="26" r="2.5" fill="#3B82F6" />
          <circle cx="118" cy="14" r="2.5" fill="#10B981" />

          {/* Body in Boss Suit */}
          <ellipse cx="100" cy="140" rx="55" ry="50" fill="#1E293B" stroke="#1C1917" strokeWidth="3.5" />
          {/* White shirt & Coral tie */}
          <path d="M85 110 L100 145 L115 110 Z" fill="#FFFFFF" />
          <path d="M96 112 L104 112 L106 142 L100 155 L94 142 Z" fill="#F08080" stroke="#1C1917" strokeWidth="1.5" />

          {/* Head with Cool Sunglasses */}
          <ellipse cx="100" cy="80" rx="48" ry="42" fill="#FFCCD5" stroke="#1C1917" strokeWidth="3.5" />

          {/* Ears */}
          <path d="M60 55 C48 40 55 25 70 40 Z" fill="#FFAEC0" stroke="#1C1917" strokeWidth="2.5" />
          <path d="M140 55 C152 40 145 25 130 40 Z" fill="#FFAEC0" stroke="#1C1917" strokeWidth="2.5" />

          {/* Cool Sunglasses */}
          <path d="M68 68 L98 70 L94 88 L70 86 Z" fill="#0F172A" stroke="#1C1917" strokeWidth="3" />
          <path d="M102 70 L132 68 L130 86 L106 88 Z" fill="#0F172A" stroke="#1C1917" strokeWidth="3" />
          <path d="M98 72 L102 72" stroke="#1C1917" strokeWidth="3" />
          {/* Glasses glint */}
          <path d="M74 72 L84 82" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
          <path d="M108 72 L118 82" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />

          {/* Snout */}
          <ellipse cx="100" cy="98" rx="15" ry="10" fill="#FF94A8" stroke="#1C1917" strokeWidth="2.5" />
          <circle cx="95" cy="98" r="2.5" fill="#1C1917" />
          <circle cx="105" cy="98" r="2.5" fill="#1C1917" />

          {/* Smug smirk */}
          <path d="M90 114 C100 118 114 116 118 110" stroke="#1C1917" strokeWidth="3" strokeLinecap="round" fill="none" />

          {/* Big bag of coins in hand */}
          <path d="M140 160 C155 150 175 160 170 185 C165 200 140 200 135 185 Z" fill="#FBBF24" stroke="#1C1917" strokeWidth="3" />
          <text x="146" y="184" fontFamily="sans-serif" fontSize="16" fontWeight="bold" fill="#1C1917">$</text>
          <path d="M150 156 L155 150 M153 156 L158 152" stroke="#1C1917" strokeWidth="2" />
        </svg>
      )}
    </div>
  );
};
