import React from 'react';
import { Home, History, Settings } from 'lucide-react';
import { Language } from '../types';
import { UI_STRINGS } from '../constants';

interface TabBarProps {
  activeTab: 'home' | 'history' | 'settings';
  setActiveTab: (tab: 'home' | 'history' | 'settings') => void;
  language: Language;
}

export const TabBar: React.FC<TabBarProps> = ({ activeTab, setActiveTab, language }) => {
  const t = UI_STRINGS[language];

  const tabs = [
    { id: 'home', icon: Home, label: t.home },
    { id: 'history', icon: History, label: t.history },
    { id: 'settings', icon: Settings, label: t.settings },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white/90 backdrop-blur-md border-t border-gray-100 flex justify-around items-center h-16 pb-safe z-50">
      {tabs.map((tab) => {
        const Icon = tab.icon;
        const isActive = activeTab === tab.id;
        return (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className="flex flex-col items-center justify-center w-full h-full gap-1 transition-colors"
          >
            <Icon 
              size={22} 
              className={isActive ? "text-[#07C160]" : "text-gray-400"} 
              strokeWidth={isActive ? 2.5 : 2}
            />
            <span className={`text-[10px] font-medium ${isActive ? "text-[#07C160]" : "text-gray-400"}`}>
              {tab.label}
            </span>
          </button>
        );
      })}
    </div>
  );
};
