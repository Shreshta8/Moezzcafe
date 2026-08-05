import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Eye, Sparkles } from 'lucide-react';
import { MENU_ITEMS } from '../data/mockData';
import { MenuItem } from '../types';
import { MoezLogo } from './MoezLogo';

interface MenuPreviewProps {
  onOpenMenu: () => void;
  onSelectItem: (item: MenuItem) => void;
}

export const MenuPreview: React.FC<MenuPreviewProps> = ({ onOpenMenu, onSelectItem }) => {
  const [activeTab, setActiveTab] = useState<'all' | 'chai' | 'food' | 'desserts'>('all');

  const categories = [
    { id: 'all', label: 'All Signature Bakes & Brews' },
    { id: 'chai', label: 'Chai & Artisanal Coffee' },
    { id: 'food', label: 'Gourmet Comfort Food' },
    { id: 'desserts', label: 'Decadent Desserts' },
  ];

  const filteredItems = MENU_ITEMS.filter((item) => {
    if (activeTab === 'all') return true;
    if (activeTab === 'chai') return item.category === 'chai' || item.category === 'coffee';
    return item.category === activeTab;
  });

  return (
    <section id="menu" className="relative py-20 sm:py-28 bg-[#F1E8DD] border-t border-[#C9986E]/20">
      
      {/* Background Watermark */}
      <div className="absolute right-[-120px] top-24 opacity-[0.04] pointer-events-none">
        <MoezLogo size={600} variant="dark" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 sm:mb-16 gap-6">
          <div className="space-y-3 max-w-xl">
            <div className="flex items-center space-x-3">
              <MoezLogo size={28} variant="dark" />
              <span className="text-xs uppercase tracking-[0.35em] text-[#C9986E] font-semibold font-mono">
                The Culinary Highlight
              </span>
            </div>
            <h2 className="font-serif text-3xl sm:text-5xl font-normal text-[#4A2E1F] tracking-tight leading-snug">
              Savor the <span className="italic text-[#8A5C3C] font-light">Artisanal Craft.</span>
            </h2>
            <p className="text-base sm:text-lg text-[#2B211B] font-light leading-relaxed">
              Every creation is prepared with single-estate teas, organic ingredients, slow-caramelized spices, and authentic culinary passion.
            </p>
          </div>

          <button
            onClick={onOpenMenu}
            className="self-start md:self-auto bg-[#8A5C3C] hover:bg-[#4A2E1F] text-[#F8F4EE] text-xs font-mono font-semibold uppercase tracking-widest py-4 px-7 rounded-full transition-all flex items-center space-x-2.5 shadow-sm hover:shadow-md cursor-pointer"
          >
            <span>View Full Menu</span>
            <ArrowRight className="w-4 h-4 text-[#C9986E]" />
          </button>
        </div>

        {/* Category Filter Pills */}
        <div className="flex items-center space-x-3 overflow-x-auto pb-4 mb-12 border-b border-[#C9986E]/25 scrollbar-none">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveTab(cat.id as any)}
              className={`py-3 px-6 rounded-full text-xs uppercase tracking-widest font-semibold whitespace-nowrap transition-all duration-300 font-mono cursor-pointer ${
                activeTab === cat.id
                  ? 'bg-[#8A5C3C] text-[#F8F4EE] shadow-md'
                  : 'bg-[#F8F4EE] text-[#4A2E1F] hover:bg-[#8A5C3C]/10 hover:text-[#8A5C3C] border border-[#C9986E]/30'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Editorial Food Showcase Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10">
          {filteredItems.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              onClick={() => onSelectItem(item)}
              className="group bg-[#F8F4EE] border border-[#C9986E]/30 hover:border-[#8A5C3C] rounded-2xl overflow-hidden shadow-xs hover:shadow-xl transition-all duration-500 cursor-pointer flex flex-col justify-between"
            >
              <div>
                {/* Large Close-up Editorial Food Photography Frame */}
                <div className="relative h-64 sm:h-72 overflow-hidden bg-[#4A2E1F]">
                  <img
                    src={item.image}
                    alt={item.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 filter brightness-[1.01] contrast-[1.02]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#F8F4EE] via-transparent to-transparent opacity-70" />
                  
                  {item.isSignature && (
                    <span className="absolute top-4 left-4 bg-[#8A5C3C] text-[#F8F4EE] text-[10px] font-bold tracking-widest uppercase px-3 py-1 rounded-full shadow-md font-mono flex items-center space-x-1">
                      <Sparkles className="w-3 h-3 text-[#C9986E]" />
                      <span>Signature</span>
                    </span>
                  )}
                  
                  <span className="absolute top-4 right-4 bg-[#F8F4EE]/95 backdrop-blur-md text-[#4A2E1F] font-mono text-xs font-bold px-3.5 py-1.5 rounded-full border border-[#C9986E]/30 shadow-xs">
                    {item.price}
                  </span>
                </div>

                {/* Details */}
                <div className="p-6 space-y-3">
                  <h3 className="font-serif text-2xl text-[#4A2E1F] font-normal group-hover:text-[#8A5C3C] transition-colors leading-snug">
                    {item.name}
                  </h3>

                  <p className="text-xs sm:text-sm text-[#2B211B] font-light leading-relaxed line-clamp-3">
                    {item.description}
                  </p>
                </div>
              </div>

              {/* Card Footer */}
              <div className="p-6 pt-0 border-t border-[#C9986E]/20 flex items-center justify-between mt-2">
                <div className="flex flex-wrap gap-1.5 pt-3">
                  {item.tags.map((t, i) => (
                    <span
                      key={i}
                      className="text-[10px] bg-[#F1E8DD] text-[#4A2E1F] px-2.5 py-0.5 rounded-full font-medium font-mono border border-[#C9986E]/20"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <span className="text-xs text-[#8A5C3C] font-mono font-semibold tracking-wider uppercase group-hover:translate-x-1 transition-transform flex items-center space-x-1 pt-3">
                  <span>View</span>
                  <Eye className="w-3.5 h-3.5 ml-1 text-[#C9986E]" />
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom Banner */}
        <div className="mt-16 text-center bg-[#F8F4EE] border border-[#C9986E]/30 p-8 sm:p-10 rounded-2xl max-w-3xl mx-auto space-y-4 shadow-sm relative overflow-hidden">
          <div className="absolute right-[-40px] top-[-40px] opacity-[0.08] pointer-events-none">
            <MoezLogo size={200} variant="dark" />
          </div>
          <h4 className="font-serif text-2xl sm:text-3xl text-[#4A2E1F] font-normal">
            Craving Something Special?
          </h4>
          <p className="text-sm text-[#2B211B] font-light max-w-lg mx-auto leading-relaxed">
            Browse our full catalogue including Iranian baklava delicacies, single-origin hand-drip coffees, artisanal milkshakes, and fusion gourmet snacks.
          </p>
          <button
            onClick={onOpenMenu}
            className="bg-[#8A5C3C] hover:bg-[#4A2E1F] text-[#F8F4EE] text-xs font-mono font-semibold uppercase tracking-widest py-3.5 px-8 rounded-full transition-colors shadow-sm cursor-pointer"
          >
            Explore Full Menu &amp; Specials
          </button>
        </div>

      </div>
    </section>
  );
};

