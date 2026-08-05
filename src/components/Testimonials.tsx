import React from 'react';
import { motion } from 'motion/react';
import { Star, Quote } from 'lucide-react';
import { TESTIMONIALS } from '../data/mockData';
import { MoezLogo } from './MoezLogo';

export const Testimonials: React.FC = () => {
  return (
    <section className="relative py-20 sm:py-28 bg-[#F1E8DD] border-t border-[#C9986E]/20">
      
      {/* Background Subtle Watermark */}
      <div className="absolute right-[-80px] top-1/2 -translate-y-1/2 opacity-[0.04] pointer-events-none">
        <MoezLogo size={550} variant="dark" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="max-w-3xl mb-14 space-y-3">
          <div className="flex items-center space-x-3">
            <MoezLogo size={28} variant="dark" />
            <span className="text-xs uppercase tracking-[0.35em] text-[#C9986E] font-semibold font-mono">
              Guest Reflections
            </span>
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl font-normal text-[#4A2E1F] tracking-tight leading-snug">
            Voices from Our <span className="italic text-[#8A5C3C] font-light">Community.</span>
          </h2>
          <p className="text-base sm:text-lg text-[#2B211B] font-light leading-relaxed">
            Read what our regulars, creators, and gaming groups say about their evenings at Moe'Z.
          </p>
        </div>

        {/* Testimonials Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((t, idx) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.12 }}
              className="bg-[#F8F4EE] border border-[#C9986E]/30 p-8 rounded-2xl shadow-xs flex flex-col justify-between relative group hover:border-[#8A5C3C] transition-all duration-300"
            >
              <Quote className="w-8 h-8 text-[#C9986E]/25 absolute top-6 right-6" />

              <div className="space-y-4">
                <div className="flex items-center space-x-1 text-[#C9986E]">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-[#C9986E] text-[#C9986E]" />
                  ))}
                </div>

                <p className="text-sm sm:text-base text-[#2B211B] font-light italic leading-relaxed">
                  "{t.quote}"
                </p>
              </div>

              <div className="pt-6 mt-6 border-t border-[#C9986E]/20 flex items-center space-x-4">
                <img
                  src={t.avatar}
                  alt={t.author}
                  referrerPolicy="no-referrer"
                  className="w-12 h-12 rounded-full object-cover border border-[#C9986E]/30"
                />
                <div>
                  <h4 className="font-serif text-base text-[#4A2E1F] font-normal">{t.author}</h4>
                  <p className="text-xs text-[#8A5C3C] font-mono">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

