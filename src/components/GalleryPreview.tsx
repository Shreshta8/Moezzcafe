import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Maximize2, Instagram } from 'lucide-react';
import { GALLERY_ITEMS } from '../data/mockData';
import { GalleryItem } from '../types';
import { MoezLogo } from './MoezLogo';

interface GalleryPreviewProps {
  onSelectItem: (item: GalleryItem) => void;
}

export const GalleryPreview: React.FC<GalleryPreviewProps> = ({ onSelectItem }) => {
  const [activeCategory, setActiveCategory] = useState<string>('All');

  const categories = ['All', 'Interiors', 'Chai & Food', 'Gaming & Vibes', 'Community'];

  const filteredItems = GALLERY_ITEMS.filter(
    (item) => activeCategory === 'All' || item.category === activeCategory
  );

  return (
    <section id="gallery" className="relative py-20 sm:py-28 bg-[#F8F4EE] border-t border-[#C9986E]/20">
      
      {/* Background Subtle Watermark */}
      <div className="absolute left-[-80px] top-1/2 -translate-y-1/2 opacity-[0.04] pointer-events-none">
        <MoezLogo size={550} variant="dark" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="space-y-3 max-w-xl">
            <div className="flex items-center space-x-3">
              <MoezLogo size={28} variant="dark" />
              <span className="text-xs uppercase tracking-[0.35em] text-[#C9986E] font-semibold font-mono">
                The Visual Journal
              </span>
            </div>
            <h2 className="font-serif text-3xl sm:text-5xl font-normal text-[#4A2E1F] tracking-tight leading-snug">
              Moments at <span className="italic text-[#8A5C3C] font-light">Moe'Z Café.</span>
            </h2>
            <p className="text-base sm:text-lg text-[#2B211B] font-light leading-relaxed">
              Golden hour lighting, steaming saffron brews, late-night gaming battles, and genuine smiles.
            </p>
          </div>

          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="self-start md:self-auto bg-[#F1E8DD] border border-[#C9986E]/30 text-[#4A2E1F] hover:text-[#8A5C3C] hover:border-[#8A5C3C] text-xs font-mono font-semibold uppercase tracking-widest py-3 px-6 rounded-full transition-all flex items-center space-x-2 shadow-xs cursor-pointer"
          >
            <Instagram className="w-4 h-4 text-[#8A5C3C]" />
            <span>@moezcafe.hyderabad</span>
          </a>
        </div>

        {/* Category Pills */}
        <div className="flex items-center space-x-2 overflow-x-auto pb-4 mb-10 scrollbar-none border-b border-[#C9986E]/25">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`py-2.5 px-5 rounded-full text-xs font-mono font-semibold tracking-wider uppercase transition-all duration-300 cursor-pointer ${
                activeCategory === cat
                  ? 'bg-[#8A5C3C] text-[#F8F4EE] shadow-md'
                  : 'bg-[#F1E8DD] text-[#4A2E1F] border border-[#C9986E]/30 hover:bg-[#8A5C3C]/10'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Editorial Photo Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredItems.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              onClick={() => onSelectItem(item)}
              className="group relative rounded-2xl overflow-hidden bg-[#4A2E1F] border border-[#C9986E]/30 hover:border-[#8A5C3C] cursor-pointer h-72 shadow-xs hover:shadow-xl transition-all duration-500"
            >
              <img
                src={item.image}
                alt={item.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 filter brightness-[1.01]"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#4A2E1F]/90 via-[#4A2E1F]/30 to-transparent opacity-85 group-hover:opacity-95 transition-opacity" />

              <div className="absolute top-3 right-3 p-2 rounded-full bg-[#F8F4EE]/90 text-[#4A2E1F] border border-[#C9986E]/30 opacity-0 group-hover:opacity-100 transition-opacity shadow-xs">
                <Maximize2 className="w-4 h-4 text-[#8A5C3C]" />
              </div>

              <div className="absolute bottom-4 left-4 right-4 space-y-1 text-white">
                <span className="text-[10px] uppercase tracking-widest text-[#C9986E] font-semibold block font-mono">
                  {item.category}
                </span>
                <h4 className="font-serif text-lg text-[#F8F4EE] font-normal line-clamp-1">
                  {item.title}
                </h4>
                <p className="text-xs text-[#F1E8DD]/90 line-clamp-1 font-light">
                  {item.caption}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

