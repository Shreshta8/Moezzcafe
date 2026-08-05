import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Gamepad2, ShieldCheck, Users, Trophy } from 'lucide-react';
import { HERO_ASSETS } from '../data/mockData';
import { ReservationType } from '../types';
import { MoezLogo } from './MoezLogo';

interface GamingExperienceProps {
  onOpenReservation: (type?: ReservationType) => void;
}

export const GamingExperience: React.FC<GamingExperienceProps> = ({ onOpenReservation }) => {
  const [activeTab, setActiveTab] = useState<'ps5' | 'chess' | 'boardgames'>('ps5');

  const stationData = {
    ps5: {
      title: "Sony PS5 VIP Leather Booths",
      subtitle: "4K OLED Displays & Plush Soundproof Seating",
      description: "Step into soundproof leather booths fitted with PlayStation 5 consoles, 55\" 120Hz 4K OLED screens, and wireless headsets. Enjoy FC25, Tekken 8, and Spider-Man 2 with hot saffron chai delivered directly to your table.",
      image: HERO_ASSETS.ps5Lounge,
      specs: [
        "Consoles: Sony PlayStation 5 Slims",
        "Displays: 55\" 120Hz 4K OLED Displays",
        "Titles: 100+ Digital Library (FC25, Tekken 8, MK1, It Takes Two)",
        "Atmosphere: Soft Ambient Lighting & Plush Leather Seating"
      ],
      badge: "Console VIP Lounge"
    },
    chess: {
      title: "Grandmaster Chess Corner",
      subtitle: "Hand-Carved Wooden Chess & Soft Jazz",
      description: "For tactical mind sports lovers, our quiet corner tables feature tournament-grade hand-carved mahogany chess sets under warm brass reading lamps. Sip slow-simmered chai while contemplating your next move.",
      image: HERO_ASSETS.chessBoardgames,
      specs: [
        "Boards: Hand-carved mahogany & rosewood sets",
        "Lighting: Dedicated warm brass reading lamps",
        "Acoustics: Quiet library corner with ambient vinyl playlists",
        "Events: Weekly casual blitz & rapid gatherings"
      ],
      badge: "Tactile Mind Sport"
    },
    boardgames: {
      title: "Curated Board Game Vault & Carrom",
      subtitle: "Over 100+ Classic & Modern Tabletop Titles",
      description: "Whether you want to trade resources in Catan, lay tracks in Ticket to Ride, or show off pocket precision on our rosewood Carrom boards, our dedicated game hosts ensure you learn and play effortlessly.",
      image: "https://images.unsplash.com/photo-1610890716171-6b1bb98ffd09?q=80&w=1000&auto=format&fit=crop",
      specs: [
        "Collection: Catan, Splendor, Ticket to Ride, Sequence, Codenames",
        "Carrom: Traditional smooth rosewood boards with polished strikers",
        "Host Support: Game hosts to explain rules in 2 minutes",
        "Tables: Extra-wide spill-resistant solid wooden dining tables"
      ],
      badge: "100+ Games Collection"
    }
  };

  const currentStation = stationData[activeTab];

  return (
    <section id="gaming" className="relative py-20 sm:py-28 bg-[#F8F4EE] border-t border-[#C9986E]/20">
      
      {/* Background Subtle Watermark Logo */}
      <div className="absolute left-[-120px] top-1/2 -translate-y-1/2 opacity-[0.04] pointer-events-none">
        <MoezLogo size={550} variant="dark" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="max-w-3xl mb-14 space-y-3">
          <div className="flex items-center space-x-3">
            <MoezLogo size={28} variant="dark" />
            <span className="text-xs uppercase tracking-[0.35em] text-[#C9986E] font-semibold font-mono">
              Tactile &amp; Digital Leisure
            </span>
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl font-normal text-[#4A2E1F] tracking-tight leading-snug">
            Gaming Redefined as a <br />
            <span className="italic text-[#8A5C3C] font-light">Cozy Social Sanctuary.</span>
          </h2>
          <p className="text-base sm:text-lg text-[#2B211B] font-light leading-relaxed">
            No harsh RGB or loud arcade environments. At Moe'Z, gaming is an elegant, comfortable ritual paired with plush leather seating and gourmet warm tea.
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="flex items-center space-x-3 mb-12 overflow-x-auto pb-3 scrollbar-none border-b border-[#C9986E]/25">
          <button
            onClick={() => setActiveTab('ps5')}
            className={`py-3 px-6 rounded-full text-xs font-mono font-semibold tracking-widest uppercase transition-all duration-300 flex items-center space-x-2 whitespace-nowrap cursor-pointer ${
              activeTab === 'ps5'
                ? 'bg-[#8A5C3C] text-[#F8F4EE] shadow-md'
                : 'bg-[#F1E8DD] text-[#4A2E1F] hover:bg-[#8A5C3C]/10 hover:text-[#8A5C3C] border border-[#C9986E]/30'
            }`}
          >
            <Gamepad2 className="w-4 h-4 text-[#C9986E]" />
            <span>PS5 VIP Lounge</span>
          </button>

          <button
            onClick={() => setActiveTab('chess')}
            className={`py-3 px-6 rounded-full text-xs font-mono font-semibold tracking-widest uppercase transition-all duration-300 flex items-center space-x-2 whitespace-nowrap cursor-pointer ${
              activeTab === 'chess'
                ? 'bg-[#8A5C3C] text-[#F8F4EE] shadow-md'
                : 'bg-[#F1E8DD] text-[#4A2E1F] hover:bg-[#8A5C3C]/10 hover:text-[#8A5C3C] border border-[#C9986E]/30'
            }`}
          >
            <Trophy className="w-4 h-4 text-[#C9986E]" />
            <span>Grandmaster Chess</span>
          </button>

          <button
            onClick={() => setActiveTab('boardgames')}
            className={`py-3 px-6 rounded-full text-xs font-mono font-semibold tracking-widest uppercase transition-all duration-300 flex items-center space-x-2 whitespace-nowrap cursor-pointer ${
              activeTab === 'boardgames'
                ? 'bg-[#8A5C3C] text-[#F8F4EE] shadow-md'
                : 'bg-[#F1E8DD] text-[#4A2E1F] hover:bg-[#8A5C3C]/10 hover:text-[#8A5C3C] border border-[#C9986E]/30'
            }`}
          >
            <Users className="w-4 h-4 text-[#C9986E]" />
            <span>Board Games &amp; Carrom</span>
          </button>
        </div>

        {/* Active Station Display Card */}
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="bg-[#F1E8DD] border border-[#C9986E]/30 rounded-2xl overflow-hidden shadow-xl grid grid-cols-1 lg:grid-cols-12"
        >
          {/* Image side */}
          <div className="lg:col-span-7 relative h-80 sm:h-96 lg:h-auto overflow-hidden bg-[#4A2E1F]">
            <img
              src={currentStation.image}
              alt={currentStation.title}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover filter brightness-[1.01]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#F1E8DD] via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-[#F1E8DD]" />
            <span className="absolute top-6 left-6 bg-[#F8F4EE]/95 border border-[#C9986E]/40 text-[#4A2E1F] text-xs font-semibold uppercase tracking-widest px-4 py-1.5 rounded-full backdrop-blur-md shadow-xs font-mono">
              {currentStation.badge}
            </span>
          </div>

          {/* Details side */}
          <div className="lg:col-span-5 p-8 sm:p-10 flex flex-col justify-between space-y-6">
            <div>
              <span className="text-xs uppercase tracking-widest text-[#8A5C3C] font-semibold block mb-2 font-mono">
                Station Spotlight
              </span>
              <h3 className="font-serif text-3xl text-[#4A2E1F] font-normal leading-tight">
                {currentStation.title}
              </h3>
              <p className="text-xs text-[#8A5C3C] font-semibold mt-1 font-mono">
                {currentStation.subtitle}
              </p>

              <p className="text-sm text-[#2B211B] font-light leading-relaxed mt-4">
                {currentStation.description}
              </p>

              {/* Station Specs List */}
              <div className="mt-6 space-y-3 pt-4 border-t border-[#C9986E]/25">
                {currentStation.specs.map((spec, idx) => (
                  <div key={idx} className="flex items-start space-x-2.5 text-xs text-[#2B211B]">
                    <ShieldCheck className="w-4 h-4 text-[#8A5C3C] flex-shrink-0 mt-0.5" />
                    <span>{spec}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-2">
              <button
                onClick={() => onOpenReservation('gaming')}
                className="w-full bg-[#8A5C3C] hover:bg-[#4A2E1F] text-[#F8F4EE] text-xs font-mono font-semibold uppercase tracking-widest py-4 px-6 rounded-full transition-all shadow-md flex items-center justify-center space-x-2 cursor-pointer"
              >
                <Gamepad2 className="w-4 h-4 text-[#C9986E]" />
                <span>Reserve {currentStation.title}</span>
              </button>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
};

