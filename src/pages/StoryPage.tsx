import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { Coffee, Flame, Compass, Heart, History, Award, ArrowRight, ShieldCheck, Sparkles } from 'lucide-react';
import { HERO_ASSETS } from '../data/mockData';

export const StoryPage: React.FC = () => {
  const timelineEvents = [
    {
      year: "2021",
      title: "The Inception in Jubilee Hills",
      desc: "Founded by passionate chai artisans and gaming enthusiasts who sought a warm, elevated space to enjoy authentic dum chai late into the night."
    },
    {
      year: "2022",
      title: "PS5 VIP Gaming Lounge Launch",
      desc: "Introduced soundproof private gaming booths with 4K OLED displays and dual-controller setups, replacing noisy arcade noise with luxury comfort."
    },
    {
      year: "2023",
      title: "Tactile Game Vault & Outdoor Patio",
      desc: "Expanded to include 100+ curated tabletop board games, rosewood chess tables, and a lush outdoor garden courtyard for starry evenings."
    },
    {
      year: "2024",
      title: "Royal Saffron Reserve Series",
      desc: "Partnered directly with Kashmiri saffron farms and Chikmagalur coffee estates to launch our signature single-origin beverage menu."
    },
    {
      year: "2025",
      title: "Bespoke Event Catering & Buyouts",
      desc: "Launched private celebration and corporate team catering packages, bringing Moe'Z live chai bars and PS5 setups to private venues."
    }
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.45 }}
      className="pt-28 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-24"
    >
      {/* HERO SECTION */}
      <section className="relative rounded-3xl overflow-hidden bg-[#2B211B] text-[#F8F4EE] py-24 px-6 sm:px-12 lg:px-16 shadow-2xl border border-[#C9986E]/20 text-center">
        <div className="absolute inset-0 z-0 opacity-25">
          <img
            src={HERO_ASSETS.aboutInterior}
            alt="Moe'Z Heritage"
            className="w-full h-full object-cover filter brightness-75 scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#2B211B] via-[#2B211B]/80 to-[#2B211B]/40" />
        </div>

        <div className="relative z-10 max-w-3xl mx-auto space-y-6">
          <div className="inline-flex items-center space-x-2 bg-[#8A5C3C]/80 backdrop-blur-md px-4 py-1.5 rounded-full border border-[#C9986E]/40">
            <History className="w-3.5 h-3.5 text-[#F8F4EE]" />
            <span className="text-[11px] font-mono uppercase tracking-widest font-semibold text-[#F8F4EE]">
              Our Brand Story &amp; Heritage
            </span>
          </div>

          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-normal leading-tight">
            Where Tradition Meets Modern Sanctuary
          </h1>

          <p className="text-sm sm:text-base text-[#F8F4EE]/80 font-light leading-relaxed max-w-2xl mx-auto">
            Moe'Z Café was born out of a desire to preserve the timeless warmth of traditional Irani chai culture while pairing it with modern specialty coffee, gourmet comfort bites, and a cozy gaming lounge.
          </p>
        </div>
      </section>

      {/* OUR STORY SECTION */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-6 space-y-6">
          <span className="text-xs uppercase font-mono tracking-[0.3em] text-[#8A5C3C]">Chapter 01</span>
          <h2 className="font-serif text-3xl sm:text-4xl text-[#4A2E1F] font-semibold leading-tight">
            The Story Behind the Saffron Brew
          </h2>
          <p className="text-sm sm:text-base text-[#4A3428]/80 font-light leading-relaxed">
            In Hyderabad, chai is more than a beverage—it's a sacred ritual of gathering, slowing down, and connecting. However, as the city grew faster, traditional chai joints lacked comfort for working or gaming, while modern coffee shops felt cold and transactional.
          </p>
          <p className="text-sm sm:text-base text-[#4A3428]/80 font-light leading-relaxed">
            Moe'Z Café bridged this gap. We designed an inviting sanctuary in Jubilee Hills where the soothing aroma of slow-simmered Kashmiri saffron dum chai fills the air, while friends challenge each other in chess, board games, or PS5 tournaments.
          </p>
        </div>
        <div className="lg:col-span-6 grid grid-cols-2 gap-4">
          <div className="rounded-2xl overflow-hidden shadow-lg h-64 border border-[#C9986E]/20">
            <img src={HERO_ASSETS.signatureChai} alt="Chai Heritage" className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
          </div>
          <div className="rounded-2xl overflow-hidden shadow-lg h-64 border border-[#C9986E]/20 mt-8">
            <img src={HERO_ASSETS.chessBoardgames} alt="Chess Sanctuary" className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
          </div>
        </div>
      </section>

      {/* MISSION & VISION */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-[#F1E8DD] p-8 sm:p-10 rounded-3xl border border-[#C9986E]/30 space-y-4">
          <div className="w-12 h-12 bg-[#8A5C3C] text-[#F8F4EE] rounded-2xl flex items-center justify-center">
            <Compass className="w-6 h-6" />
          </div>
          <span className="text-[11px] font-mono uppercase tracking-widest text-[#8A5C3C] font-semibold">Our Mission</span>
          <h3 className="font-serif text-2xl font-semibold text-[#4A2E1F]">To Craft Unhurried Experiences</h3>
          <p className="text-xs sm:text-sm text-[#4A3428]/80 font-light leading-relaxed">
            To serve exceptional handcrafted beverages and comfort food in an atmosphere that encourages meaningful face-to-face connections, creative flow, and tactile play.
          </p>
        </div>

        <div className="bg-[#F1E8DD] p-8 sm:p-10 rounded-3xl border border-[#C9986E]/30 space-y-4">
          <div className="w-12 h-12 bg-[#4A2E1F] text-[#F8F4EE] rounded-2xl flex items-center justify-center">
            <Award className="w-6 h-6" />
          </div>
          <span className="text-[11px] font-mono uppercase tracking-widest text-[#8A5C3C] font-semibold">Our Vision</span>
          <h3 className="font-serif text-2xl font-semibold text-[#4A2E1F]">Redefining Luxury Late-Night Café Culture</h3>
          <p className="text-xs sm:text-sm text-[#4A3428]/80 font-light leading-relaxed">
            To establish the gold standard for lifestyle café sanctuaries across India, where artisanal brewing traditions meet modern entertainment and genuine hospitality.
          </p>
        </div>
      </section>

      {/* BRAND PHILOSOPHY */}
      <section className="bg-[#2B211B] text-[#F8F4EE] rounded-3xl p-8 sm:p-12 border border-[#C9986E]/30 space-y-10">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="text-xs uppercase font-mono tracking-[0.3em] text-[#C9986E]">Core Values</span>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold">Our Brand Philosophy</h2>
          <p className="text-sm text-[#F8F4EE]/70 font-light">The foundational pillars behind every detail at Moe'Z.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="p-6 bg-[#382B24] rounded-2xl border border-[#C9986E]/20 space-y-2">
            <Flame className="w-6 h-6 text-[#C9986E]" />
            <h4 className="font-serif text-lg font-semibold text-[#F8F4EE]">Uncompromised Craft</h4>
            <p className="text-xs text-[#F8F4EE]/70 font-light leading-relaxed">Only real saffron, single-origin Arabica, and fresh ingredients. Zero shortcuts.</p>
          </div>
          <div className="p-6 bg-[#382B24] rounded-2xl border border-[#C9986E]/20 space-y-2">
            <Heart className="w-6 h-6 text-[#C9986E]" />
            <h4 className="font-serif text-lg font-semibold text-[#F8F4EE]">Warm Hospitality</h4>
            <p className="text-xs text-[#F8F4EE]/70 font-light leading-relaxed">Every guest is treated like a friend visiting our home sanctuary.</p>
          </div>
          <div className="p-6 bg-[#382B24] rounded-2xl border border-[#C9986E]/20 space-y-2">
            <ShieldCheck className="w-6 h-6 text-[#C9986E]" />
            <h4 className="font-serif text-lg font-semibold text-[#F8F4EE]">Tactile Elegance</h4>
            <p className="text-xs text-[#F8F4EE]/70 font-light leading-relaxed">Clay kulhads, rosewood chess boards, plush leather, and soft acoustic lighting.</p>
          </div>
          <div className="p-6 bg-[#382B24] rounded-2xl border border-[#C9986E]/20 space-y-2">
            <Sparkles className="w-6 h-6 text-[#C9986E]" />
            <h4 className="font-serif text-lg font-semibold text-[#F8F4EE]">Inclusive Play</h4>
            <p className="text-xs text-[#F8F4EE]/70 font-light leading-relaxed">A welcoming environment for gamers, creators, students, and families alike.</p>
          </div>
        </div>
      </section>

      {/* COFFEE CULTURE & COMMUNITY */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-6 rounded-3xl overflow-hidden shadow-xl border border-[#C9986E]/20 h-[380px]">
          <img src="https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?q=80&w=1000&auto=format&fit=crop" alt="Coffee Culture" className="w-full h-full object-cover" />
        </div>
        <div className="lg:col-span-6 space-y-6">
          <span className="text-xs uppercase font-mono tracking-[0.3em] text-[#8A5C3C]">Coffee &amp; Chai Heritage</span>
          <h2 className="font-serif text-3xl sm:text-4xl text-[#4A2E1F] font-semibold leading-tight">
            Single-Origin Beans &amp; Kashmiri Saffron
          </h2>
          <p className="text-sm sm:text-base text-[#4A3428]/80 font-light leading-relaxed">
            Our coffee beans are sourced directly from the misty high-altitude slopes of Chikmagalur, Karnataka. Lightly roasted to highlight notes of jasmine blossom and chocolate, each shot is calibrated daily.
          </p>
          <p className="text-sm sm:text-base text-[#4A3428]/80 font-light leading-relaxed">
            Meanwhile, our signature Dum Chai uses certified Grade-1 Kashmiri saffron threads, infused into slow-simmered whole milk for a rich, golden velvet cup.
          </p>
        </div>
      </section>

      {/* TIMELINE */}
      <section className="space-y-12">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="text-xs uppercase font-mono tracking-[0.3em] text-[#8A5C3C]">Our Journey</span>
          <h2 className="font-serif text-3xl sm:text-4xl text-[#4A2E1F] font-semibold">The Milestone Timeline</h2>
          <p className="text-sm text-[#4A3428]/80 font-light">From humble tea leaves to Jubilee Hills' favorite late-night spot.</p>
        </div>

        <div className="relative border-l-2 border-[#C9986E]/30 pl-6 sm:pl-10 ml-4 sm:ml-12 space-y-10 max-w-3xl mx-auto">
          {timelineEvents.map((item, idx) => (
            <div key={idx} className="relative group">
              <div className="absolute -left-[31px] sm:-left-[47px] top-1.5 w-4 h-4 rounded-full bg-[#8A5C3C] border-4 border-[#F8F4EE] shadow-sm" />
              <div className="bg-[#F1E8DD] p-6 rounded-2xl border border-[#C9986E]/20 space-y-2">
                <span className="text-xs font-mono font-bold text-[#8A5C3C] tracking-widest">{item.year}</span>
                <h3 className="font-serif text-xl font-semibold text-[#4A2E1F]">{item.title}</h3>
                <p className="text-xs text-[#4A3428]/80 font-light leading-relaxed">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ENDING CTA */}
      <section className="bg-[#8A5C3C] text-[#F8F4EE] rounded-3xl p-10 sm:p-14 text-center space-y-6 shadow-xl">
        <h2 className="font-serif text-3xl sm:text-4xl font-semibold">Experience the Moe'Z Difference Firsthand</h2>
        <p className="text-sm max-w-xl mx-auto text-[#F8F4EE]/90 font-light">
          Whether you come for a warm cup of Saffron Chai, a round of chess, or an intense PS5 match with friends, your table awaits.
        </p>
        <div>
          <Link
            to="/reserve"
            className="inline-flex items-center space-x-2 bg-[#4A2E1F] hover:bg-[#2B211B] text-[#F8F4EE] px-8 py-4 rounded-full text-xs font-mono uppercase tracking-widest font-semibold transition-all shadow-md"
          >
            <span>Reserve Your Visit</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

    </motion.div>
  );
};
