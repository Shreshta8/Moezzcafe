import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Sparkles, Heart, Flame, Shield, MapPin } from 'lucide-react';
import { HERO_ASSETS } from '../../data/mockData';

interface StoryModalProps {
  isOpen: boolean;
  onClose: () => void;
  onReserve: () => void;
}

export const StoryModal: React.FC<StoryModalProps> = ({ isOpen, onClose, onReserve }) => {
  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-[#4B352A]/40 backdrop-blur-md"
        />

        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full max-w-3xl max-h-[90vh] bg-[#F8F4EE] border border-[#E9DDCF] rounded-3xl shadow-2xl flex flex-col overflow-hidden my-auto z-10"
        >
          {/* Header Image Frame */}
          <div className="relative h-64 sm:h-72 overflow-hidden flex-shrink-0">
            <img
              src={HERO_ASSETS.aboutInterior}
              alt="Moe'Z Café Sanctuary"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#F8F4EE] via-[#F8F4EE]/50 to-transparent" />
            <button
              onClick={onClose}
              className="absolute top-4 right-4 p-2.5 text-[#4B352A] bg-[#F8F4EE]/80 backdrop-blur-md border border-[#E9DDCF] rounded-full hover:bg-[#F8F4EE] transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="absolute bottom-6 left-6 right-6">
              <span className="text-xs uppercase tracking-widest text-[#B68B5A] font-semibold bg-[#F5EFE7]/90 px-3 py-1 rounded-full border border-[#E9DDCF]">
                The Heritage & Vision
              </span>
              <h3 className="font-serif text-3xl sm:text-4xl text-[#4B352A] font-semibold mt-2">
                The Moe'Z Story
              </h3>
            </div>
          </div>

          {/* Body Content */}
          <div className="p-6 sm:p-8 overflow-y-auto space-y-6 text-[#4B352A] text-sm sm:text-base leading-relaxed">
            <div>
              <h4 className="font-serif text-xl text-[#B68B5A] font-semibold mb-2">
                "We didn't set out to build another café. We set out to build a sanctuary."
              </h4>
              <p className="text-[#8B6B52] leading-relaxed">
                Moe'Z Café was born out of a simple observation: modern city life rushes conversations. Coffee shops had turned into transaction lines, and lounges had grown noisy and detached.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-6">
              <div className="bg-[#F5EFE7] p-5 rounded-2xl border border-[#E9DDCF] space-y-2">
                <div className="flex items-center space-x-2 text-[#B68B5A]">
                  <Flame className="w-5 h-5" />
                  <span className="font-semibold text-sm text-[#4B352A]">Slow Dum Brewing</span>
                </div>
                <p className="text-xs text-[#8B6B52] leading-relaxed">
                  Our signature saffron Irani chai is cooked over low embers for 45 minutes, developing a thick caramelized crust and fragrant cardamom notes.
                </p>
              </div>

              <div className="bg-[#F5EFE7] p-5 rounded-2xl border border-[#E9DDCF] space-y-2">
                <div className="flex items-center space-x-2 text-[#B68B5A]">
                  <Sparkles className="w-5 h-5" />
                  <span className="font-semibold text-sm text-[#4B352A]">Tactile & Digital Play</span>
                </div>
                <p className="text-xs text-[#8B6B52] leading-relaxed">
                  Whether you crave a fierce Tekken 8 match in our soundproof PS5 lounge or a thoughtful game of chess, we nurture real human connection.
                </p>
              </div>
            </div>

            <div>
              <h5 className="font-serif text-lg text-[#4B352A] font-semibold mb-2">
                Our 3 Core Pillars
              </h5>
              <ul className="space-y-2 text-xs sm:text-sm text-[#8B6B52]">
                <li className="flex items-start space-x-2">
                  <span className="text-[#B68B5A] font-bold">1.</span>
                  <span><strong className="text-[#4B352A]">Sip with Intent:</strong> No synthetic syrups or shortcuts. Pure Kashmiri saffron, organic cardamom, and estate-direct coffee beans.</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-[#B68B5A] font-bold">2.</span>
                  <span><strong className="text-[#4B352A]">Play without Friction:</strong> Soundproof gaming booths, pristine PS5 consoles, and 100+ board games maintained with utmost care.</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-[#B68B5A] font-bold">3.</span>
                  <span><strong className="text-[#4B352A]">Connect Deeply:</strong> Warm ambient lighting, plush seating, and acoustic jazz engineered for late-night conversations.</span>
                </li>
              </ul>
            </div>

            <div className="bg-[#F5EFE7] p-5 rounded-2xl border border-[#E9DDCF] flex items-center justify-between">
              <div>
                <p className="text-xs text-[#B68B5A] font-semibold uppercase tracking-wider">Visit Us In Person</p>
                <p className="text-sm font-semibold text-[#4B352A] mt-0.5">Jubilee Hills Road No. 36, Hyderabad</p>
              </div>
              <button
                onClick={() => {
                  onClose();
                  onReserve();
                }}
                className="bg-[#B68B5A] text-[#F8F4EE] text-xs font-semibold py-2.5 px-5 rounded-full hover:bg-[#a27848] transition-colors shadow-sm"
              >
                Reserve Your Visit
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
