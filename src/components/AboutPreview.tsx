import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Star } from 'lucide-react';
import { HERO_ASSETS } from '../data/mockData';
import { MoezLogo } from './MoezLogo';

interface AboutPreviewProps {
  onOpenStory: () => void;
}

export const AboutPreview: React.FC<AboutPreviewProps> = ({ onOpenStory }) => {
  return (
    <section id="about" className="relative py-20 sm:py-28 bg-[#F1E8DD] overflow-hidden border-t border-[#C9986E]/20">
      
      {/* Background Subtle Watermark Logo */}
      <div className="absolute right-[-80px] top-1/2 -translate-y-1/2 opacity-[0.06] pointer-events-none">
        <MoezLogo size={500} variant="dark" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Short Story & Editorial Philosophy */}
          <div className="lg:col-span-6 space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <span className="text-xs uppercase tracking-[0.35em] text-[#C9986E] font-semibold block mb-3 font-mono">
                The Heritage &amp; Philosophy
              </span>
              <h2 className="font-serif text-3xl sm:text-5xl font-normal text-[#4A2E1F] tracking-tight leading-snug">
                Crafted for Connection, <br />
                <span className="italic text-[#8A5C3C] font-light">Brewed with Intention.</span>
              </h2>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="text-base sm:text-lg text-[#2B211B] font-light leading-relaxed"
            >
              Moe'Z Café was born out of a simple longing: to slow down the relentless rush of modern life with authentic, slow-simmered Kashmiri saffron chai and hand-selected estate coffees.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="text-base sm:text-lg text-[#2B211B] font-light leading-relaxed"
            >
              Set inside a sunlit architectural sanctuary in Jubilee Hills, we bring together artisanal comfort culinary creations, dedicated tabletop gaming nooks, and a warm community that turns strangers into regulars.
            </motion.p>

            {/* Subtle Metrics */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="grid grid-cols-3 gap-6 pt-6 border-t border-[#C9986E]/30"
            >
              <div>
                <span className="font-serif text-2xl sm:text-3xl font-medium text-[#8A5C3C] block">15,000+</span>
                <span className="text-[11px] text-[#4A2E1F] uppercase tracking-wider block mt-1 font-mono">Chai Brews</span>
              </div>
              <div>
                <span className="font-serif text-2xl sm:text-3xl font-medium text-[#8A5C3C] block">4.9 ★</span>
                <span className="text-[11px] text-[#4A2E1F] uppercase tracking-wider block mt-1 font-mono">1.2k+ Reviews</span>
              </div>
              <div>
                <span className="font-serif text-2xl sm:text-3xl font-medium text-[#8A5C3C] block">100+</span>
                <span className="text-[11px] text-[#4A2E1F] uppercase tracking-wider block mt-1 font-mono">Board Games</span>
              </div>
            </motion.div>

            {/* Read Story Action Button */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.4 }}
              className="pt-2"
            >
              <button
                onClick={onOpenStory}
                className="inline-flex items-center space-x-3 bg-[#8A5C3C] hover:bg-[#4A2E1F] text-[#F8F4EE] px-7 py-3.5 rounded-full text-xs font-mono font-semibold uppercase tracking-widest transition-all duration-300 shadow-sm"
              >
                <span>Read Full Story</span>
                <ArrowRight className="w-4 h-4 text-[#C9986E]" />
              </button>
            </motion.div>
          </div>

          {/* Right Column: Large Lifestyle Café Photograph */}
          <div className="lg:col-span-6 relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative rounded-2xl overflow-hidden shadow-xl border border-[#C9986E]/30 group bg-[#F8F4EE]"
            >
              <img
                src={HERO_ASSETS.aboutInterior}
                alt="Moe'Z Sunlit Lifestyle Café Interior"
                referrerPolicy="no-referrer"
                className="w-full h-[450px] sm:h-[540px] object-cover group-hover:scale-105 transition-transform duration-700 filter brightness-[1.01]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#4A2E1F]/50 via-transparent to-transparent" />
              
              <div className="absolute bottom-6 left-6 right-6 p-4 rounded-xl bg-[#F8F4EE]/95 backdrop-blur-md border border-[#C9986E]/30 flex items-center justify-between shadow-md">
                <div>
                  <span className="text-[10px] uppercase tracking-widest text-[#8A5C3C] font-semibold block font-mono">
                    Sunlit Sanctuary
                  </span>
                  <span className="font-serif text-sm text-[#4A2E1F] font-medium">
                    Architectural Indoor &amp; Terrace Seating
                  </span>
                </div>
                <div className="w-9 h-9 rounded-full bg-[#F1E8DD] flex items-center justify-center border border-[#C9986E]/30">
                  <Star className="w-4 h-4 fill-[#C9986E] text-[#C9986E]" />
                </div>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
};

