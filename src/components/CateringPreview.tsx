import React from 'react';
import { motion } from 'motion/react';
import { CheckCircle, ArrowRight } from 'lucide-react';
import { CATERING_PACKAGES } from '../data/mockData';
import { ReservationType } from '../types';
import { MoezLogo } from './MoezLogo';

interface CateringPreviewProps {
  onOpenReservation: (type?: ReservationType) => void;
}

export const CateringPreview: React.FC<CateringPreviewProps> = ({ onOpenReservation }) => {
  return (
    <section id="catering" className="relative py-20 sm:py-28 bg-[#F1E8DD] border-t border-[#C9986E]/20">
      
      {/* Background Watermark */}
      <div className="absolute right-[-100px] top-1/2 -translate-y-1/2 opacity-[0.04] pointer-events-none">
        <MoezLogo size={550} variant="dark" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="max-w-3xl mb-14 space-y-3">
          <div className="flex items-center space-x-3">
            <MoezLogo size={28} variant="dark" />
            <span className="text-xs uppercase tracking-[0.35em] text-[#C9986E] font-semibold font-mono">
              Private Celebrations &amp; Gatherings
            </span>
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl font-normal text-[#4A2E1F] tracking-tight leading-snug">
            Unforgettable Events, Infused with <br />
            <span className="italic text-[#8A5C3C] font-light">Flavor &amp; Warmth.</span>
          </h2>
          <p className="text-base sm:text-lg text-[#2B211B] font-light leading-relaxed">
            Host your milestone birthday, corporate team unwind, or private game tournament in an atmosphere designed to impress.
          </p>
        </div>

        {/* Packages Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 sm:gap-10">
          {CATERING_PACKAGES.map((pkg, idx) => (
            <motion.div
              key={pkg.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              className="bg-[#F8F4EE] border border-[#C9986E]/30 hover:border-[#8A5C3C] rounded-2xl overflow-hidden shadow-xs hover:shadow-xl transition-all duration-500 flex flex-col justify-between"
            >
              <div>
                <div className="relative h-56 overflow-hidden bg-[#4A2E1F]">
                  <img
                    src={pkg.image}
                    alt={pkg.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover filter brightness-[1.01]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#F8F4EE] via-transparent to-transparent opacity-80" />
                  <span className="absolute top-4 left-4 bg-[#F8F4EE]/95 border border-[#C9986E]/40 text-[#4A2E1F] text-[10px] font-semibold uppercase tracking-widest px-3 py-1 rounded-full backdrop-blur-md shadow-xs font-mono">
                    {pkg.guestRange}
                  </span>
                </div>

                <div className="p-7 space-y-4">
                  <div>
                    <h3 className="font-serif text-2xl text-[#4A2E1F] font-normal leading-snug">
                      {pkg.name}
                    </h3>
                    <p className="text-xs text-[#8A5C3C] font-semibold mt-1 font-mono">
                      {pkg.tagline}
                    </p>
                  </div>

                  <div className="pt-2 border-t border-[#C9986E]/20 space-y-2.5">
                    {pkg.highlights.map((item, index) => (
                      <div key={index} className="flex items-start space-x-2 text-xs text-[#2B211B]">
                        <CheckCircle className="w-3.5 h-3.5 text-[#8A5C3C] flex-shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="p-7 pt-0 space-y-3">
                <div className="flex items-center justify-between text-xs pt-3 border-t border-[#C9986E]/20">
                  <span className="text-[#2B211B] font-mono">Investment</span>
                  <span className="font-mono text-sm font-bold text-[#8A5C3C]">{pkg.pricePerPerson}</span>
                </div>

                <button
                  onClick={() => onOpenReservation('catering')}
                  className="w-full py-3.5 rounded-full bg-[#F1E8DD] border border-[#C9986E]/30 text-[#4A2E1F] hover:bg-[#8A5C3C] hover:text-[#F8F4EE] text-xs font-mono font-semibold uppercase tracking-widest transition-all duration-300 flex items-center justify-center space-x-2 shadow-xs cursor-pointer group"
                >
                  <span>Book Event</span>
                  <ArrowRight className="w-4 h-4 text-[#C9986E] group-hover:text-[#F8F4EE]" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Custom Enquiry Banner */}
        <div className="mt-16 bg-[#F8F4EE] border border-[#C9986E]/30 p-8 sm:p-10 rounded-2xl flex flex-col md:flex-row items-center justify-between gap-6 shadow-sm relative overflow-hidden">
          <div className="space-y-2 text-center md:text-left">
            <span className="text-xs uppercase tracking-widest text-[#8A5C3C] font-semibold font-mono">
              Bespoke Event Styling
            </span>
            <h3 className="font-serif text-2xl sm:text-3xl text-[#4A2E1F] font-normal">
              Need a Custom Menu or Full Sanctuary Buyout?
            </h3>
            <p className="text-sm text-[#2B211B] font-light max-w-xl leading-relaxed">
              Our event coordinators will tailor live chai bars, artisanal dessert spreads, and PS5 gaming tournaments for your exact group size.
            </p>
          </div>

          <button
            onClick={() => onOpenReservation('catering')}
            className="bg-[#8A5C3C] hover:bg-[#4A2E1F] text-[#F8F4EE] text-xs font-mono font-semibold uppercase tracking-widest py-4 px-8 rounded-full transition-colors whitespace-nowrap shadow-sm cursor-pointer"
          >
            Request Consultation
          </button>
        </div>

      </div>
    </section>
  );
};

