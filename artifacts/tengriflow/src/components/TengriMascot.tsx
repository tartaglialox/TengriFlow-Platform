import React from 'react';

type TengriMascotProps = {
  className?: string;
  size?: 'small' | 'large';
};

export function TengriMascot({ className = '', size = 'large' }: TengriMascotProps) {
  const isLarge = size === 'large';
  const width = isLarge ? 300 : 40;
  const height = isLarge ? 300 : 40;

  return (
    <div className={`relative flex items-center justify-center ${className}`}>
      <style>{`
        @keyframes float-mascot {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-6px); }
        }
        @keyframes blink-mascot {
          0%, 48%, 52%, 100% { opacity: 0; }
          50% { opacity: 1; }
        }
        .animate-float-mascot {
          animation: float-mascot 3s ease-in-out infinite;
        }
        .animate-blink-mascot {
          animation: blink-mascot 4s infinite;
        }
      `}</style>
      <svg
        width={width}
        height={height}
        viewBox="0 0 200 200"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="animate-float-mascot"
      >
        {/* Tail */}
        <path d="M140 140 C170 140, 180 110, 160 100 C150 95, 140 110, 145 120" fill="#E8DCC4" stroke="#C4B599" strokeWidth="4" strokeLinecap="round" />
        
        {/* Body */}
        <circle cx="100" cy="110" r="50" fill="#F4E9D8" />
        
        {/* Fur spots */}
        <circle cx="70" cy="120" r="4" fill="#C4B599" opacity="0.6" />
        <circle cx="80" cy="135" r="5" fill="#C4B599" opacity="0.6" />
        <circle cx="120" cy="125" r="6" fill="#C4B599" opacity="0.6" />
        <circle cx="130" cy="105" r="4" fill="#C4B599" opacity="0.6" />
        
        {/* Head */}
        <circle cx="100" cy="80" r="40" fill="#F4E9D8" />
        
        {/* Ears */}
        <path d="M65 60 L50 20 L85 45 Z" fill="#E8DCC4" />
        <path d="M135 60 L150 20 L115 45 Z" fill="#E8DCC4" />
        <path d="M50 20 L45 10" stroke="#333" strokeWidth="2" strokeLinecap="round" />
        <path d="M150 20 L155 10" stroke="#333" strokeWidth="2" strokeLinecap="round" />

        {/* Face */}
        <circle cx="100" cy="95" r="15" fill="#FFF" />
        <path d="M95 90 C100 95, 100 95, 105 90" stroke="#333" strokeWidth="2" strokeLinecap="round" fill="none" />
        <circle cx="100" cy="85" r="3" fill="#333" />
        
        {/* Eyes */}
        <circle cx="80" cy="75" r="6" fill="#10B981" />
        <circle cx="120" cy="75" r="6" fill="#10B981" />
        <circle cx="82" cy="73" r="2" fill="#FFF" />
        <circle cx="122" cy="73" r="2" fill="#FFF" />
        
        {/* Blinking Eyelids */}
        <g className="animate-blink-mascot">
          <rect x="74" y="69" width="12" height="12" fill="#F4E9D8" />
          <rect x="114" y="69" width="12" height="12" fill="#F4E9D8" />
        </g>
        
        {/* Ak kalpak (Hat) */}
        <path d="M70 45 L100 10 L130 45 Z" fill="#FFF" />
        <path d="M70 45 C85 50, 115 50, 130 45 C135 45, 135 40, 130 40 L70 40 C65 40, 65 45, 70 45 Z" fill="#FFF" stroke="#E5E7EB" strokeWidth="1" />
        <path d="M100 10 L100 45" stroke="#10B981" strokeWidth="2" strokeDasharray="4 2" />
        <path d="M95 10 C100 5, 100 5, 105 10" stroke="#10B981" strokeWidth="2" fill="none" />
      </svg>
    </div>
  );
}
