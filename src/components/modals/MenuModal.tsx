import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Search, Sparkles, Filter, Info, Flame, Eye } from 'lucide-react';
import { MENU_ITEMS } from '../../data/mockData';
import { MenuItem } from '../../types';

interface MenuModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectItem: (item: MenuItem) => void;
  onReserve: () => void;
}

export const MenuModal: React.FC<MenuModalProps> = ({
  isOpen,
  onClose,
  onSelectItem,
  onReserve,
}) => {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [signatureOnly, setSignatureOnly] = useState<boolean>(false);

  if (!isOpen) return null;

  const categories = [
    { id: 'all', label: 'All Creations' },
    { id: 'chai', label: 'Signature Chai' },
    { id: 'coffee', label: 'Coffee & Cold Brew' },
    { id: 'food', label: 'Comfort Gourmet' },
    { id: 'desserts', label: 'Decadent Desserts' },
  ];

  const filteredItems = MENU_ITEMS.filter((item) => {
    const matchesCategory = activeCategory === 'all' || item.category === activeCategory;
    const matchesSearch =
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesSignature = !signatureOnly || item.isSignature;
    return matchesCategory && matchesSearch && matchesSignature;
  });

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-[#4B352A]/40 backdrop-blur-md"
        />

        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 20 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full max-w-5xl max-h-[90vh] bg-[#F8F4EE] border border-[#E9DDCF] rounded-3xl shadow-2xl flex flex-col overflow-hidden my-auto z-10"
        >
          {/* Header */}
          <div className="flex items-center justify-between px-6 py-5 border-b border-[#E9DDCF] bg-[#F5EFE7]">
            <div>
              <span className="text-xs uppercase tracking-widest text-[#B68B5A] font-semibold">
                Moe'Z Culinary Catalogue
              </span>
              <h3 className="font-serif text-2xl text-[#4B352A] font-semibold mt-0.5">
                Full Menu & Artisanal Brews
              </h3>
            </div>
            <button
              onClick={onClose}
              className="p-2 text-[#8B6B52] hover:text-[#4B352A] bg-[#E9DDCF]/40 rounded-full hover:bg-[#E9DDCF] transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Filter Bar */}
          <div className="p-4 sm:p-6 bg-[#F5EFE7] border-b border-[#E9DDCF] space-y-4">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              {/* Search Box */}
              <div className="relative w-full sm:w-80">
                <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#B68B5A]" />
                <input
                  type="text"
                  placeholder="Search chai, coffee, brioche..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-[#F8F4EE] border border-[#E9DDCF] rounded-xl pl-10 pr-4 py-2.5 text-xs sm:text-sm text-[#4B352A] placeholder-[#8B6B52]/60 focus:outline-none focus:border-[#B68B5A]"
                />
              </div>

              {/* Signature Filter Toggle */}
              <button
                onClick={() => setSignatureOnly(!signatureOnly)}
                className={`py-2 px-4 rounded-xl text-xs font-medium border transition-all flex items-center space-x-2 ${
                  signatureOnly
                    ? 'bg-[#B68B5A] border-[#B68B5A] text-[#F8F4EE]'
                    : 'bg-[#F8F4EE] border-[#E9DDCF] text-[#8B6B52] hover:border-[#B68B5A]'
                }`}
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Chef's Signatures Only</span>
              </button>
            </div>

            {/* Category Pills */}
            <div className="flex items-center space-x-2 overflow-x-auto pb-1 scrollbar-none">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`py-2 px-4 rounded-full text-xs font-medium whitespace-nowrap transition-all ${
                    activeCategory === cat.id
                      ? 'bg-[#B68B5A] text-[#F8F4EE] font-semibold shadow-sm'
                      : 'bg-[#F8F4EE] text-[#8B6B52] border border-[#E9DDCF] hover:text-[#4B352A]'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>

          {/* Menu Items Grid */}
          <div className="p-6 overflow-y-auto flex-1 grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredItems.map((item) => (
              <div
                key={item.id}
                onClick={() => onSelectItem(item)}
                className="group bg-[#F5EFE7] border border-[#E9DDCF] hover:border-[#B68B5A]/50 rounded-2xl p-4 flex space-x-4 transition-all duration-300 hover:shadow-md cursor-pointer"
              >
                <div className="relative w-28 h-28 sm:w-32 sm:h-32 rounded-xl overflow-hidden flex-shrink-0">
                  <img
                    src={item.image}
                    alt={item.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  {item.isSignature && (
                    <span className="absolute top-2 left-2 bg-[#B68B5A] text-[#F8F4EE] text-[10px] font-bold tracking-wider uppercase px-2 py-0.5 rounded-full shadow-sm">
                      Signature
                    </span>
                  )}
                </div>

                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <h4 className="font-serif text-lg text-[#4B352A] font-semibold group-hover:text-[#B68B5A] transition-colors line-clamp-1">
                        {item.name}
                      </h4>
                      <span className="text-sm font-semibold text-[#B68B5A] font-mono whitespace-nowrap">
                        {item.price}
                      </span>
                    </div>

                    <p className="text-xs text-[#8B6B52] line-clamp-2 mt-1.5 leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  <div className="pt-2 flex items-center justify-between">
                    <div className="flex flex-wrap gap-1">
                      {item.tags.slice(0, 2).map((t, idx) => (
                        <span
                          key={idx}
                          className="text-[10px] bg-[#F8F4EE] text-[#B68B5A] px-2 py-0.5 rounded-md border border-[#E9DDCF]"
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                    <span className="text-xs text-[#B68B5A] group-hover:translate-x-1 transition-transform flex items-center">
                      Details <Eye className="w-3.5 h-3.5 ml-1" />
                    </span>
                  </div>
                </div>
              </div>
            ))}

            {filteredItems.length === 0 && (
              <div className="col-span-full text-center py-12 space-y-3">
                <p className="text-base text-[#8B6B52]">No items match your search criteria.</p>
                <button
                  onClick={() => {
                    setActiveCategory('all');
                    setSearchQuery('');
                    setSignatureOnly(false);
                  }}
                  className="text-xs text-[#B68B5A] underline hover:text-[#a27848]"
                >
                  Reset all menu filters
                </button>
              </div>
            )}
          </div>

          {/* Footer Bar */}
          <div className="p-4 sm:p-5 bg-[#F5EFE7] border-t border-[#E9DDCF] flex flex-col sm:flex-row items-center justify-between gap-3">
            <p className="text-xs text-[#8B6B52] text-center sm:text-left">
              * Taxes additional. Please inform our host of any food allergies.
            </p>
            <button
              onClick={() => {
                onClose();
                onReserve();
              }}
              className="bg-[#B68B5A] text-[#F8F4EE] text-xs font-semibold py-2.5 px-6 rounded-full hover:bg-[#a27848] transition-colors shadow-sm"
            >
              Reserve Table for Dining
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
