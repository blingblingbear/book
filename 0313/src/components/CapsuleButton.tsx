import React from 'react';

interface CapsuleButtonProps {
  onMore: () => void;
  onClose?: () => void;
}

export const CapsuleButton: React.FC<CapsuleButtonProps> = ({ onMore, onClose }) => {
  return (
    <div className="fixed top-4 right-4 z-50 flex items-center bg-white/80 backdrop-blur-md border border-gray-200 rounded-full h-8 px-2 shadow-sm">
      <button 
        onClick={onMore}
        className="p-1 hover:bg-gray-100 rounded-full transition-colors"
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="1" />
          <circle cx="19" cy="12" r="1" />
          <circle cx="5" cy="12" r="1" />
        </svg>
      </button>
      <div className="w-[1px] h-4 bg-gray-200 mx-1" />
      <button 
        onClick={onClose}
        className="p-1 hover:bg-gray-100 rounded-full transition-colors"
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10" />
          <line x1="15" y1="9" x2="9" y2="15" />
          <line x1="9" y1="9" x2="15" y2="15" />
        </svg>
      </button>
    </div>
  );
};
