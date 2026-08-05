import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Sparkles, Flame, Check, Coffee } from 'lucide-react';
import { MenuItem } from '../../types';

interface ItemDetailModalProps {
  item: MenuItem | null;
  onClose: () => void;
  onReserve: () => void;
}

export const ItemDetailModal: React.FC<ItemDetailModalProps> = ({ item, onClose, onReserve }) => {
  if (!item) return null;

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
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full max-w-lg bg-[#F8F4EE] border border-[#E9DDCF] rounded-3xl shadow-2xl overflow-hidden my-auto z-10"
        >
          {/* Image Banner */}
          <div className="relative h-60 overflow-hidden">
            <img
              src={item.image}
              alt={item.name}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#F8F4EE] via-transparent to-black/20" />
            <button
              onClick={onClose}
              className="absolute top-4 right-4 p-2 text-[#4B352A] bg-[#F8F4EE]/80 border border-[#E9DDCF] rounded-full hover:bg-[#F8F4EE] transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            {item.isSignature && (
              <span className="absolute top-4 left-4 bg-[#B68B5A] text-[#F8F4EE] text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full shadow-md flex items-center space-x-1">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Chef's Signature</span>
              </span>
            )}

            <div className="absolute bottom-4 left-6 right-6 flex justify-between items-end">
              <div>
                <span className="text-[10px] uppercase tracking-widest text-[#B68B5A] font-semibold">
                  Moe'Z Creation
                </span>
                <h3 className="font-serif text-2xl text-[#4B352A] font-semibold">{item.name}</h3>
              </div>
              <span className="font-mono text-xl font-bold text-[#B68B5A] bg-[#F5EFE7]/90 px-3 py-1 rounded-xl border border-[#E9DDCF]">
                {item.price}
              </span>
            </div>
          </div>

          {/* Body */}
          <div className="p-6 space-y-5 text-sm text-[#4B352A]">
            <p className="text-[#8B6B52] leading-relaxed">{item.description}</p>

            {item.ingredients && item.ingredients.length > 0 && (
              <div>
                <h5 className="text-xs font-semibold uppercase tracking-wider text-[#B68B5A] mb-2 flex items-center space-x-1.5">
                  <Coffee className="w-4 h-4" />
                  <span>Key Ingredients & Spice Blend</span>
                </h5>
                <div className="flex flex-wrap gap-1.5">
                  {item.ingredients.map((ing, idx) => (
                    <span
                      key={idx}
                      className="text-xs bg-[#F5EFE7] text-[#4B352A] border border-[#E9DDCF] px-2.5 py-1 rounded-lg"
                    >
                      {ing}
                    </span>
                  ))}
                </div>
              </div>
            )}

            <div className="grid grid-cols-2 gap-3 pt-2">
              <div className="bg-[#F5EFE7] p-3 rounded-xl border border-[#E9DDCF] text-center">
                <span className="block text-[10px] uppercase text-[#8B6B52]">Energy Value</span>
                <span className="text-xs font-semibold text-[#B68B5A]">{item.calories || '150 kcal'}</span>
              </div>
              <div className="bg-[#F5EFE7] p-3 rounded-xl border border-[#E9DDCF] text-center">
                <span className="block text-[10px] uppercase text-[#8B6B52]">Craft Method</span>
                <span className="text-xs font-semibold text-[#B68B5A]">Slow Batch Artisanal</span>
              </div>
            </div>

            <div className="pt-2 flex items-center justify-between gap-3">
              <button
                onClick={onClose}
                className="w-full bg-[#E9DDCF] text-[#4B352A] text-xs font-semibold py-3 rounded-full hover:bg-[#D8C4AE] transition-colors"
              >
                Close Details
              </button>
              <button
                onClick={() => {
                  onClose();
                  onReserve();
                }}
                className="w-full bg-[#B68B5A] text-[#F8F4EE] text-xs font-semibold py-3 rounded-full hover:bg-[#a27848] transition-colors shadow-sm"
              >
                Reserve Table
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
