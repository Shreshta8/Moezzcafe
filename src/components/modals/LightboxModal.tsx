import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { GalleryItem } from '../../types';

interface LightboxModalProps {
  item: GalleryItem | null;
  items: GalleryItem[];
  onClose: () => void;
  onSelect: (item: GalleryItem) => void;
}

export const LightboxModal: React.FC<LightboxModalProps> = ({ item, items, onClose, onSelect }) => {
  if (!item) return null;

  const currentIndex = items.findIndex((i) => i.id === item.id);

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    const prevIndex = (currentIndex - 1 + items.length) % items.length;
    onSelect(items[prevIndex]);
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    const nextIndex = (currentIndex + 1) % items.length;
    onSelect(items[nextIndex]);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8 bg-[#4B352A]/50 backdrop-blur-xl">
        <button
          onClick={onClose}
          className="absolute top-6 right-6 z-20 p-3 text-[#4B352A] bg-[#F8F4EE]/90 border border-[#E9DDCF] rounded-full hover:bg-[#F8F4EE] transition-colors shadow-lg"
        >
          <X className="w-6 h-6" />
        </button>

        {/* Navigation Arrows */}
        {items.length > 1 && (
          <>
            <button
              onClick={handlePrev}
              className="absolute left-4 sm:left-8 z-20 p-3 text-[#4B352A] bg-[#F8F4EE]/90 border border-[#E9DDCF] rounded-full hover:bg-[#F8F4EE] transition-colors shadow-lg"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button
              onClick={handleNext}
              className="absolute right-4 sm:right-8 z-20 p-3 text-[#4B352A] bg-[#F8F4EE]/90 border border-[#E9DDCF] rounded-full hover:bg-[#F8F4EE] transition-colors shadow-lg"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </>
        )}

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.9 }}
          transition={{ duration: 0.3 }}
          className="relative max-w-4xl w-full max-h-[85vh] flex flex-col items-center justify-center"
        >
          <div className="relative rounded-2xl overflow-hidden border border-[#E9DDCF] max-h-[70vh] shadow-2xl bg-[#F8F4EE]">
            <img
              src={item.image}
              alt={item.title}
              referrerPolicy="no-referrer"
              className="w-full h-full object-contain max-h-[70vh]"
            />
          </div>

          <div className="mt-4 text-center space-y-1 bg-[#F8F4EE]/95 px-6 py-3 rounded-2xl border border-[#E9DDCF] max-w-lg shadow-lg">
            <span className="text-[10px] uppercase tracking-widest text-[#B68B5A] font-semibold">
              {item.category}
            </span>
            <h4 className="font-serif text-xl text-[#4B352A] font-semibold">{item.title}</h4>
            <p className="text-xs text-[#8B6B52]">{item.caption}</p>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
