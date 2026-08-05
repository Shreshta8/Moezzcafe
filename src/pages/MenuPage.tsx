import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Link } from 'react-router-dom';
import { Sparkles, Leaf, ArrowRight, ChefHat, Clock, Flame, Coffee, CupSoda, Utensils, IceCream, Cookie, Star } from 'lucide-react';
import { MENU_ITEMS } from '../data/mockData';
import { MenuItem, MenuCategory } from '../types';

interface MenuPageProps {
  onSelectItem: (item: MenuItem) => void;
}

export const MenuPage: React.FC<MenuPageProps> = ({ onSelectItem }) => {
  const [activeCategory, setActiveCategory] = useState<MenuCategory | 'all' | 'signature'>('all');
  const [vegOnly, setVegOnly] = useState(false);

  const categories = [
    { id: 'all', label: 'All Collections' },
    { id: 'signature', label: 'Signature Drinks' },
    { id: 'chai', label: 'Chai Traditions' },
    { id: 'coffee', label: 'Specialty Coffee' },
    { id: 'hot-drinks', label: 'Hot Elixirs' },
    { id: 'cold-drinks', label: 'Cold Brews & Shakes' },
    { id: 'mocktails', label: 'Craft Mocktails' },
    { id: 'food', label: 'Gourmet Mains' },
    { id: 'snacks', label: 'Comfort Bites' },
    { id: 'desserts', label: 'Artisanal Desserts' },
  ];

  // Filter logic without search box overload
  const filteredItems = useMemo(() => {
    return MENU_ITEMS.filter((item) => {
      let matchesCat = false;
      if (activeCategory === 'all') matchesCat = true;
      else if (activeCategory === 'signature') matchesCat = item.isSignature;
      else matchesCat = item.category === activeCategory;

      const matchesVeg = !vegOnly || item.isVeg !== false;
      return matchesCat && matchesVeg;
    });
  }, [activeCategory, vegOnly]);

  // Featured Signature items for Chef's Recommendations
  const chefSignatures = useMemo(() => {
    return MENU_ITEMS.filter((item) => item.isSignature).slice(0, 5);
  }, []);

  // Spotlight Signature Item
  const spotlightItem = MENU_ITEMS.find((i) => i.id === 'chai-1') || MENU_ITEMS[0];

  // Seasonal Special Item
  const seasonalItem = MENU_ITEMS.find((i) => i.id === 'dessert-2') || MENU_ITEMS[MENU_ITEMS.length - 1];

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="bg-[#F8F4EE] min-h-screen text-[#4A3428] pt-28 pb-24 selection:bg-[#C9986E] selection:text-[#F8F4EE]"
    >
      {/* 1. EDITORIAL HERO BANNER - COMPACT */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto mb-10">
        <div className="relative rounded-3xl overflow-hidden bg-[#2B211B] text-[#F8F4EE] shadow-xl border border-[#C9986E]/30 min-h-[300px] sm:min-h-[340px] flex flex-col justify-end p-6 sm:p-8 lg:p-10">
          {/* Background Photography with Warm Golden Hour Gradient Overlay */}
          <div className="absolute inset-0 z-0">
            <img
              src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=2000&auto=format&fit=crop"
              alt="Moe'Z Cafe Ambiance"
              loading="lazy"
              className="w-full h-full object-cover object-center opacity-40 transform scale-105 transition-transform duration-1000"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#2B211B] via-[#2B211B]/60 to-transparent"></div>
            <div className="absolute inset-0 bg-gradient-to-r from-[#2B211B]/90 via-[#2B211B]/40 to-transparent"></div>
          </div>

          {/* Hero Content */}
          <div className="relative z-10 max-w-xl space-y-3">
            <div className="inline-flex items-center space-x-2 bg-[#C9986E]/20 backdrop-blur-md border border-[#C9986E]/40 px-3 py-1 rounded-full text-[#C9986E]">
              <Sparkles className="w-3 h-3" />
              <span className="text-[9px] font-mono uppercase tracking-[0.25em] font-semibold">
                Edition N° IV • Artisanal Collection
              </span>
            </div>

            <h1 className="font-serif text-3xl sm:text-5xl font-light tracking-tight text-[#F8F4EE] leading-tight">
              Our <span className="italic font-normal text-[#C9986E]">Culinary</span> Menu
            </h1>

            <p className="text-xs sm:text-sm text-[#F8F4EE]/80 font-light leading-relaxed max-w-lg">
              From authentic slow-simmered Kashmiri saffron chai to single-origin Chikmagalur pour-overs and truffle sourdough toasts.
            </p>

            <div className="pt-1 flex flex-wrap items-center gap-4 text-[10px] font-mono text-[#C9986E]/90 tracking-widest uppercase">
              <span className="flex items-center space-x-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#C9986E]"></span>
                <span>Freshly Brewed Daily</span>
              </span>
              <span className="flex items-center space-x-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#C9986E]"></span>
                <span>Terracotta Kulhads</span>
              </span>
              <span className="flex items-center space-x-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#C9986E]"></span>
                <span>Single-Estate Teas</span>
              </span>
            </div>
          </div>

          {/* Magazine Side Badge */}
          <div className="hidden lg:block absolute top-6 right-8 z-10 text-right">
            <div className="border border-[#C9986E]/40 bg-[#2B211B]/80 backdrop-blur-md px-4 py-2 rounded-xl text-xs font-mono text-[#C9986E]">
              <p className="text-[9px] uppercase tracking-widest text-[#F8F4EE]/60">Jubilee Hills</p>
              <p className="font-serif italic text-sm text-[#F8F4EE] mt-0.5">Moe'Z Sanctuary</p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. FEATURED SIGNATURE DRINK (Spotlight Compact Spread) */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto mb-12">
        <div className="bg-[#EFE6DC] rounded-2xl p-5 sm:p-8 border border-[#C9986E]/25 shadow-xs relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            {/* Image Column */}
            <div className="lg:col-span-5 relative">
              <div className="relative aspect-[16/10] sm:aspect-[16/9] lg:aspect-[4/3] rounded-xl overflow-hidden shadow-sm border border-[#C9986E]/30 group">
                <img
                  src={spotlightItem.image}
                  alt={spotlightItem.name}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#2B211B]/70 via-transparent to-transparent"></div>
                
                <div className="absolute top-3 left-3 bg-[#8A5C3C] text-[#F8F4EE] px-2.5 py-1 rounded-full text-[9px] font-mono uppercase tracking-widest font-semibold flex items-center space-x-1 shadow-xs">
                  <ChefHat className="w-3 h-3 text-[#C9986E]" />
                  <span>Signature Brew</span>
                </div>

                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-[#F8F4EE]">
                  <span className="text-[10px] font-mono tracking-widest uppercase opacity-80">Terracotta Kulhad</span>
                  <span className="font-serif text-lg font-bold text-[#C9986E]">{spotlightItem.price}</span>
                </div>
              </div>
            </div>

            {/* Storytelling Column */}
            <div className="lg:col-span-7 space-y-3">
              <div className="space-y-1">
                <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-[#8A5C3C] font-semibold">
                  N° 01 • Master Recipe
                </span>
                <h2 className="font-serif text-2xl sm:text-3xl font-normal text-[#4A2E1F] leading-tight">
                  {spotlightItem.name}
                </h2>
              </div>

              <p className="text-xs sm:text-sm text-[#4A3428]/90 font-light leading-relaxed italic font-serif line-clamp-2">
                "{spotlightItem.description}"
              </p>

              {/* Ingredients Breakdown */}
              <div className="space-y-1.5 pt-1 border-t border-[#C9986E]/20">
                <div className="flex flex-wrap gap-1.5">
                  {spotlightItem.ingredients?.map((ing, idx) => (
                    <span
                      key={idx}
                      className="bg-[#F8F4EE] text-[#4A2E1F] text-[10px] font-sans px-2.5 py-0.5 rounded-full border border-[#C9986E]/30"
                    >
                      {ing}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <button
                  onClick={() => onSelectItem(spotlightItem)}
                  className="bg-[#4A2E1F] hover:bg-[#8A5C3C] text-[#F8F4EE] px-4 py-2 rounded-full text-[11px] font-mono uppercase tracking-widest font-semibold transition-colors duration-300 inline-flex items-center space-x-1.5 shadow-2xs cursor-pointer"
                >
                  <span>View Details</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#C9986E]" />
                </button>
                <span className="text-[11px] font-mono text-[#8A5C3C] italic">
                  *Slow simmered for 45 mins
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. CATEGORY NAVIGATION (Compact Sticky Pills Bar) */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto mb-8 sticky top-20 z-30">
        <div className="bg-[#FAF6F0]/95 backdrop-blur-md p-2 sm:p-2.5 rounded-full border border-[#C9986E]/30 shadow-sm flex items-center justify-between gap-3 overflow-hidden">
          {/* Categories Horizontal Scroll */}
          <div className="flex items-center space-x-1.5 overflow-x-auto no-scrollbar scrollbar-none py-0.5 px-1 w-full">
            {categories.map((cat) => {
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id as any)}
                  className={`relative whitespace-nowrap px-4 py-1.5 rounded-full text-[11px] font-mono uppercase tracking-wider transition-all cursor-pointer shrink-0 ${
                    isActive
                      ? 'bg-[#4A2E1F] text-[#F8F4EE] font-semibold shadow-2xs'
                      : 'text-[#4A2E1F]/80 hover:text-[#4A2E1F] hover:bg-[#EFE6DC]'
                  }`}
                >
                  <span>{cat.label}</span>
                  {isActive && (
                    <motion.div
                      layoutId="activeCategoryDot"
                      className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-[#C9986E]"
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Quick Veg Filter Toggle Pill */}
          <button
            onClick={() => setVegOnly(!vegOnly)}
            className={`hidden sm:flex items-center space-x-1.5 px-3 py-1.5 rounded-full text-[10px] font-mono uppercase tracking-wider transition-all cursor-pointer shrink-0 border ${
              vegOnly
                ? 'bg-[#2E6B38] text-[#F8F4EE] border-[#2E6B38]'
                : 'bg-[#F8F4EE] text-[#4A2E1F] border-[#C9986E]/30 hover:border-[#8A5C3C]'
            }`}
          >
            <Leaf className="w-3 h-3" />
            <span>Vegetarian</span>
          </button>
        </div>
      </section>

      {/* 4. EDITORIAL MENU ITEMS (High Information Density Compact Grid) */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto mb-16">
        <div className="space-y-2 mb-6 text-center max-w-xl mx-auto">
          <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-[#8A5C3C] font-semibold">
            Catalog Selection
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl font-normal text-[#4A2E1F]">
            {categories.find((c) => c.id === activeCategory)?.label || 'All Collections'}
          </h2>
          <div className="w-10 h-[1px] bg-[#C9986E] mx-auto"></div>
        </div>

        {filteredItems.length === 0 ? (
          <div className="text-center py-12 bg-[#EFE6DC]/50 rounded-2xl border border-[#C9986E]/20 space-y-3">
            <p className="font-serif text-lg text-[#4A2E1F]">No items found matching your filter.</p>
            <button
              onClick={() => {
                setActiveCategory('all');
                setVegOnly(false);
              }}
              className="bg-[#8A5C3C] text-[#F8F4EE] px-5 py-2 rounded-full text-[11px] font-mono uppercase tracking-widest cursor-pointer"
            >
              Show Entire Menu
            </button>
          </div>
        ) : (
          /* COMPACT MULTI-COLUMN GRID: 2 Columns on Desktop & Tablet, 1 Column on Mobile */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-4 sm:gap-5">
            <AnimatePresence mode="popLayout">
              {filteredItems.map((item, index) => {
                return (
                  <motion.div
                    key={item.id}
                    layout
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.3, delay: index * 0.03 }}
                    onClick={() => onSelectItem(item)}
                    className={`bg-[#FAF6F0] rounded-2xl p-3.5 sm:p-4 border border-[#C9986E]/20 shadow-2xs hover:shadow-md transition-all duration-300 cursor-pointer group flex flex-row gap-3.5 items-center justify-between ${
                      item.isSignature ? 'ring-1 ring-[#C9986E]/40' : ''
                    }`}
                  >
                    {/* Compact Image */}
                    <div className="relative w-24 sm:w-28 lg:w-32 h-24 sm:h-28 lg:h-32 rounded-xl overflow-hidden bg-[#2B211B] shrink-0 border border-[#C9986E]/20">
                      <img
                        src={item.image}
                        alt={item.name}
                        loading="lazy"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#2B211B]/30 via-transparent to-transparent"></div>
                      
                      {item.isSignature && (
                        <div className="absolute top-1.5 left-1.5 bg-[#8A5C3C] text-[#F8F4EE] px-1.5 py-0.5 rounded-full text-[8px] font-mono uppercase tracking-wider font-semibold flex items-center space-x-0.5 shadow-2xs">
                          <Sparkles className="w-2.5 h-2.5 text-[#C9986E]" />
                          <span>Signature</span>
                        </div>
                      )}

                      {item.isVeg && (
                        <div className="absolute bottom-1.5 left-1.5 bg-[#2E6B38] text-[#F8F4EE] px-1.5 py-0.5 rounded-full text-[8px] font-mono uppercase tracking-wider font-semibold">
                          Veg
                        </div>
                      )}
                    </div>

                    {/* Compact Content Details */}
                    <div className="flex-1 flex flex-col justify-between h-full min-w-0 py-0.5 space-y-1.5">
                      <div>
                        <div className="flex items-baseline justify-between gap-2 border-b border-[#C9986E]/15 pb-1">
                          <h3 className="font-serif text-base sm:text-lg text-[#4A2E1F] font-medium truncate group-hover:text-[#8A5C3C] transition-colors">
                            {item.name}
                          </h3>
                          <span className="font-serif text-base sm:text-lg font-bold text-[#8A5C3C] shrink-0">
                            {item.price}
                          </span>
                        </div>

                        <p className="text-xs text-[#4A3428]/80 font-light leading-snug line-clamp-2 mt-1">
                          {item.description}
                        </p>
                      </div>

                      {/* Tags & Action */}
                      <div className="flex items-center justify-between gap-2 pt-1">
                        <div className="flex flex-wrap gap-1">
                          {item.tags.slice(0, 2).map((tag, tIdx) => (
                            <span
                              key={tIdx}
                              className="bg-[#EFE6DC] text-[#4A2E1F] text-[9px] font-mono px-2 py-0.5 rounded-md border border-[#C9986E]/15 truncate max-w-[90px]"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>

                        <div className="inline-flex items-center space-x-1 text-[#8A5C3C] text-[10px] font-mono font-semibold uppercase tracking-wider shrink-0 group-hover:translate-x-0.5 transition-transform">
                          <span>Details</span>
                          <ArrowRight className="w-3 h-3" />
                        </div>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        )}
      </section>

      {/* 5. CHEF'S RECOMMENDATIONS (Compact Gold Accent Grid) */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto mb-16">
        <div className="bg-[#2B211B] text-[#F8F4EE] rounded-3xl p-6 sm:p-8 border border-[#C9986E]/40 shadow-xl relative overflow-hidden">
          <div className="relative z-10 space-y-8">
            <div className="text-center max-w-xl mx-auto space-y-1.5">
              <div className="inline-flex items-center space-x-1.5 text-[#C9986E]">
                <Star className="w-3.5 h-3.5 fill-[#C9986E]" />
                <span className="text-[10px] font-mono uppercase tracking-[0.25em]">Curated Essentials</span>
                <Star className="w-3.5 h-3.5 fill-[#C9986E]" />
              </div>
              <h2 className="font-serif text-2xl sm:text-4xl font-light text-[#F8F4EE]">
                Chef’s Recommendations
              </h2>
              <p className="text-xs text-[#F8F4EE]/70 font-light">
                Five quintessential creations that define the sensory identity of Moe'Z Café.
              </p>
            </div>

            {/* Recommendations Grid - Compact */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {chefSignatures.map((item) => (
                <div
                  key={item.id}
                  onClick={() => onSelectItem(item)}
                  className="bg-[#382B23] rounded-2xl p-3.5 border border-[#C9986E]/20 hover:border-[#C9986E]/60 transition-all duration-300 group cursor-pointer flex flex-col justify-between space-y-3"
                >
                  <div className="space-y-2.5">
                    <div className="relative aspect-[16/9] rounded-xl overflow-hidden bg-[#2B211B]">
                      <img
                        src={item.image}
                        alt={item.name}
                        loading="lazy"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute top-2 right-2 bg-[#2B211B]/80 backdrop-blur-md px-2.5 py-0.5 rounded-full text-[11px] font-serif font-bold text-[#C9986E] border border-[#C9986E]/30">
                        {item.price}
                      </div>
                    </div>

                    <div className="space-y-1">
                      <h3 className="font-serif text-base font-medium text-[#F8F4EE] group-hover:text-[#C9986E] transition-colors truncate">
                        {item.name}
                      </h3>
                      <p className="text-[11px] text-[#F8F4EE]/70 font-light line-clamp-2 leading-tight">
                        {item.description}
                      </p>
                    </div>
                  </div>

                  <div className="pt-2 border-t border-[#C9986E]/15 flex items-center justify-between text-[9px] font-mono text-[#C9986E]">
                    <span className="uppercase tracking-widest">Recommended</span>
                    <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. SEASONAL SPECIAL (Compact Feature) */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto mb-16">
        <div className="bg-[#EFE6DC] rounded-3xl p-6 sm:p-8 border border-[#C9986E]/30 relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-7 space-y-4">
              <div className="space-y-1">
                <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-[#8A5C3C] font-semibold">
                  Seasonal Highlight • Served Fresh &amp; Warm
                </span>
                <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-normal text-[#4A2E1F]">
                  {seasonalItem.name}
                </h2>
              </div>

              <p className="text-xs sm:text-sm text-[#4A3428]/85 font-light leading-relaxed">
                {seasonalItem.description} Freshly baked upon ordering in our stone oven and crowned with Madagascar vanilla bean gelato.
              </p>

              <div className="bg-[#FAF6F0] p-3 rounded-xl border border-[#C9986E]/20 space-y-0.5">
                <p className="text-[10px] font-mono uppercase tracking-widest text-[#8A5C3C] font-semibold">
                  Pairing Suggestion:
                </p>
                <p className="text-xs text-[#4A3428] italic font-serif">
                  Best accompanied by our Smoked Vanilla Nitro Cold Brew or a double shot Saffron Cortado.
                </p>
              </div>

              <div className="flex items-center space-x-4 pt-1">
                <span className="font-serif text-2xl font-semibold text-[#8A5C3C]">{seasonalItem.price}</span>
                <button
                  onClick={() => onSelectItem(seasonalItem)}
                  className="bg-[#4A2E1F] hover:bg-[#8A5C3C] text-[#F8F4EE] px-5 py-2 rounded-full text-[11px] font-mono uppercase tracking-widest font-semibold transition-colors shadow-2xs cursor-pointer"
                >
                  Order Table Special
                </button>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative aspect-[16/10] sm:aspect-square rounded-2xl overflow-hidden shadow-md border border-[#C9986E]/30 group">
                <img
                  src={seasonalItem.image}
                  alt={seasonalItem.name}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. DESSERT SHOWCASE (Compact Grid) */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto mb-16">
        <div className="text-center max-w-xl mx-auto space-y-1.5 mb-8">
          <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-[#8A5C3C] font-semibold">
            The Sweet Finale
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl font-normal text-[#4A2E1F]">
            Artisanal Dessert Showcase
          </h2>
          <div className="w-10 h-[1px] bg-[#C9986E] mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {MENU_ITEMS.filter((i) => i.category === 'desserts').map((dessert) => (
            <div
              key={dessert.id}
              onClick={() => onSelectItem(dessert)}
              className="bg-[#FAF6F0] rounded-2xl p-4 border border-[#C9986E]/20 shadow-2xs hover:shadow-md transition-all duration-300 cursor-pointer group flex flex-row gap-4 items-center"
            >
              <div className="w-24 sm:w-28 h-24 sm:h-28 rounded-xl overflow-hidden bg-[#2B211B] shrink-0 border border-[#C9986E]/20">
                <img
                  src={dessert.image}
                  alt={dessert.name}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              <div className="space-y-1.5 w-full min-w-0">
                <div className="flex items-center justify-between border-b border-[#C9986E]/15 pb-1">
                  <h3 className="font-serif text-base font-medium text-[#4A2E1F] group-hover:text-[#8A5C3C] transition-colors truncate">
                    {dessert.name}
                  </h3>
                  <span className="font-serif text-base font-bold text-[#8A5C3C] shrink-0 ml-2">{dessert.price}</span>
                </div>
                <p className="text-xs text-[#4A3428]/80 font-light leading-snug line-clamp-2">
                  {dessert.description}
                </p>
                <div className="flex items-center justify-between text-[10px] font-mono text-[#8A5C3C]">
                  <span>{dessert.calories}</span>
                  <span className="font-semibold uppercase tracking-wider group-hover:translate-x-0.5 transition-transform inline-flex items-center space-x-1">
                    <span>Ingredients</span>
                    <ArrowRight className="w-3 h-3" />
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 8. RESERVE TABLE CTA */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="bg-[#2B211B] text-[#F8F4EE] rounded-3xl p-8 sm:p-12 text-center space-y-4 border border-[#C9986E]/40 shadow-xl relative overflow-hidden">
          <div className="relative z-10 max-w-xl mx-auto space-y-4">
            <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-[#C9986E]">
              Table Reservations &amp; Pre-Orders
            </span>
            <h2 className="font-serif text-2xl sm:text-4xl font-light text-[#F8F4EE]">
              Experience Moe’Z In Person
            </h2>
            <p className="text-xs text-[#F8F4EE]/80 font-light leading-relaxed">
              Reserve a quiet corner nook for chess, book a VIP booth in our PS5 lounge, or reserve a table for late-night chai in Jubilee Hills.
            </p>
            <div>
              <Link
                to="/reserve"
                className="inline-flex items-center space-x-2 bg-[#8A5C3C] hover:bg-[#C9986E] text-[#F8F4EE] px-6 py-3 rounded-full text-[11px] font-mono uppercase tracking-widest font-semibold transition-all shadow-md hover:shadow-lg cursor-pointer"
              >
                <span>Reserve Table &amp; Pre-Order</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#F8F4EE]" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </motion.div>
  );
};

