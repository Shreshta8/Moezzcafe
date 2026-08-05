import React from 'react';

interface MoezLogoProps {
  size?: number;
  className?: string;
  variant?: 'dark' | 'light' | 'accent' | 'monochrome';
  showText?: boolean;
}

export const MoezLogo: React.FC<MoezLogoProps> = ({
  size = 120,
  className = '',
  variant = 'dark',
}) => {
  // Color tokens based on variant
  const colors = {
    dark: {
      ring: '#4A2E1F',
      innerBg: '#4A2E1F',
      bean: '#C9986E',
      controller: '#F8F4EE',
      textTop: '#4A2E1F',
      textBottom: '#8A5C3C',
      steam: '#C9986E',
    },
    light: {
      ring: '#F8F4EE',
      innerBg: '#F8F4EE',
      bean: '#8A5C3C',
      controller: '#2B211B',
      textTop: '#F8F4EE',
      textBottom: '#C9986E',
      steam: '#F8F4EE',
    },
    accent: {
      ring: '#8A5C3C',
      innerBg: '#8A5C3C',
      bean: '#C9986E',
      controller: '#F8F4EE',
      textTop: '#4A2E1F',
      textBottom: '#C9986E',
      steam: '#C9986E',
    },
    monochrome: {
      ring: '#2B211B',
      innerBg: '#2B211B',
      bean: '#8A5C3C',
      controller: '#F8F4EE',
      textTop: '#2B211B',
      textBottom: '#4A2E1F',
      steam: '#8A5C3C',
    },
  }[variant];

  return (
    <div
      style={{ width: size, height: size }}
      className={`relative inline-flex items-center justify-center select-none ${className}`}
    >
      <svg
        viewBox="0 0 240 240"
        width="100%"
        height="100%"
        className="overflow-visible"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          {/* Top text curved path */}
          <path
            id="topArcPath"
            d="M 38 120 A 82 82 0 0 1 202 120"
            fill="none"
          />
          {/* Bottom text curved path */}
          <path
            id="bottomArcPath"
            d="M 202 120 A 82 82 0 0 1 38 120"
            fill="none"
          />
        </defs>

        {/* Outer Circle Accent Border */}
        <circle
          cx="120"
          cy="120"
          r="114"
          fill="none"
          stroke={colors.ring}
          strokeWidth="2.5"
        />

        {/* Inner Concentric Circle Border */}
        <circle
          cx="120"
          cy="120"
          r="106"
          fill="none"
          stroke={colors.ring}
          strokeWidth="1.2"
          strokeDasharray="4 2"
        />

        {/* Curved Top Text: "Moe'Z Cafe" */}
        <text
          fill={colors.textTop}
          fontSize="17"
          fontWeight="700"
          letterSpacing="2.8"
          fontFamily="'Playfair Display', Georgia, serif"
        >
          <textPath href="#topArcPath" startOffset="50%" textAnchor="middle">
            MOE'Z CAFE
          </textPath>
        </text>

        {/* Curved Bottom Text: "Chai & Chill" */}
        <text
          fill={colors.textBottom}
          fontSize="18"
          fontWeight="500"
          letterSpacing="1.5"
          fontFamily="'Brush Script MT', 'Dancing Script', cursive, serif"
          fontStyle="italic"
        >
          <textPath href="#bottomArcPath" startOffset="50%" textAnchor="middle">
            Chai &amp; Chill
          </textPath>
        </text>

        {/* Side Accent Dots / Diamonds */}
        <circle cx="36" cy="120" r="3" fill={colors.ring} />
        <circle cx="204" cy="120" r="3" fill={colors.ring} />

        {/* Center Main Dark Circle Badge */}
        <circle
          cx="120"
          cy="120"
          r="62"
          fill={colors.innerBg}
          stroke={colors.ring}
          strokeWidth="1.5"
        />

        {/* Steam Wisps rising above inner icon */}
        <g stroke={colors.steam} strokeWidth="2" strokeLinecap="round" fill="none" opacity="0.9">
          <path d="M 108 72 Q 104 65 108 58" />
          <path d="M 120 70 Q 124 62 120 54" />
          <path d="M 132 72 Q 128 65 132 58" />
        </g>

        {/* CENTER EMBLEM: MERGED COFFEE BEAN + GAME CONTROLLER */}
        <g transform="translate(120, 125)">
          {/* Left Half: Coffee Bean */}
          <path
            d="M -5 -25 C -28 -25 -38 -5 -38 12 C -38 30 -22 36 -5 36 C -5 20 -5 -10 -5 -25 Z"
            fill={colors.bean}
          />
          {/* Coffee Bean S-Curve Center Crease */}
          <path
            d="M -22 -20 Q -10 -2 -22 18 Q -30 28 -20 32"
            fill="none"
            stroke={colors.innerBg}
            strokeWidth="2.5"
            strokeLinecap="round"
          />

          {/* Right Half: Game Controller Silhouette */}
          <path
            d="M -2 -22 C 18 -22 36 -12 38 6 C 40 22 28 35 18 35 C 10 35 6 26 2 24 C -2 22 -2 -5 -2 -22 Z"
            fill={colors.controller}
          />

          {/* D-Pad Cross on Left Side of Controller */}
          <g fill={colors.innerBg}>
            <rect x="8" y="0" width="3.5" height="11" rx="1" />
            <rect x="4.25" y="3.75" width="11" height="3.5" rx="1" />
          </g>

          {/* Action Buttons (4 Dots in Diamond Pattern) on Right Side of Controller */}
          <g fill={colors.innerBg}>
            <circle cx="28" cy="1" r="2" />
            <circle cx="24" cy="5" r="2" />
            <circle cx="32" cy="5" r="2" />
            <circle cx="28" cy="9" r="2" />
          </g>
        </g>
      </svg>
    </div>
  );
};
