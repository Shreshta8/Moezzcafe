import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Link } from 'react-router-dom';
import { Sparkles, Camera, Eye, ArrowRight, Heart, Compass, Coffee, Utensils, Gamepad2, Users, Bookmark } from 'lucide-react';
import { GALLERY_ITEMS } from '../data/mockData';
import { GalleryItem } from '../types';

interface GalleryPageProps {
  onSelectGalleryItem: (item: GalleryItem) => void;
}

export const GalleryPage: React.FC<GalleryPageProps> = ({ onSelectGalleryItem }) => {
  const [activeCategory, setActiveCategory] = useState<string>('all');

  const categories = [
    { id: 'all', label: 'All Stories' },
    { id: 'Coffee & Chai', label: 'Coffee & Chai' },
    { id: 'Food', label: 'Culinary Craft' },
    { id: 'Interior', label: 'The Sanctuary' },
    { id: 'Gaming', label: 'Mindful Play' },
    { id: 'Community', label: 'Gather & Connect' },
  ];

  // Filter items based on active category
  const filteredItems = useMemo(() => {
    if (activeCategory === 'all') return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  // Group items by category for the "All Stories" editorial magazine scroll
  const coffeeItems = useMemo(() => GALLERY_ITEMS.filter((i) => i.category === 'Coffee & Chai'), []);
  const foodItems = useMemo(() => GALLERY_ITEMS.filter((i) => i.category === 'Food'), []);
  const interiorItems = useMemo(() => GALLERY_ITEMS.filter((i) => i.category === 'Interior'), []);
  const gamingItems = useMemo(() => GALLERY_ITEMS.filter((i) => i.category === 'Gaming'), []);
  const communityItems = useMemo(() => GALLERY_ITEMS.filter((i) => i.category === 'Community'), []);

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="bg-[#F8F4EE] min-h-screen text-[#4A3428] pt-28 pb-24 selection:bg-[#C9986E] selection:text-[#F8F4EE]"
    >
      {/* 1. HERO BANNER - MAGAZINE HEADER */}
      <section className="px-4 sm:px-6 lg:px-12 max-w-7xl mx-auto mb-20">
        <div className="relative rounded-3xl overflow-hidden bg-[#2B211B] text-[#F8F4EE] shadow-2xl border border-[#C9986E]/30 min-h-[460px] flex flex-col justify-end p-8 sm:p-12 lg:p-16">
          {/* Background Photography with Warm Golden Hour Gradient Overlay */}
          <div className="absolute inset-0 z-0">
            <img
              src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=2000&auto=format&fit=crop"
              alt="Moe'Z Sanctuary Atmosphere"
              className="w-full h-full object-cover object-center opacity-40 transform scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#2B211B] via-[#2B211B]/60 to-transparent"></div>
            <div className="absolute inset-0 bg-gradient-to-r from-[#2B211B]/90 via-[#2B211B]/40 to-transparent"></div>
          </div>

          {/* Hero Story Text */}
          <div className="relative z-10 max-w-2xl space-y-6">
            <div className="inline-flex items-center space-x-3 bg-[#C9986E]/20 backdrop-blur-md border border-[#C9986E]/40 px-4 py-1.5 rounded-full text-[#C9986E]">
              <Camera className="w-3.5 h-3.5" />
              <span className="text-[10px] font-mono uppercase tracking-[0.3em] font-semibold">
                Visual Journal • Jubilee Hills
              </span>
            </div>

            <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl font-light tracking-tight text-[#F8F4EE] leading-[1.08]">
              Moments <span className="italic font-normal text-[#C9986E]">Brewed</span> in Golden Light
            </h1>

            <p className="text-sm sm:text-base text-[#F8F4EE]/80 font-light leading-relaxed max-w-xl">
              An editorial visual journey through the soul of Moe'Z Café. From steam rising off terracotta kulhads to hand-carved chess battles, soundproof PS5 suites, and warm late-night laughter.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-6 text-xs font-mono text-[#C9986E]/90 tracking-widest uppercase">
              <span className="flex items-center space-x-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#C9986E]"></span>
                <span>Terracotta Rituals</span>
              </span>
              <span className="flex items-center space-x-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#C9986E]"></span>
                <span>Plush Leather Nooks</span>
              </span>
              <span className="flex items-center space-x-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#C9986E]"></span>
                <span>Mindful Gaming</span>
              </span>
            </div>
          </div>

          {/* Magazine Cover Tag */}
          <div className="hidden lg:block absolute top-10 right-10 z-10 text-right">
            <div className="border border-[#C9986E]/40 bg-[#2B211B]/80 backdrop-blur-md px-5 py-3 rounded-2xl text-xs font-mono text-[#C9986E]">
              <p className="text-[10px] uppercase tracking-widest text-[#F8F4EE]/60">Issue N° 04</p>
              <p className="font-serif italic text-base text-[#F8F4EE] mt-0.5">Moe'Z Lookbook</p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. CATEGORY NAVIGATION PILLS */}
      <section className="px-4 sm:px-6 lg:px-12 max-w-7xl mx-auto mb-16 sticky top-20 z-30">
        <div className="bg-[#FAF6F0]/90 backdrop-blur-md p-3 sm:p-4 rounded-full border border-[#C9986E]/30 shadow-md flex items-center justify-between gap-4 overflow-hidden">
          <div className="flex items-center space-x-2 overflow-x-auto no-scrollbar scrollbar-none py-1 px-2 w-full">
            {categories.map((cat) => {
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`relative whitespace-nowrap px-5 py-2.5 rounded-full text-xs font-mono uppercase tracking-widest transition-all cursor-pointer shrink-0 ${
                    isActive
                      ? 'bg-[#4A2E1F] text-[#F8F4EE] font-semibold shadow-xs'
                      : 'text-[#4A2E1F]/80 hover:text-[#4A2E1F] hover:bg-[#EFE6DC]'
                  }`}
                >
                  <span>{cat.label}</span>
                  {isActive && (
                    <motion.div
                      layoutId="activeGalleryCat"
                      className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-[#C9986E]"
                    />
                  )}
                </button>
              );
            })}
          </div>

          <div className="hidden sm:flex items-center space-x-2 px-4 py-2 rounded-full text-[11px] font-mono text-[#8A5C3C] bg-[#EFE6DC] border border-[#C9986E]/20 shrink-0">
            <Compass className="w-3.5 h-3.5" />
            <span>{filteredItems.length} Photographs</span>
          </div>
        </div>
      </section>

      {/* 3. EDITORIAL MASONRY / STORY SPREADS */}
      <section className="px-4 sm:px-6 lg:px-12 max-w-7xl mx-auto mb-28">
        <AnimatePresence mode="wait">
          {activeCategory !== 'all' ? (
            /* FILTERED CATEGORY GRID - ASYMMETRICAL EDITORIAL CARDS */
            <motion.div
              key={activeCategory}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.4 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {filteredItems.map((item, idx) => (
                <div
                  key={item.id}
                  onClick={() => onSelectGalleryItem(item)}
                  className="bg-[#FAF6F0] rounded-3xl p-4 border border-[#C9986E]/20 shadow-xs hover:shadow-xl transition-all duration-500 cursor-pointer group flex flex-col justify-between space-y-4"
                >
                  <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-[#2B211B]">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#2B211B]/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                    <div className="absolute top-3 right-3 bg-[#2B211B]/80 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-mono text-[#C9986E] border border-[#C9986E]/30">
                      {item.category}
                    </div>
                  </div>

                  <div className="space-y-1.5 px-2 pb-2">
                    <h3 className="font-serif text-xl font-normal text-[#4A2E1F] group-hover:text-[#8A5C3C] transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-xs text-[#4A3428]/80 font-light leading-relaxed line-clamp-2">
                      {item.caption}
                    </p>
                    <div className="pt-2 flex items-center space-x-1 text-[10px] font-mono uppercase tracking-widest text-[#8A5C3C] font-semibold">
                      <Eye className="w-3.5 h-3.5" />
                      <span>Expand Lightbox</span>
                    </div>
                  </div>
                </div>
              ))}
            </motion.div>
          ) : (
            /* ALL STORIES - CURATED MAGAZINE SPREAD BY SECTION */
            <motion.div
              key="all-stories"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-32"
            >
              {/* SECTION 1: COFFEE & CHAI RITUALS */}
              <div className="space-y-10">
                <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-[#C9986E]/30 pb-6 gap-4">
                  <div className="space-y-2">
                    <span className="text-xs font-mono uppercase tracking-[0.3em] text-[#8A5C3C] font-semibold flex items-center space-x-2">
                      <Coffee className="w-4 h-4 text-[#8A5C3C]" />
                      <span>Chapter I • The Brew Ritual</span>
                    </span>
                    <h2 className="font-serif text-3xl sm:text-5xl font-light text-[#4A2E1F]">
                      Coffee &amp; Chai Stories
                    </h2>
                  </div>
                  <p className="text-xs font-mono text-[#8A5C3C] max-w-sm italic">
                    Slow-simmered saffron dum chai served in traditional terracotta kulhads alongside single-origin Chikmagalur pour-overs.
                  </p>
                </div>

                {/* Asymmetrical Layout Spread 1 */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
                  {/* Hero Large Portrait Photo */}
                  <div
                    onClick={() => onSelectGalleryItem(coffeeItems[0])}
                    className="lg:col-span-7 bg-[#FAF6F0] rounded-3xl p-5 border border-[#C9986E]/20 shadow-xs hover:shadow-xl transition-all duration-500 cursor-pointer group relative flex flex-col justify-between"
                  >
                    <div className="relative aspect-[4/3] sm:aspect-[16/11] rounded-2xl overflow-hidden bg-[#2B211B]">
                      <img
                        src={coffeeItems[0].image}
                        alt={coffeeItems[0].title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#2B211B]/70 via-transparent to-transparent"></div>
                      <div className="absolute top-4 left-4 bg-[#8A5C3C] text-[#F8F4EE] px-3.5 py-1.5 rounded-full text-[10px] font-mono uppercase tracking-widest font-semibold">
                        Master Brew
                      </div>
                    </div>
                    <div className="pt-4 space-y-2">
                      <h3 className="font-serif text-2xl text-[#4A2E1F] font-normal group-hover:text-[#8A5C3C] transition-colors">
                        {coffeeItems[0].title}
                      </h3>
                      <p className="text-xs text-[#4A3428]/80 font-light leading-relaxed">
                        {coffeeItems[0].caption}
                      </p>
                    </div>
                  </div>

                  {/* Stacked Right Column */}
                  <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
                    {/* Secondary Coffee Card 1 */}
                    <div
                      onClick={() => onSelectGalleryItem(coffeeItems[1])}
                      className="bg-[#FAF6F0] rounded-3xl p-4 border border-[#C9986E]/20 shadow-xs hover:shadow-lg transition-all duration-300 cursor-pointer group flex items-center space-x-4"
                    >
                      <div className="w-32 aspect-square rounded-2xl overflow-hidden bg-[#2B211B] shrink-0">
                        <img
                          src={coffeeItems[1].image}
                          alt={coffeeItems[1].title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                      <div className="space-y-1">
                        <h4 className="font-serif text-lg text-[#4A2E1F] group-hover:text-[#8A5C3C] transition-colors">
                          {coffeeItems[1].title}
                        </h4>
                        <p className="text-xs text-[#4A3428]/75 font-light line-clamp-2">
                          {coffeeItems[1].caption}
                        </p>
                      </div>
                    </div>

                    {/* Editorial Quote Card Insert */}
                    <div className="bg-[#EFE6DC] rounded-3xl p-6 border border-[#C9986E]/30 space-y-3 relative overflow-hidden">
                      <Sparkles className="w-5 h-5 text-[#8A5C3C]" />
                      <p className="font-serif italic text-lg sm:text-xl text-[#4A2E1F] leading-snug">
                        "Every cup begins a conversation. Slow-simmered saffron, hand-molded terracotta, and timeless warmth."
                      </p>
                      <p className="text-[10px] font-mono uppercase tracking-widest text-[#8A5C3C]">
                        — Moe'Z Master Brewer
                      </p>
                    </div>

                    {/* Secondary Coffee Card 2 */}
                    <div
                      onClick={() => onSelectGalleryItem(coffeeItems[2])}
                      className="bg-[#FAF6F0] rounded-3xl p-4 border border-[#C9986E]/20 shadow-xs hover:shadow-lg transition-all duration-300 cursor-pointer group flex items-center space-x-4"
                    >
                      <div className="w-32 aspect-square rounded-2xl overflow-hidden bg-[#2B211B] shrink-0">
                        <img
                          src={coffeeItems[2].image}
                          alt={coffeeItems[2].title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                      <div className="space-y-1">
                        <h4 className="font-serif text-lg text-[#4A2E1F] group-hover:text-[#8A5C3C] transition-colors">
                          {coffeeItems[2].title}
                        </h4>
                        <p className="text-xs text-[#4A3428]/75 font-light line-clamp-2">
                          {coffeeItems[2].caption}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* SECTION 2: CULINARY CRAFT & SIGNATURE DISHES */}
              <div className="space-y-10">
                <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-[#C9986E]/30 pb-6 gap-4">
                  <div className="space-y-2">
                    <span className="text-xs font-mono uppercase tracking-[0.3em] text-[#8A5C3C] font-semibold flex items-center space-x-2">
                      <Utensils className="w-4 h-4 text-[#8A5C3C]" />
                      <span>Chapter II • Artisanal Culinary Craft</span>
                    </span>
                    <h2 className="font-serif text-3xl sm:text-5xl font-light text-[#4A2E1F]">
                      A Taste of Moe’Z
                    </h2>
                  </div>
                  <p className="text-xs font-mono text-[#8A5C3C] max-w-sm italic">
                    Gourmet brioche sliders, wild truffle sourdough toasts, and cast-iron desserts designed for effortless sharing.
                  </p>
                </div>

                {/* Asymmetrical Layout Spread 2 */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {foodItems.map((item, idx) => (
                    <div
                      key={item.id}
                      onClick={() => onSelectGalleryItem(item)}
                      className={`bg-[#FAF6F0] rounded-3xl p-5 border border-[#C9986E]/20 shadow-xs hover:shadow-xl transition-all duration-500 cursor-pointer group flex flex-col justify-between space-y-4 ${
                        idx === 0 ? 'md:col-span-2' : ''
                      }`}
                    >
                      <div className={`relative rounded-2xl overflow-hidden bg-[#2B211B] ${idx === 0 ? 'aspect-[16/9]' : 'aspect-square'}`}>
                        <img
                          src={item.image}
                          alt={item.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                        />
                        <div className="absolute top-3 left-3 bg-[#2B211B]/80 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-mono text-[#C9986E]">
                          Gourmet Selection
                        </div>
                      </div>

                      <div className="space-y-1.5">
                        <h3 className="font-serif text-xl text-[#4A2E1F] group-hover:text-[#8A5C3C] transition-colors">
                          {item.title}
                        </h3>
                        <p className="text-xs text-[#4A3428]/80 font-light leading-relaxed">
                          {item.caption}
                        </p>
                      </div>
                    </div>
                  ))}

                  {/* Editorial Quote Insert */}
                  <div className="bg-[#2B211B] text-[#F8F4EE] rounded-3xl p-8 border border-[#C9986E]/30 flex flex-col justify-center space-y-4 shadow-xl">
                    <span className="text-[10px] font-mono uppercase tracking-[0.3em] text-[#C9986E]">
                      Gastronomy Note
                    </span>
                    <p className="font-serif italic text-xl text-[#F8F4EE] leading-relaxed">
                      "Comfort cuisine crafted with rich brioche, melted cheeses, and aromatic spices meant to elevate every table conversation."
                    </p>
                  </div>
                </div>
              </div>

              {/* SECTION 3: THE CAFÉ SANCTUARY & INTERIORS */}
              <div className="space-y-10">
                <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-[#C9986E]/30 pb-6 gap-4">
                  <div className="space-y-2">
                    <span className="text-xs font-mono uppercase tracking-[0.3em] text-[#8A5C3C] font-semibold flex items-center space-x-2">
                      <Bookmark className="w-4 h-4 text-[#8A5C3C]" />
                      <span>Chapter III • Architecture &amp; Light</span>
                    </span>
                    <h2 className="font-serif text-3xl sm:text-5xl font-light text-[#4A2E1F]">
                      The Sanctuary
                    </h2>
                  </div>
                  <p className="text-xs font-mono text-[#8A5C3C] max-w-sm italic">
                    Plush wingback leather armchairs, warm walnut tables, brass accents, and quiet reading nooks in Jubilee Hills.
                  </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                  {interiorItems.map((item, idx) => (
                    <div
                      key={item.id}
                      onClick={() => onSelectGalleryItem(item)}
                      className={`bg-[#FAF6F0] rounded-3xl p-5 border border-[#C9986E]/20 shadow-xs hover:shadow-xl transition-all duration-500 cursor-pointer group space-y-4 ${
                        idx === 0 ? 'lg:col-span-7' : 'lg:col-span-5'
                      }`}
                    >
                      <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-[#2B211B]">
                        <img
                          src={item.image}
                          alt={item.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                        />
                      </div>
                      <div className="space-y-1">
                        <h3 className="font-serif text-xl text-[#4A2E1F] group-hover:text-[#8A5C3C] transition-colors">
                          {item.title}
                        </h3>
                        <p className="text-xs text-[#4A3428]/80 font-light leading-relaxed">
                          {item.caption}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* SECTION 4: MINDFUL PLAY & GAMING */}
              <div className="space-y-10">
                <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-[#C9986E]/30 pb-6 gap-4">
                  <div className="space-y-2">
                    <span className="text-xs font-mono uppercase tracking-[0.3em] text-[#8A5C3C] font-semibold flex items-center space-x-2">
                      <Gamepad2 className="w-4 h-4 text-[#8A5C3C]" />
                      <span>Chapter IV • Mindful Play &amp; Lounges</span>
                    </span>
                    <h2 className="font-serif text-3xl sm:text-5xl font-light text-[#4A2E1F]">
                      The Gaming Experience
                    </h2>
                  </div>
                  <p className="text-xs font-mono text-[#8A5C3C] max-w-sm italic">
                    Hand-carved wooden chess showdowns, soundproof PS5 suites with 4K OLED screens, and smooth carrom board duels.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  {gamingItems.map((item) => (
                    <div
                      key={item.id}
                      onClick={() => onSelectGalleryItem(item)}
                      className="bg-[#FAF6F0] rounded-3xl p-5 border border-[#C9986E]/20 shadow-xs hover:shadow-xl transition-all duration-500 cursor-pointer group space-y-4"
                    >
                      <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-[#2B211B]">
                        <img
                          src={item.image}
                          alt={item.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                        />
                      </div>
                      <div className="space-y-1">
                        <h3 className="font-serif text-xl text-[#4A2E1F] group-hover:text-[#8A5C3C] transition-colors">
                          {item.title}
                        </h3>
                        <p className="text-xs text-[#4A3428]/80 font-light leading-relaxed">
                          {item.caption}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* SECTION 5: COMMUNITY & MOMENTS */}
              <div className="space-y-10">
                <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-[#C9986E]/30 pb-6 gap-4">
                  <div className="space-y-2">
                    <span className="text-xs font-mono uppercase tracking-[0.3em] text-[#8A5C3C] font-semibold flex items-center space-x-2">
                      <Users className="w-4 h-4 text-[#8A5C3C]" />
                      <span>Chapter V • Gatherings &amp; Connection</span>
                    </span>
                    <h2 className="font-serif text-3xl sm:text-5xl font-light text-[#4A2E1F]">
                      Life at Moe’Z
                    </h2>
                  </div>
                  <p className="text-xs font-mono text-[#8A5C3C] max-w-sm italic">
                    Unfiltered laughter, birthday celebrations, and late-night Catan showdowns over warm cups of chai.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {communityItems.map((item) => (
                    <div
                      key={item.id}
                      onClick={() => onSelectGalleryItem(item)}
                      className="bg-[#FAF6F0] rounded-3xl p-6 border border-[#C9986E]/20 shadow-xs hover:shadow-xl transition-all duration-500 cursor-pointer group flex flex-col sm:flex-row gap-6 items-center"
                    >
                      <div className="w-full sm:w-48 aspect-square rounded-2xl overflow-hidden bg-[#2B211B] shrink-0">
                        <img
                          src={item.image}
                          alt={item.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                      <div className="space-y-2">
                        <h3 className="font-serif text-xl text-[#4A2E1F] group-hover:text-[#8A5C3C] transition-colors">
                          {item.title}
                        </h3>
                        <p className="text-xs text-[#4A3428]/80 font-light leading-relaxed">
                          {item.caption}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </section>

      {/* 4. CTA BANNER - RESERVE TABLE OR LOUNGE */}
      <section className="px-4 sm:px-6 lg:px-12 max-w-7xl mx-auto">
        <div className="bg-[#2B211B] text-[#F8F4EE] rounded-3xl p-10 sm:p-16 text-center space-y-6 border border-[#C9986E]/40 shadow-2xl relative overflow-hidden">
          <div className="relative z-10 max-w-xl mx-auto space-y-6">
            <span className="text-xs font-mono uppercase tracking-[0.3em] text-[#C9986E]">
              Be Part of Our Next Chapter
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl font-light text-[#F8F4EE]">
              Step Inside the Lookbook
            </h2>
            <p className="text-xs sm:text-sm text-[#F8F4EE]/80 font-light leading-relaxed">
              Reserve your table, book a soundproof PS5 gaming suite, or plan a private birthday celebration at Moe’Z Café in Jubilee Hills.
            </p>
            <div>
              <Link
                to="/reserve"
                className="inline-flex items-center space-x-3 bg-[#8A5C3C] hover:bg-[#C9986E] text-[#F8F4EE] px-8 py-4 rounded-full text-xs font-mono uppercase tracking-widest font-semibold transition-all shadow-lg hover:shadow-xl cursor-pointer"
              >
                <span>Reserve A Table or PS5 Suite</span>
                <ArrowRight className="w-4 h-4 text-[#F8F4EE]" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </motion.div>
  );
};
