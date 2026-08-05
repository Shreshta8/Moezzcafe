import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { Coffee, Gamepad2, Wifi, Users, Award, BookOpen, Clock, Sparkles, ArrowRight, HeartHandshake } from 'lucide-react';
import { HERO_ASSETS } from '../data/mockData';

export const ExperiencePage: React.FC = () => {
  const pillars = [
    {
      title: "Handcrafted Saffron Chai",
      desc: "Authentic slow-brewed whole milk tea infused with Kashmiri saffron and organic cardamom served in clay kulhad pots.",
      icon: Coffee
    },
    {
      title: "PS5 VIP Gaming Lounge",
      desc: "4K OLED displays, Pulse 3D wireless audio, and comfortable leather recliners for high-stakes multiplayer action.",
      icon: Gamepad2
    },
    {
      title: "Remote Work Sanctuary",
      desc: "300 Mbps fiber Wi-Fi, power outlets at every booth, ergonomic seating, and peaceful ambient jazz.",
      icon: Wifi
    },
    {
      title: "Tactile Board Games & Chess",
      desc: "Rosewood chessboards and 50+ curated strategy and party tabletop games with dedicated rule explainers.",
      icon: BookOpen
    },
    {
      title: "Late-Night Sanctuary",
      desc: "Open daily until 1:30 AM on weekends for late-night conversations, night owls, and post-dinner brews.",
      icon: Clock
    },
    {
      title: "Gourmet Comfort Cuisine",
      desc: "Hickory-pulled chicken sliders, truffle mushroom sourdough, loaded queso nachos, and cast-iron desserts.",
      icon: Sparkles
    }
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.45 }}
      className="pt-28 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-24"
    >
      {/* HERO BANNER */}
      <section className="relative rounded-3xl overflow-hidden bg-[#2B211B] text-[#F8F4EE] py-20 px-6 sm:px-12 lg:px-16 shadow-2xl border border-[#C9986E]/20">
        <div className="absolute inset-0 z-0 opacity-35">
          <img
            src={HERO_ASSETS.heroBg}
            alt="Moe'Z Experience Atmosphere"
            className="w-full h-full object-cover filter brightness-75 scale-105 transform transition-transform duration-1000"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#2B211B] via-[#2B211B]/80 to-transparent" />
        </div>

        <div className="relative z-10 max-w-2xl space-y-6">
          <div className="inline-flex items-center space-x-2 bg-[#8A5C3C]/80 backdrop-blur-md px-4 py-1.5 rounded-full border border-[#C9986E]/40">
            <Sparkles className="w-3.5 h-3.5 text-[#F8F4EE]" />
            <span className="text-[11px] font-mono uppercase tracking-widest font-semibold text-[#F8F4EE]">
              The Moe'Z Lifestyle
            </span>
          </div>

          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-normal leading-tight tracking-tight">
            More than a Café. <br />
            <span className="italic text-[#C9986E] font-serif">A Sanctuary for Mind, Brew &amp; Play.</span>
          </h1>

          <p className="text-sm sm:text-base text-[#F8F4EE]/80 font-light leading-relaxed">
            Moe'Z Café was founded on a simple philosophy: fast-paced city life needs unhurried spaces. Whether you're savoring saffron chai, sinking into a PS5 tournament, or coding your next startup, every corner is crafted for connection.
          </p>

          <div className="pt-4 flex flex-wrap gap-4">
            <Link
              to="/reserve"
              className="bg-[#8A5C3C] hover:bg-[#C9986E] text-[#F8F4EE] px-7 py-3.5 rounded-full text-xs font-mono uppercase tracking-widest font-semibold transition-all duration-300 shadow-lg flex items-center space-x-2"
            >
              <span>Reserve Your Visit</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/menu"
              className="border border-[#F8F4EE]/30 hover:border-[#F8F4EE] text-[#F8F4EE] px-7 py-3.5 rounded-full text-xs font-mono uppercase tracking-widest font-semibold transition-all duration-300 bg-black/20 backdrop-blur-xs"
            >
              View Menu
            </Link>
          </div>
        </div>
      </section>

      {/* SECTION 1: PREMIUM CHAI EXPERIENCE */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-6 space-y-6">
          <span className="text-xs uppercase font-mono tracking-[0.3em] text-[#8A5C3C]">01 / Slow Brewed Heritage</span>
          <h2 className="font-serif text-3xl sm:text-4xl text-[#4A2E1F] font-semibold leading-tight">
            The Royal Saffron Chai Experience
          </h2>
          <p className="text-sm sm:text-base text-[#4A3428]/80 leading-relaxed font-light">
            We don't cut corners with tea bags or instant powders. Our signature Dum Chai is slow-simmered in brass samovars with single-estate Assam tea leaves, hand-crushed cardamom pods, and organic Kashmiri saffron.
          </p>
          <ul className="space-y-3 pt-2 text-xs font-mono text-[#4A2E1F]">
            <li className="flex items-center space-x-3">
              <span className="w-2 h-2 rounded-full bg-[#8A5C3C]" />
              <span>Served in traditional terracotta clay Kulhad cups that impart earthy minerality.</span>
            </li>
            <li className="flex items-center space-x-3">
              <span className="w-2 h-2 rounded-full bg-[#8A5C3C]" />
              <span>Caramelized milk crust cooked over low embers for deep butterscotch notes.</span>
            </li>
            <li className="flex items-center space-x-3">
              <span className="w-2 h-2 rounded-full bg-[#8A5C3C]" />
              <span>Paired with oven-fresh melt-in-mouth Hyderabad Osmania biscuits.</span>
            </li>
          </ul>
        </div>
        <div className="lg:col-span-6 rounded-3xl overflow-hidden shadow-xl border border-[#C9986E]/20 h-[380px] sm:h-[450px]">
          <img
            src={HERO_ASSETS.signatureChai}
            alt="Royal Saffron Chai"
            className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
          />
        </div>
      </section>

      {/* SECTION 2: COMFORT FOOD */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center lg:flex-row-reverse">
        <div className="lg:col-span-6 rounded-3xl overflow-hidden shadow-xl border border-[#C9986E]/20 h-[380px] sm:h-[450px] order-2 lg:order-1">
          <img
            src="https://images.unsplash.com/photo-1525351484163-7529414344d8?q=80&w=1000&auto=format&fit=crop"
            alt="Comfort Gourmet Food"
            className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
          />
        </div>
        <div className="lg:col-span-6 space-y-6 order-1 lg:order-2">
          <span className="text-xs uppercase font-mono tracking-[0.3em] text-[#8A5C3C]">02 / Culinary Craft</span>
          <h2 className="font-serif text-3xl sm:text-4xl text-[#4A2E1F] font-semibold leading-tight">
            Comfort Food, Elevating Every Bite
          </h2>
          <p className="text-sm sm:text-base text-[#4A3428]/80 leading-relaxed font-light">
            Designed specifically for clean, mess-free snacking while gaming, chatting, or working. From golden brioche chicken sliders and truffle mushroom sourdough to loaded 3-cheese queso nachos and warm cast-iron skillet cookies.
          </p>
          <div className="pt-2">
            <Link
              to="/menu"
              className="inline-flex items-center space-x-2 text-xs font-mono uppercase tracking-widest text-[#8A5C3C] font-semibold hover:text-[#4A2E1F] transition-colors"
            >
              <span>Explore Food &amp; Desserts</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* SECTION 3: WORK FRIENDLY & STUDY SPACE */}
      <section className="bg-[#F1E8DD]/70 rounded-3xl p-8 sm:p-12 border border-[#C9986E]/20 space-y-8">
        <div className="max-w-2xl space-y-3">
          <span className="text-xs uppercase font-mono tracking-[0.3em] text-[#8A5C3C]">03 / Productivity Nook</span>
          <h2 className="font-serif text-3xl sm:text-4xl text-[#4A2E1F] font-semibold">
            Work Friendly &amp; Deep Focus Haven
          </h2>
          <p className="text-sm text-[#4A3428]/80 font-light">
            Need to crush code, write proposals, or design user flows? We provide everything necessary for deep uninterrupted focus.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-[#F8F4EE] p-6 rounded-2xl border border-[#C9986E]/20 space-y-3">
            <div className="w-10 h-10 bg-[#8A5C3C]/10 rounded-full flex items-center justify-center text-[#8A5C3C]">
              <Wifi className="w-5 h-5" />
            </div>
            <h3 className="font-serif text-lg text-[#4A2E1F] font-semibold">300 Mbps Fiber</h3>
            <p className="text-xs text-[#4A3428]/80 font-light leading-relaxed">
              Ultra-reliable fiber internet optimized for video calls, large downloads, and real-time cloud collaboration.
            </p>
          </div>

          <div className="bg-[#F8F4EE] p-6 rounded-2xl border border-[#C9986E]/20 space-y-3">
            <div className="w-10 h-10 bg-[#8A5C3C]/10 rounded-full flex items-center justify-center text-[#8A5C3C]">
              <Users className="w-5 h-5" />
            </div>
            <h3 className="font-serif text-lg text-[#4A2E1F] font-semibold">Ergonomic Seating</h3>
            <p className="text-xs text-[#4A3428]/80 font-light leading-relaxed">
              Leather upholstered armchairs, spacious solid oak tables, and universal international power sockets at every station.
            </p>
          </div>

          <div className="bg-[#F8F4EE] p-6 rounded-2xl border border-[#C9986E]/20 space-y-3">
            <div className="w-10 h-10 bg-[#8A5C3C]/10 rounded-full flex items-center justify-center text-[#8A5C3C]">
              <Coffee className="w-5 h-5" />
            </div>
            <h3 className="font-serif text-lg text-[#4A2E1F] font-semibold">Workday Brew Refills</h3>
            <p className="text-xs text-[#4A3428]/80 font-light leading-relaxed">
              Special weekday remote work passes including discounted pour-over refills and endless hot dum chai.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 4: FRIENDS, HANGOUTS & COMMUNITY */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-6 space-y-6">
          <span className="text-xs uppercase font-mono tracking-[0.3em] text-[#8A5C3C]">04 / Gathering Spot</span>
          <h2 className="font-serif text-3xl sm:text-4xl text-[#4A2E1F] font-semibold leading-tight">
            Friends, Late-Nights &amp; Community
          </h2>
          <p className="text-sm sm:text-base text-[#4A3428]/80 leading-relaxed font-light">
            When dinner ends, Moe'Z comes alive. Stay up late with your crew, host creator meetups, or participate in casual weekend board game tournaments. Open until 1:30 AM every Friday through Sunday.
          </p>
          <div className="flex items-center space-x-6 pt-2">
            <div>
              <span className="font-serif text-3xl font-bold text-[#8A5C3C] block">1:30 AM</span>
              <span className="text-[10px] font-mono uppercase tracking-widest text-[#4A3428]/70">Weekend Hours</span>
            </div>
            <div className="w-[1px] h-10 bg-[#C9986E]/30" />
            <div>
              <span className="font-serif text-3xl font-bold text-[#8A5C3C] block">100+</span>
              <span className="text-[10px] font-mono uppercase tracking-widest text-[#4A3428]/70">Games Available</span>
            </div>
          </div>
        </div>
        <div className="lg:col-span-6 rounded-3xl overflow-hidden shadow-xl border border-[#C9986E]/20 h-[380px] sm:h-[450px]">
          <img
            src={HERO_ASSETS.aboutInterior}
            alt="Moe'Z Community Atmosphere"
            className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
          />
        </div>
      </section>

      {/* SECTION 5: GAMING, CHESS & BOARD GAMES */}
      <section className="space-y-12">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="text-xs uppercase font-mono tracking-[0.3em] text-[#8A5C3C]">05 / Playful Elegance</span>
          <h2 className="font-serif text-3xl sm:text-4xl text-[#4A2E1F] font-semibold">
            PS5 Lounge, Chess &amp; Tabletop Games
          </h2>
          <p className="text-sm text-[#4A3428]/80 font-light">
            Tactile, engaging entertainment designed for friendly competition without aggressive RGB neon lighting.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-[#F8F4EE] rounded-3xl overflow-hidden border border-[#C9986E]/20 shadow-sm flex flex-col justify-between">
            <div className="h-48 overflow-hidden">
              <img src={HERO_ASSETS.ps5Lounge} alt="PS5 Experience" className="w-full h-full object-cover" />
            </div>
            <div className="p-6 space-y-3 flex-1 flex flex-col justify-between">
              <div>
                <span className="text-[10px] uppercase font-mono tracking-widest text-[#8A5C3C]">Console Elite</span>
                <h3 className="font-serif text-xl font-semibold text-[#4A2E1F]">PS5 VIP Lounge</h3>
                <p className="text-xs text-[#4A3428]/80 font-light mt-2 leading-relaxed">
                  55" 4K OLED screens, DualSense controllers, and soundproof private lounge booths.
                </p>
              </div>
              <Link to="/gaming" className="text-xs font-mono uppercase tracking-widest text-[#8A5C3C] font-semibold pt-2 block">
                Explore PS5 Games &rarr;
              </Link>
            </div>
          </div>

          <div className="bg-[#F8F4EE] rounded-3xl overflow-hidden border border-[#C9986E]/20 shadow-sm flex flex-col justify-between">
            <div className="h-48 overflow-hidden">
              <img src={HERO_ASSETS.chessBoardgames} alt="Chess & Board Games" className="w-full h-full object-cover" />
            </div>
            <div className="p-6 space-y-3 flex-1 flex flex-col justify-between">
              <div>
                <span className="text-[10px] uppercase font-mono tracking-widest text-[#8A5C3C]">Mindful Battle</span>
                <h3 className="font-serif text-xl font-semibold text-[#4A2E1F]">Grandmaster Chess</h3>
                <p className="text-xs text-[#4A3428]/80 font-light mt-2 leading-relaxed">
                  Solid rosewood chess sets with weighted pieces and optional blitz chess timers for purists.
                </p>
              </div>
              <Link to="/gaming" className="text-xs font-mono uppercase tracking-widest text-[#8A5C3C] font-semibold pt-2 block">
                Chess &amp; Tabletop Info &rarr;
              </Link>
            </div>
          </div>

          <div className="bg-[#F8F4EE] rounded-3xl overflow-hidden border border-[#C9986E]/20 shadow-sm flex flex-col justify-between">
            <div className="h-48 overflow-hidden">
              <img src="https://images.unsplash.com/photo-1610890716171-6b1bb98ffd09?q=80&w=1000&auto=format&fit=crop" alt="Board Games" className="w-full h-full object-cover" />
            </div>
            <div className="p-6 space-y-3 flex-1 flex flex-col justify-between">
              <div>
                <span className="text-[10px] uppercase font-mono tracking-widest text-[#8A5C3C]">Social Tabletop</span>
                <h3 className="font-serif text-xl font-semibold text-[#4A2E1F]">Carrom &amp; Board Games</h3>
                <p className="text-xs text-[#4A3428]/80 font-light mt-2 leading-relaxed">
                  50+ curated party and strategy games including Catan, Ticket to Ride, Scrabble, and tournament Carrom.
                </p>
              </div>
              <Link to="/gaming" className="text-xs font-mono uppercase tracking-widest text-[#8A5C3C] font-semibold pt-2 block">
                View Full Game Vault &rarr;
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* WHY PEOPLE LOVE MOE'Z */}
      <section className="bg-[#2B211B] text-[#F8F4EE] rounded-3xl p-8 sm:p-14 border border-[#C9986E]/30 space-y-12">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <div className="inline-flex items-center space-x-2 bg-[#8A5C3C]/40 px-3 py-1 rounded-full border border-[#C9986E]/30">
            <HeartHandshake className="w-3.5 h-3.5 text-[#C9986E]" />
            <span className="text-[10px] font-mono uppercase tracking-widest text-[#C9986E]">Community Trust</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold">
            Why People Love Moe'Z
          </h2>
          <p className="text-sm text-[#F8F4EE]/70 font-light">
            The core principles our regulars hold dear.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {pillars.map((p, idx) => {
            const Icon = p.icon;
            return (
              <div key={idx} className="bg-[#382B24] p-6 rounded-2xl border border-[#C9986E]/20 space-y-3">
                <div className="w-10 h-10 bg-[#8A5C3C] text-[#F8F4EE] rounded-xl flex items-center justify-center">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="font-serif text-lg font-semibold text-[#F8F4EE]">{p.title}</h3>
                <p className="text-xs text-[#F8F4EE]/70 font-light leading-relaxed">{p.desc}</p>
              </div>
            );
          })}
        </div>

        <div className="text-center pt-6">
          <Link
            to="/reserve"
            className="inline-flex items-center space-x-3 bg-[#8A5C3C] hover:bg-[#C9986E] text-[#F8F4EE] px-8 py-4 rounded-full text-xs font-mono uppercase tracking-widest font-semibold transition-all shadow-lg"
          >
            <span>Book Your Spot Today</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

    </motion.div>
  );
};
