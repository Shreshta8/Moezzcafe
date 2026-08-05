import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle2, Info, X } from 'lucide-react';

interface ToastProps {
  message: string | null;
  type?: 'success' | 'info';
  onClose: () => void;
}

export const ToastNotification: React.FC<ToastProps> = ({ message, type = 'success', onClose }) => {
  return (
    <AnimatePresence>
      {message && (
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.95 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="fixed bottom-6 right-6 z-50 max-w-md"
        >
          <div className="bg-[#1a130f] border border-[#c9a96e]/40 text-[#f7f4ee] px-5 py-4 rounded-xl shadow-2xl backdrop-blur-xl flex items-center space-x-3.5">
            {type === 'success' ? (
              <CheckCircle2 className="w-5 h-5 text-[#c9a96e] flex-shrink-0" />
            ) : (
              <Info className="w-5 h-5 text-[#e5c178] flex-shrink-0" />
            )}
            <p className="text-sm font-medium tracking-wide flex-1 text-[#e6ded4] leading-relaxed">{message}</p>
            <button
              onClick={onClose}
              className="text-[#b8ac9e] hover:text-[#f7f4ee] p-1 rounded-md transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
