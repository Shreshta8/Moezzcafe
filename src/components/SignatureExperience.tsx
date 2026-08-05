import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { EXPERIENCES } from '../data/mockData';
import { ExperienceItem, ReservationType } from '../types';
import { MoezLogo } from './MoezLogo';

interface SignatureExperienceProps {
  onOpenReservation: (type?: ReservationType) => void;
  onOpenMenu: () => void;
  onOpenStory: () => void;
}

export const SignatureExperience: React.FC<SignatureExperienceProps> = ({
  onOpenReservation,
  onOpenMenu,
  onOpenStory,
}) => {
  const handleCardAction = (exp: ExperienceItem) => {
    switch (exp.actionType) {
      case 'gaming':
        onOpenReservation('gaming');
        break;
      case 'menu':
        onOpenMenu();
        break;
      case 'story':
        onOpenStory();
        break;
      case 'catering':
        onOpenReservation('catering');
        break;
      case 'reserve':
      default:
        onOpenReservation('table');
        break;
    }
  };

  return (
    <section id="experience" className="relative py-20 sm:py-28 bg-[#F8F4EE] border-t border-[#C9986E]/20">
      
      {/* Background Watermark Accent */}
      <div className="absolute left-[-100px] bottom-12 opacity-[0.04] pointer-events-none">
        <MoezLogo size={550} variant="dark" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-14 space-y-3">
          <div className="flex items-center space-x-3">
            <MoezLogo size={28} variant="dark" />
            <span className="text-xs uppercase tracking-[0.35em] text-[#C9986E] font-semibold font-mono">
              The Moe'Z Experience
            </span>
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl font-normal text-[#4A2E1F] tracking-tight leading-snug">
            Six Pillars of an <br />
            <span className="italic text-[#8A5C3C] font-light">Unforgettable Evening.</span>
          </h2>
          <p className="text-base sm:text-lg text-[#2B211B] font-light leading-relaxed">
            Moe'Z is designed as a multi-dimensional sanctuary where culinary craftsmanship meets warm social connection.
          </p>
        </div>

        {/* Experience Editorial Blocks */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10">
          {EXPERIENCES.map((exp, index) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              onClick={() => handleCardAction(exp)}
              className="group cursor-pointer bg-[#F1E8DD]/80 hover:bg-[#F1E8DD] rounded-2xl overflow-hidden border border-[#C9986E]/30 hover:border-[#8A5C3C] shadow-xs hover:shadow-xl transition-all duration-500 flex flex-col justify-between"
            >
              <div>
                {/* Image Frame */}
                <div className="relative h-60 overflow-hidden bg-[#4A2E1F]">
                  <img
                    src={exp.image}
                    alt={exp.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 filter brightness-[1.02]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#F1E8DD] via-transparent to-transparent opacity-90" />
                  
                  {exp.badge && (
                    <span className="absolute top-4 left-4 bg-[#F8F4EE]/95 border border-[#C9986E]/40 text-[#4A2E1F] text-[10px] font-semibold uppercase tracking-widest px-3 py-1 rounded-full backdrop-blur-md shadow-xs font-mono">
                      {exp.badge}
                    </span>
                  )}
                </div>

                {/* Editorial Body */}
                <div className="p-6 space-y-3">
                  <h3 className="font-serif text-2xl text-[#4A2E1F] font-normal group-hover:text-[#8A5C3C] transition-colors leading-snug">
                    {exp.title}
                  </h3>
                  <p className="text-xs text-[#8A5C3C] font-semibold tracking-wide font-mono">
                    {exp.subtitle}
                  </p>
                  <p className="text-sm text-[#2B211B] font-light leading-relaxed pt-1">
                    {exp.description}
                  </p>
                </div>
              </div>

              {/* Action Link */}
              <div className="px-6 pb-6 pt-2">
                <div className="flex items-center space-x-2 text-xs font-mono font-semibold uppercase tracking-widest text-[#8A5C3C] group-hover:text-[#4A2E1F] transition-colors">
                  <span>{exp.ctaText}</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform text-[#C9986E]" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

