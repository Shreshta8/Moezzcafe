import React from 'react';
import { motion } from 'motion/react';
import { Coffee, Calendar, MapPin, Clock, Gamepad2, Sparkles, ArrowRight } from 'lucide-react';
import { ReservationType } from '../types';
import { MoezLogo } from './MoezLogo';

interface HeroProps {
  onOpenReservation: (type?: ReservationType) => void;
  onOpenMenu: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenReservation, onOpenMenu }) => {
  return (
    <section className="relative min-h-[82vh] lg:min-h-[85vh] lg:max-h-[850px] w-full flex flex-col justify-between overflow-x-clip bg-[#F8F4EE] text-[#2B211B] pt-16 sm:pt-18 lg:pt-16 xl:pt-20 pb-0 selection:bg-[#C9986E]/30 selection:text-[#2B211B]">
      
      {/* 1. Subtle Background Texture & Ambient Lighting */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
        {/* Soft Golden Sunlight Directional Beam */}
        <div className="absolute -top-40 left-1/6 w-[700px] h-[700px] bg-gradient-to-br from-[#C9986E]/18 via-[#EFE6DC]/25 to-transparent blur-3xl rounded-full transform -rotate-12" />
        <div className="absolute top-1/4 right-0 w-[600px] h-[600px] bg-gradient-to-l from-[#8A5C3C]/12 via-[#C9986E]/8 to-transparent blur-3xl rounded-full" />
        
        {/* Organic Faint Coffee Bean Silhouettes (< 5% Opacity) */}
        <div className="absolute top-24 left-[4%] opacity-[0.04] blur-[0.5px] transform -rotate-45 pointer-events-none select-none">
          <svg width="60" height="42" viewBox="0 0 40 28" fill="#2B211B">
            <path d="M20 0C8.954 0 0 6.268 0 14c0 7.732 8.954 14 20 14s20-6.268 20-14C40 6.268 31.046 0 20 0zm-2 24c-6-2-10-6-10-10s4-8 10-10c0 4-2 10 0 20z"/>
          </svg>
        </div>
        <div className="absolute bottom-32 left-[38%] opacity-[0.035] blur-[0.8px] transform rotate-25 pointer-events-none select-none">
          <svg width="48" height="34" viewBox="0 0 40 28" fill="#2B211B">
            <path d="M20 0C8.954 0 0 6.268 0 14c0 7.732 8.954 14 20 14s20-6.268 20-14C40 6.268 31.046 0 20 0zm-2 24c-6-2-10-6-10-10s4-8 10-10c0 4-2 10 0 20z"/>
          </svg>
        </div>

        {/* Faint Botanical Line Art Accent */}
        <div className="absolute bottom-10 left-[12%] opacity-[0.03] pointer-events-none select-none">
          <svg width="120" height="120" viewBox="0 0 100 100" fill="none" stroke="#2B211B" strokeWidth="1">
            <path d="M50 90C50 90 30 60 30 40C30 20 50 10 50 10C50 10 70 20 70 40C70 60 50 90 50 90Z" />
            <path d="M50 10V90" />
            <path d="M35 35L65 45" />
            <path d="M65 25L35 35" />
            <path d="M35 55L65 65" />
          </svg>
        </div>

        {/* Floating Sunlight Dust Particles */}
        {[...Array(7)].map((_, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0.15, y: 0 }}
            animate={{
              opacity: [0.15, 0.6, 0.15],
              y: [-15, -50, -15],
              x: [0, i % 2 === 0 ? 12 : -12, 0],
            }}
            transition={{
              duration: 5.5 + i * 1.8,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: i * 0.7,
            }}
            className="absolute w-1.5 h-1.5 rounded-full bg-[#C9986E]/45 blur-[0.4px]"
            style={{
              top: `${15 + i * 10}%`,
              right: `${10 + (i * 12) % 38}%`,
            }}
          />
        ))}
      </div>

      {/* 2. Main Editorial Magazine Layout Container (55% Text / 45% Image Grid Split) */}
      <div className="relative z-10 max-w-[1550px] xl:max-w-[1680px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-14 w-full my-auto py-1 sm:py-2 lg:py-1">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 xl:gap-12 items-center">
          
          {/* LEFT COLUMN: ~55% Desktop Grid Width (7 of 12 Columns) - Primary Focal Point */}
          <div className="lg:col-span-7 flex flex-col items-start text-left space-y-4 lg:space-y-5 xl:space-y-6 max-w-2xl lg:max-w-none">
            
            {/* Top Brand Header & Location Tag */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="flex items-center space-x-3.5"
            >
              <div 
                className="hover:scale-105 transition-transform duration-500 cursor-pointer shrink-0"
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              >
                <MoezLogo size={82} variant="dark" className="drop-shadow-xs" />
              </div>

              <div className="h-8 w-[1px] bg-[#C9986E]/40 hidden sm:block" />

              <div>
                <span className="text-[10px] sm:text-[11px] font-mono uppercase tracking-[0.35em] text-[#C9986E] font-semibold block leading-tight">
                  Jubilee Hills • Hyderabad
                </span>
                <span className="text-xs sm:text-sm font-serif italic text-[#8A5C3C]">
                  Artisanal Coffee &amp; Leisure Sanctuary
                </span>
              </div>
            </motion.div>

            {/* Dominant Two-Line Editorial Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.15 }}
              className="font-serif font-medium tracking-tight text-[#1F1713]"
            >
              {/* Line 1: Sip. and Play. on the same line with generous spacing */}
              <div className="flex items-baseline space-x-4 sm:space-x-8 lg:space-x-10 text-3xl xs:text-4xl sm:text-5xl lg:text-[4.5rem] xl:text-[5.25rem] 2xl:text-[5.75rem] leading-[0.95]">
                <span className="text-[#1F1713]">Sip.</span>
                <span className="italic font-light text-[#8A5C3C]">Play.</span>
              </div>

              {/* Line 2: Connect. directly underneath, aligned with left edge of Sip., slightly larger as a visual anchor */}
              <div className="mt-1 sm:mt-1.5 font-serif italic text-[#C9986E] text-4xl xs:text-5xl sm:text-6xl lg:text-[5.25rem] xl:text-[6.15rem] 2xl:text-[6.85rem] leading-[0.90]">
                Connect.
              </div>
            </motion.h1>

            {/* Supporting Description (20–22px, limited to ~500px width) */}
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="text-base sm:text-lg lg:text-lg xl:text-xl text-[#754B2F] font-light leading-relaxed max-w-[500px]"
            >
              An artisanal coffee sanctuary where slow-simmered saffron chai and specialty single-origin espresso meet warm conversation, grandmaster chess, and private PS5 gaming lounges.
            </motion.p>

            {/* Primary & Secondary CTA Buttons (Slightly larger with increased padding) */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="flex flex-wrap items-center gap-3.5 pt-1"
            >
              {/* Primary Button */}
              <button
                onClick={() => onOpenReservation('table')}
                className="group relative bg-[#8A5C3C] hover:bg-[#4A2E1F] text-[#F8F4EE] px-8 py-4 rounded-full text-xs sm:text-sm font-mono font-semibold uppercase tracking-widest transition-all duration-300 shadow-md hover:shadow-xl hover:-translate-y-0.5 flex items-center space-x-2.5 cursor-pointer overflow-hidden"
              >
                <Calendar className="w-4 h-4 text-[#C9986E] group-hover:scale-110 transition-transform duration-300" />
                <span className="relative z-10">Reserve a Table</span>
              </button>

              {/* Secondary Button */}
              <button
                onClick={onOpenMenu}
                className="group relative bg-transparent hover:bg-[#8A5C3C] text-[#4A2E1F] hover:text-[#F8F4EE] px-8 py-4 rounded-full text-xs sm:text-sm font-mono font-semibold uppercase tracking-widest transition-all duration-300 border border-[#8A5C3C]/40 flex items-center space-x-2.5 shadow-xs hover:-translate-y-0.5 cursor-pointer overflow-hidden"
              >
                <Coffee className="w-4 h-4 text-[#8A5C3C] group-hover:text-[#F8F4EE] transition-colors duration-300" />
                <span className="relative z-10">Explore Menu</span>
                <ArrowRight className="w-4 h-4 text-[#8A5C3C] group-hover:text-[#F8F4EE] group-hover:translate-x-1 transition-all duration-300" />
              </button>
            </motion.div>

            {/* Micro Details Row with Minimal Icons */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="pt-2.5 border-t border-[#C9986E]/25 w-full max-w-xl"
            >
              <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-y-1.5 gap-x-4 text-[10px] sm:text-[11px] font-mono text-[#8A5C3C] uppercase tracking-wider">
                <span className="flex items-center space-x-1.5 hover:text-[#4A2E1F] transition-colors">
                  <Coffee className="w-3.5 h-3.5 text-[#C9986E] shrink-0" />
                  <span>Signature Saffron Chai</span>
                </span>
                
                <span className="hidden sm:inline text-[#C9986E]/50">•</span>

                <span className="flex items-center space-x-1.5 hover:text-[#4A2E1F] transition-colors">
                  <Gamepad2 className="w-3.5 h-3.5 text-[#C9986E] shrink-0" />
                  <span>PS5 Lounge</span>
                </span>

                <span className="hidden sm:inline text-[#C9986E]/50">•</span>

                <span className="flex items-center space-x-1.5 hover:text-[#4A2E1F] transition-colors">
                  <Sparkles className="w-3.5 h-3.5 text-[#C9986E] shrink-0" />
                  <span>Chess &amp; Games</span>
                </span>

                <span className="hidden sm:inline text-[#C9986E]/50">•</span>

                <span className="flex items-center space-x-1.5 hover:text-[#4A2E1F] transition-colors">
                  <MapPin className="w-3.5 h-3.5 text-[#C9986E] shrink-0" />
                  <span>Jubilee Hills</span>
                </span>

                <span className="hidden sm:inline text-[#C9986E]/50">•</span>

                <span className="flex items-center space-x-1.5 hover:text-[#4A2E1F] transition-colors">
                  <Clock className="w-3.5 h-3.5 text-[#C9986E] shrink-0" />
                  <span>Open Till 1:30 AM</span>
                </span>
              </div>
            </motion.div>

          </div>

          {/* RIGHT COLUMN: ~45% Desktop Grid Width (5 of 12 Columns) - Supporting Visual Element */}
          <div className="lg:col-span-5 relative flex justify-end items-center mt-3 lg:mt-0">
            
            <motion.div
              initial={{ opacity: 0, x: 40, scale: 0.96 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
              className="relative w-full lg:w-[115%] lg:-mr-[15%] xl:w-[120%] xl:-mr-[20%] translate-y-1 z-20 max-w-[720px]"
            >
              {/* Soft Ambient Shadow beneath the ceramic cup */}
              <div className="absolute -bottom-5 right-8 w-[80%] h-16 bg-[#2B211B]/20 blur-2xl rounded-full transform rotate-3 pointer-events-none" />

              {/* Gentle Warm Specular Lens Glow */}
              <div className="absolute top-6 left-6 w-36 h-36 bg-[#C9986E]/20 blur-2xl rounded-full pointer-events-none" />

              {/* Realistic Animated Rising Steam Wisps */}
              <div className="absolute -top-16 right-[42%] sm:right-[45%] z-30 pointer-events-none flex space-x-3">
                <motion.div
                  animate={{
                    y: [-8, -55],
                    x: [-5, 12],
                    opacity: [0, 0.6, 0],
                    scale: [0.85, 1.5],
                  }}
                  transition={{
                    duration: 4.2,
                    repeat: Infinity,
                    ease: 'easeOut',
                  }}
                  className="w-8 h-28 bg-gradient-to-t from-white/40 via-white/12 to-transparent blur-md rounded-full transform -rotate-12"
                />
                <motion.div
                  animate={{
                    y: [-12, -65],
                    x: [5, -12],
                    opacity: [0, 0.5, 0],
                    scale: [0.9, 1.7],
                  }}
                  transition={{
                    duration: 4.8,
                    repeat: Infinity,
                    ease: 'easeOut',
                    delay: 1.6,
                  }}
                  className="w-11 h-32 bg-gradient-to-t from-white/35 via-white/10 to-transparent blur-lg rounded-full transform rotate-6"
                />
              </div>

              {/* Proportional Coffee Image (Max height ~520-550px for perfect viewport fit) */}
              <motion.div
                animate={{ y: [0, -4, 0] }}
                transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
                className="relative group overflow-hidden rounded-l-[2rem] shadow-2xl"
              >
                <img
                  src="https://images.unsplash.com/photo-1534778101976-62847782c213?q=80&w=2000&auto=format&fit=crop"
                  alt="Artisanal Handcrafted Latte with Intricate Art at Moe'Z Cafe"
                  loading="eager"
                  className="w-full h-[290px] sm:h-[380px] lg:h-[430px] xl:h-[480px] 2xl:h-[520px] max-h-[530px] object-cover object-left rounded-l-[2rem] filter contrast-[1.04] brightness-[0.98] group-hover:scale-[1.015] transition-transform duration-1000 ease-out"
                />

                {/* Soft Lighting Overlay for Depth */}
                <div className="absolute inset-0 bg-gradient-to-tr from-[#2B211B]/40 via-transparent to-white/15 pointer-events-none rounded-l-[2rem]" />

                {/* Editorial Floating Badge / Label */}
                <div className="absolute bottom-4 sm:bottom-6 left-4 sm:left-6 bg-[#2B211B]/90 backdrop-blur-md text-[#F8F4EE] px-3.5 py-2.5 rounded-xl border border-[#C9986E]/40 shadow-2xl max-w-xs space-y-0.5 z-20">
                  <div className="flex items-center space-x-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#C9986E] animate-pulse" />
                    <p className="text-[9px] font-mono uppercase tracking-[0.25em] text-[#C9986E]">
                      Single Origin Brew
                    </p>
                  </div>
                  <p className="font-serif italic text-xs text-[#F8F4EE]">
                    Oat Microfoam &amp; Chikmagalur Dark Roast
                  </p>
                </div>
              </motion.div>

            </motion.div>
          </div>

        </div>
      </div>

      {/* 3. Bottom Editorial Ticker Banner (Compact height) */}
      <div className="w-full mt-3 sm:mt-4 lg:mt-3 bg-[#4A2E1F] relative overflow-hidden py-2.5 sm:py-3 border-t border-[#C9986E]/30 z-10">
        <div className="max-w-[1550px] xl:max-w-[1680px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-14 flex flex-col sm:flex-row items-center justify-between text-[#F8F4EE]/90 font-mono text-[10px] sm:text-[11px] tracking-[0.12em] sm:tracking-[0.25em] uppercase gap-1 sm:gap-1.5 text-center sm:text-left">
          <span>ESTD. 2024 • JUBILEE HILLS, HYDERABAD</span>
          <span className="text-[#C9986E] font-medium text-center">
            SAFFRON IRANI CHAI • VIP PS5 LOUNGE • CHESS &amp; CARROM
          </span>
          <span>OPEN DAILY TILL 1:30 AM</span>
        </div>
      </div>

    </section>
  );
};
