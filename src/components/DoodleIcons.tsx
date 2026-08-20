import React from 'react';

export const DoodleArrow: React.FC<{ className?: string; direction?: 'right' | 'down' | 'curve-down' | 'curve-up' }> = ({
  className = 'w-16 h-12 text-stone-900',
  direction = 'curve-down'
}) => {
  if (direction === 'curve-down') {
    return (
      <svg viewBox="0 0 100 80" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
        <path d="M10 20 C 40 10, 75 25, 75 60" stroke="currentColor" strokeWidth="3" strokeLinecap="round" fill="none" />
        <path d="M60 55 L 75 62 L 80 48" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </svg>
    );
  }

  if (direction === 'curve-up') {
    return (
      <svg viewBox="0 0 100 80" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
        <path d="M15 65 C 45 65, 70 50, 78 20" stroke="currentColor" strokeWidth="3" strokeLinecap="round" fill="none" />
        <path d="M68 28 L 78 18 L 86 30" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </svg>
    );
  }

  if (direction === 'down') {
    return (
      <svg viewBox="0 0 60 90" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
        <path d="M30 10 C 28 35, 32 60, 30 75" stroke="currentColor" strokeWidth="3" strokeLinecap="round" fill="none" />
        <path d="M18 65 L 30 78 L 42 65" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 100 40" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <path d="M10 20 Q 50 15 85 20" stroke="currentColor" strokeWidth="3" strokeLinecap="round" fill="none" />
      <path d="M72 10 L 88 20 L 72 30" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </svg>
  );
};

export const DoodleStar: React.FC<{ className?: string; color?: string }> = ({
  className = 'w-6 h-6',
  color = '#FBBF24'
}) => (
  <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <path
      d="M20 4 L23.5 14.5 L34.5 15.5 L26 23 L28.5 34 L20 28 L11.5 34 L14 23 L5.5 15.5 L16.5 14.5 Z"
      fill={color}
      stroke="#1C1917"
      strokeWidth="2"
      strokeLinejoin="round"
    />
  </svg>
);

export const DoodleUnderline: React.FC<{ className?: string; color?: string }> = ({
  className = 'w-full h-4',
  color = '#F08080'
}) => (
  <svg viewBox="0 0 200 20" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} preserveAspectRatio="none">
    <path
      d="M5 12 C 40 5, 80 16, 120 10 C 150 6, 180 14, 195 9"
      stroke={color}
      strokeWidth="4"
      strokeLinecap="round"
      fill="none"
    />
  </svg>
);

export const DoodleDoubleUnderline: React.FC<{ className?: string; color?: string }> = ({
  className = 'w-full h-5',
  color = '#1C1917'
}) => (
  <svg viewBox="0 0 200 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} preserveAspectRatio="none">
    <path
      d="M4 8 C 50 4, 100 12, 150 6 C 170 4, 185 8, 196 6"
      stroke={color}
      strokeWidth="2.5"
      strokeLinecap="round"
      fill="none"
    />
    <path
      d="M10 16 C 55 12, 95 19, 140 14 C 160 12, 175 16, 190 14"
      stroke={color}
      strokeWidth="2"
      strokeLinecap="round"
      fill="none"
    />
  </svg>
);

export const PastelBlob: React.FC<{
  color?: 'mint' | 'peach' | 'yellow' | 'lavender' | 'pink';
  className?: string;
  children?: React.ReactNode;
}> = ({ color = 'yellow', className = '', children }) => {
  const blobClasses = {
    mint: 'bg-[#D1FAE5] rounded-[40%_60%_70%_30%/40%_50%_60%_50%]',
    peach: 'bg-[#FEE2E2] rounded-[60%_40%_30%_70%/60%_30%_70%_40%]',
    yellow: 'bg-[#FEF3C7] rounded-full',
    lavender: 'bg-[#EDE9FE] rounded-[55%_45%_65%_35%/45%_55%_35%_65%]',
    pink: 'bg-[#FFE5EC] rounded-[50%_50%_60%_40%/40%_60%_50%_50%]',
  }[color];

  return (
    <span className={`relative inline-block px-3 py-1 ${className}`}>
      <span
        className={`absolute inset-0 -z-10 opacity-95 transition-transform ${blobClasses}`}
      />
      {children}
    </span>
  );
};
