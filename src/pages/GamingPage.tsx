import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { Gamepad2, Tv, Sparkles, Trophy, Users, ShieldAlert, CheckCircle2, Clock, ArrowRight, Coffee, Heart } from 'lucide-react';
import { HERO_ASSETS } from '../data/mockData';

export const GamingPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'ps5' | 'chess' | 'boardgames' | 'carrom'>('ps5');

  const gamesList = [
    { name: "EA FC 25", genre: "Sports / Football", players: "1-4 Players" },
    { name: "Tekken 8", genre: "Fighting / Fighting", players: "1-2 Players" },
    { name: "Mortal Kombat 1", genre: "Fighting / Action", players: "1-2 Players" },
    { name: "NBA 2K25", genre: "Basketball / Sports", players: "1-4 Players" },
    { name: "Gran Turismo 7", genre: "Sim Racing", players: "1-2 Players" },
    { name: "It Takes Two", genre: "Co-op Adventure", players: "2 Players" },
    { name: "Marvel's Spider-Man 2", genre: "Action Adventure", players: "Single Player" },
    { name: "God of War Ragnarök", genre: "Action RPG", players: "Single Player" }
  ];

  const pricingPackages = [
    {
      title: "Casual Duo Gaming",
      price: "₹350 / hr",
      features: [
        "1 PS5 Console Station",
        "2 DualSense Wireless Controllers",
        "55\" 4K OLED HDR Display",
        "Complimentary Saffron Chai for 2"
      ],
      recommendedFor: "Couples & Friends"
    },
    {
      title: "VIP Squad Lounge",
      price: "₹650 / hr",
      features: [
        "Private Soundproof Gaming Booth",
        "4 DualSense Controllers",
        "Pulse 3D Wireless Audio Headsets",
        "Full Side-Table Food & Chai Service",
        "Priority Game Choice"
      ],
      recommendedFor: "Groups of 4-6",
      popular: true
    },
    {
      title: "Tabletop & Chess Unlimited",
      price: "FREE with Order",
      features: [
        "Unlimited access to Rosewood Chess Sets",
        "Access to 50+ Tabletop Board Games",
        "Pro Tournament Carrom Boards",
        "Dedicated Game Rule Explainer Staff"
      ],
      recommendedFor: "All Café Guests"
    }
  ];

  const rules = [
    "Treat Controllers & Gear with Care: Use clean hands; food and drink trays are placed on side tables.",
    "Respect Time Slots: Please wrap up your session promptly when your time ends if another group is waiting.",
    "Friendly Sportsmanship: Keep banter lighthearted and enjoyable for neighboring guests.",
    "No Spills on Consoles: Drinks must remain in designated weighted cupholders.",
    "Volume Etiquette: Soundproof booths provide full immersion; headphones available upon request."
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.45 }}
      className="pt-28 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-20"
    >
      {/* HERO BANNER */}
      <section className="relative rounded-3xl overflow-hidden bg-[#2B211B] text-[#F8F4EE] py-20 px-6 sm:px-12 lg:px-16 shadow-2xl border border-[#C9986E]/20">
        <div className="absolute inset-0 z-0 opacity-30">
          <img src={HERO_ASSETS.ps5Lounge} alt="PS5 Lounge Atmosphere" className="w-full h-full object-cover filter brightness-75 scale-105" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#2B211B] via-[#2B211B]/80 to-transparent" />
        </div>

        <div className="relative z-10 max-w-2xl space-y-6">
          <div className="inline-flex items-center space-x-2 bg-[#8A5C3C]/80 backdrop-blur-md px-4 py-1.5 rounded-full border border-[#C9986E]/40">
            <Gamepad2 className="w-3.5 h-3.5 text-[#F8F4EE]" />
            <span className="text-[11px] font-mono uppercase tracking-widest font-semibold text-[#F8F4EE]">
              Warm &amp; Luxurious Gaming
            </span>
          </div>

          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-normal leading-tight">
            The PS5 &amp; Tabletop <br />
            <span className="italic text-[#C9986E]">Gaming Sanctuary</span>
          </h1>

          <p className="text-sm sm:text-base text-[#F8F4EE]/80 font-light leading-relaxed">
            Step into our soundproof private lounge booths engineered for epic battle sessions. Zero tacky RGB lights—just plush leather seating, 4K OLED displays, rosewood chess, and steaming saffron chai delivered directly to your booth.
          </p>

          <div className="pt-2 flex flex-wrap gap-4">
            <Link
              to="/reserve"
              className="bg-[#8A5C3C] hover:bg-[#C9986E] text-[#F8F4EE] px-8 py-3.5 rounded-full text-xs font-mono uppercase tracking-widest font-semibold transition-all shadow-lg flex items-center space-x-2"
            >
              <span>Book Gaming Station</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* GAMING CATEGORIES SWITCHER */}
      <section className="space-y-8">
        <div className="flex items-center justify-start md:justify-center space-x-2 overflow-x-auto pb-2 border-b border-[#C9986E]/20 scrollbar-none">
          <button
            onClick={() => setActiveTab('ps5')}
            className={`px-6 py-3 rounded-full text-xs font-mono uppercase tracking-widest transition-all cursor-pointer ${
              activeTab === 'ps5' ? 'bg-[#4A2E1F] text-[#F8F4EE] font-semibold shadow-md' : 'bg-[#F1E8DD] text-[#4A2E1F] hover:bg-[#8A5C3C]/10'
            }`}
          >
            PS5 VIP Lounge
          </button>
          <button
            onClick={() => setActiveTab('chess')}
            className={`px-6 py-3 rounded-full text-xs font-mono uppercase tracking-widest transition-all cursor-pointer ${
              activeTab === 'chess' ? 'bg-[#4A2E1F] text-[#F8F4EE] font-semibold shadow-md' : 'bg-[#F1E8DD] text-[#4A2E1F] hover:bg-[#8A5C3C]/10'
            }`}
          >
            Grandmaster Chess
          </button>
          <button
            onClick={() => setActiveTab('carrom')}
            className={`px-6 py-3 rounded-full text-xs font-mono uppercase tracking-widest transition-all cursor-pointer ${
              activeTab === 'carrom' ? 'bg-[#4A2E1F] text-[#F8F4EE] font-semibold shadow-md' : 'bg-[#F1E8DD] text-[#4A2E1F] hover:bg-[#8A5C3C]/10'
            }`}
          >
            Tournament Carrom
          </button>
          <button
            onClick={() => setActiveTab('boardgames')}
            className={`px-6 py-3 rounded-full text-xs font-mono uppercase tracking-widest transition-all cursor-pointer ${
              activeTab === 'boardgames' ? 'bg-[#4A2E1F] text-[#F8F4EE] font-semibold shadow-md' : 'bg-[#F1E8DD] text-[#4A2E1F] hover:bg-[#8A5C3C]/10'
            }`}
          >
            50+ Board Games
          </button>
        </div>

        {/* TAB DETAILS */}
        {activeTab === 'ps5' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center bg-[#F1E8DD] p-8 sm:p-12 rounded-3xl border border-[#C9986E]/20">
            <div className="lg:col-span-6 space-y-4">
              <span className="text-xs uppercase font-mono tracking-[0.3em] text-[#8A5C3C]">Next-Gen Console Experience</span>
              <h2 className="font-serif text-3xl font-semibold text-[#4A2E1F]">Sony PlayStation 5 VIP Booths</h2>
              <p className="text-xs sm:text-sm text-[#4A3428]/80 font-light leading-relaxed">
                Enjoy zero-lag 120Hz 4K HDR displays with DualSense haptic feedback controllers and Pulse 3D Wireless Headsets. Perfect for high-intensity EA FC 25 or Tekken 8 duels with friends.
              </p>
              <div className="grid grid-cols-2 gap-3 pt-2 text-xs font-mono text-[#4A2E1F]">
                <div className="flex items-center space-x-2">
                  <Tv className="w-4 h-4 text-[#8A5C3C]" />
                  <span>55" 4K OLED Screens</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Gamepad2 className="w-4 h-4 text-[#8A5C3C]" />
                  <span>DualSense Controllers</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Users className="w-4 h-4 text-[#8A5C3C]" />
                  <span>2 - 6 Player Booths</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Coffee className="w-4 h-4 text-[#8A5C3C]" />
                  <span>Side-Table Chai Service</span>
                </div>
              </div>
            </div>
            <div className="lg:col-span-6 rounded-2xl overflow-hidden h-72 border border-[#C9986E]/20">
              <img src={HERO_ASSETS.ps5Lounge} alt="PS5 Booth" className="w-full h-full object-cover" />
            </div>
          </div>
        )}

        {activeTab === 'chess' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center bg-[#F1E8DD] p-8 sm:p-12 rounded-3xl border border-[#C9986E]/20">
            <div className="lg:col-span-6 space-y-4">
              <span className="text-xs uppercase font-mono tracking-[0.3em] text-[#8A5C3C]">Tactile Strategy</span>
              <h2 className="font-serif text-3xl font-semibold text-[#4A2E1F]">Grandmaster Rosewood Chess Nooks</h2>
              <p className="text-xs sm:text-sm text-[#4A3428]/80 font-light leading-relaxed">
                Hand-carved mahogany and rosewood chess pieces weighted for that satisfying feel on the board. Optional digital timers available for rapid blitz matches.
              </p>
              <ul className="space-y-2 text-xs font-mono text-[#4A2E1F]">
                <li className="flex items-center space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-[#8A5C3C]" />
                  <span>Complimentary for all café guests enjoying beverages or meals.</span>
                </li>
                <li className="flex items-center space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-[#8A5C3C]" />
                  <span>Weekly casual Friday evening chess ladders and friendly tournaments.</span>
                </li>
              </ul>
            </div>
            <div className="lg:col-span-6 rounded-2xl overflow-hidden h-72 border border-[#C9986E]/20">
              <img src={HERO_ASSETS.chessBoardgames} alt="Chess Setup" className="w-full h-full object-cover" />
            </div>
          </div>
        )}

        {activeTab === 'carrom' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center bg-[#F1E8DD] p-8 sm:p-12 rounded-3xl border border-[#C9986E]/20">
            <div className="lg:col-span-6 space-y-4">
              <span className="text-xs uppercase font-mono tracking-[0.3em] text-[#8A5C3C]">Traditional Heritage</span>
              <h2 className="font-serif text-3xl font-semibold text-[#4A2E1F]">Tournament Grade Carrom Boards</h2>
              <p className="text-xs sm:text-sm text-[#4A3428]/80 font-light leading-relaxed">
                Super smooth, polished tournament Carrom boards with weighted strikers and wooden coins. The ultimate nostalgia game over warm cardamom tea.
              </p>
            </div>
            <div className="lg:col-span-6 rounded-2xl overflow-hidden h-72 border border-[#C9986E]/20">
              <img src="https://images.unsplash.com/photo-1610890716171-6b1bb98ffd09?q=80&w=1000&auto=format&fit=crop" alt="Carrom Board" className="w-full h-full object-cover" />
            </div>
          </div>
        )}

        {activeTab === 'boardgames' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center bg-[#F1E8DD] p-8 sm:p-12 rounded-3xl border border-[#C9986E]/20">
            <div className="lg:col-span-6 space-y-4">
              <span className="text-xs uppercase font-mono tracking-[0.3em] text-[#8A5C3C]">Tabletop Vault</span>
              <h2 className="font-serif text-3xl font-semibold text-[#4A2E1F]">50+ Curated Tabletop Games</h2>
              <p className="text-xs sm:text-sm text-[#4A3428]/80 font-light leading-relaxed">
                Including Catan, Ticket to Ride, Scrabble, Codenames, Monopoly, Splendor, Sequence, and Exploding Kittens. Our staff is always happy to teach you the rules!
              </p>
            </div>
            <div className="lg:col-span-6 rounded-2xl overflow-hidden h-72 border border-[#C9986E]/20">
              <img src="https://images.unsplash.com/photo-1511512578047-dfb367046420?q=80&w=1000&auto=format&fit=crop" alt="Board Game Night" className="w-full h-full object-cover" />
            </div>
          </div>
        )}
      </section>

      {/* POPULAR PS5 GAMES LIBRARY */}
      <section className="space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="text-xs uppercase font-mono tracking-[0.3em] text-[#8A5C3C]">Digital Vault</span>
          <h2 className="font-serif text-3xl sm:text-4xl text-[#4A2E1F] font-semibold">PS5 Games Library Highlights</h2>
          <p className="text-sm text-[#4A3428]/80 font-light">Updated monthly with the latest AAA releases.</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {gamesList.map((game, idx) => (
            <div key={idx} className="bg-[#F8F4EE] p-5 rounded-2xl border border-[#C9986E]/20 space-y-1 shadow-xs hover:border-[#8A5C3C] transition-colors">
              <span className="text-[10px] font-mono uppercase tracking-wider text-[#8A5C3C]">{game.players}</span>
              <h4 className="font-serif text-base font-semibold text-[#4A2E1F]">{game.name}</h4>
              <p className="text-[11px] text-[#4A3428]/70 font-mono">{game.genre}</p>
            </div>
          ))}
        </div>
      </section>

      {/* PRICING & BOOTH PACKAGES */}
      <section className="space-y-12">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="text-xs uppercase font-mono tracking-[0.3em] text-[#8A5C3C]">Transparent Pricing</span>
          <h2 className="font-serif text-3xl sm:text-4xl text-[#4A2E1F] font-semibold">Booth &amp; Station Rates</h2>
          <p className="text-sm text-[#4A3428]/80 font-light">Book in advance to ensure instant booth access.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {pricingPackages.map((pkg, idx) => (
            <div
              key={idx}
              className={`rounded-3xl p-8 border transition-all duration-300 flex flex-col justify-between relative ${
                pkg.popular
                  ? 'bg-[#2B211B] text-[#F8F4EE] border-[#C9986E] shadow-xl scale-105'
                  : 'bg-[#F8F4EE] text-[#4A2E1F] border-[#C9986E]/20 shadow-sm'
              }`}
            >
              {pkg.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#8A5C3C] text-[#F8F4EE] text-[10px] font-mono uppercase tracking-widest px-4 py-1 rounded-full font-semibold">
                  Most Popular
                </div>
              )}

              <div className="space-y-6">
                <div>
                  <span className={`text-[10px] font-mono uppercase tracking-widest ${pkg.popular ? 'text-[#C9986E]' : 'text-[#8A5C3C]'}`}>
                    {pkg.recommendedFor}
                  </span>
                  <h3 className="font-serif text-2xl font-semibold mt-1">{pkg.title}</h3>
                  <div className={`font-serif text-3xl font-bold mt-3 ${pkg.popular ? 'text-[#C9986E]' : 'text-[#8A5C3C]'}`}>
                    {pkg.price}
                  </div>
                </div>

                <ul className="space-y-3 text-xs font-mono">
                  {pkg.features.map((feat, fIdx) => (
                    <li key={fIdx} className="flex items-center space-x-2.5">
                      <CheckCircle2 className={`w-4 h-4 shrink-0 ${pkg.popular ? 'text-[#C9986E]' : 'text-[#8A5C3C]'}`} />
                      <span className={pkg.popular ? 'text-[#F8F4EE]/90' : 'text-[#4A3428]/80'}>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-8">
                <Link
                  to="/reserve"
                  className={`w-full block text-center py-3.5 rounded-full text-xs font-mono uppercase tracking-widest font-semibold transition-all ${
                    pkg.popular
                      ? 'bg-[#8A5C3C] hover:bg-[#C9986E] text-[#F8F4EE]'
                      : 'bg-[#4A2E1F] hover:bg-[#8A5C3C] text-[#F8F4EE]'
                  }`}
                >
                  Reserve Booth
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* HOUSE RULES */}
      <section className="bg-[#F1E8DD] rounded-3xl p-8 sm:p-12 border border-[#C9986E]/20 space-y-6">
        <div className="flex items-center space-x-3">
          <ShieldAlert className="w-6 h-6 text-[#8A5C3C]" />
          <h3 className="font-serif text-2xl font-semibold text-[#4A2E1F]">Gaming Sanctuary Etiquette</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {rules.map((rule, idx) => (
            <div key={idx} className="bg-[#F8F4EE] p-4 rounded-2xl border border-[#C9986E]/20 text-xs font-mono text-[#4A2E1F] flex items-start space-x-3">
              <span className="text-[#8A5C3C] font-bold">0{idx + 1}.</span>
              <p>{rule}</p>
            </div>
          ))}
        </div>
      </section>

    </motion.div>
  );
};
