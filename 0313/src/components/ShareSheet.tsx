import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageCircle, Send, X } from 'lucide-react';
import { Language } from '../types';
import { UI_STRINGS } from '../constants';

interface ShareSheetProps {
  isOpen: boolean;
  onClose: () => void;
  language: Language;
}

export const ShareSheet: React.FC<ShareSheetProps> = ({ isOpen, onClose, language }) => {
  const t = UI_STRINGS[language];

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/40 z-[60]"
          />
          <motion.div
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed bottom-0 left-0 right-0 bg-[#F7F7F7] rounded-t-2xl z-[70] pb-safe"
          >
            <div className="p-6">
              <div className="grid grid-cols-2 gap-4 mb-6">
                <button className="flex flex-col items-center gap-2">
                  <div className="w-14 h-14 bg-white rounded-xl flex items-center justify-center shadow-sm">
                    <MessageCircle className="text-[#07C160]" size={28} />
                  </div>
                  <span className="text-xs text-gray-600">{t.sendToFriend}</span>
                </button>
                <button className="flex flex-col items-center gap-2">
                  <div className="w-14 h-14 bg-white rounded-xl flex items-center justify-center shadow-sm">
                    <Send className="text-[#07C160]" size={28} />
                  </div>
                  <span className="text-xs text-gray-600">{t.shareToMoments}</span>
                </button>
              </div>
              <button 
                onClick={onClose}
                className="w-full py-4 bg-white rounded-xl text-center font-medium text-gray-800 shadow-sm"
              >
                {t.cancel}
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
