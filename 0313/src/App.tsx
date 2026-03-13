import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Sparkles, 
  TrendingUp, 
  Smile, 
  Zap, 
  Loader2,
  ChevronRight,
  Globe,
  Bell,
  Clock
} from 'lucide-react';
import { MorningReport, AppSettings, Language } from './types';
import { UI_STRINGS } from './constants';
import { generateMorningReport } from './services/geminiService';
import { CapsuleButton } from './components/CapsuleButton';
import { ShareSheet } from './components/ShareSheet';
import { TabBar } from './components/TabBar';
import { ReportCard } from './components/ReportCard';
import { AlmanacCard } from './components/AlmanacCard';

export default function App() {
  const [activeTab, setActiveTab] = useState<'home' | 'history' | 'settings'>('home');
  const [report, setReport] = useState<MorningReport | null>(null);
  const [history, setHistory] = useState<any[]>([]);
  const [settings, setSettings] = useState<AppSettings>({
    language: 'zh',
    push_time: '07:30',
    push_enabled: true
  });
  const [loading, setLoading] = useState(false);
  const [isShareOpen, setIsShareOpen] = useState(false);
  
  const knockSound = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    // Preload sound
    knockSound.current = new Audio('https://assets.mixkit.co/active_storage/sfx/2571/2571-preview.mp3');
    knockSound.current.load();

    // Fetch settings
    fetch('/api/settings')
      .then(res => res.json())
      .then(data => {
        if (data) setSettings({ ...data, push_enabled: !!data.push_enabled });
      });

    // Fetch history
    fetch('/api/history')
      .then(res => res.json())
      .then(data => setHistory(data));
  }, []);

  const t = UI_STRINGS[settings.language];

  const handleGenerate = async () => {
    if (knockSound.current) {
      knockSound.current.currentTime = 0;
      knockSound.current.play().catch(() => {});
    }
    
    setLoading(true);
    try {
      const newReport = await generateMorningReport(settings.language);
      setReport(newReport);
      
      // Save to history
      await fetch('/api/history', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          date: newReport.date,
          content: newReport,
          language: settings.language
        })
      });

      // Refresh history list
      const historyRes = await fetch('/api/history');
      const historyData = await historyRes.json();
      setHistory(historyData);
    } catch (error) {
      console.error("Generation failed", error);
    } finally {
      setLoading(false);
    }
  };

  const updateSettings = async (newSettings: Partial<AppSettings>) => {
    const updated = { ...settings, ...newSettings };
    setSettings(updated);
    await fetch('/api/settings', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updated)
    });
  };

  return (
    <div className="min-h-screen bg-[#EDEDED] text-gray-900 font-sans pb-20 select-none touch-none">
      {/* WeChat Header */}
      <header className="sticky top-0 z-40 bg-[#EDEDED]/80 backdrop-blur-md h-12 flex items-center justify-center px-4">
        <h1 className="text-sm font-bold text-gray-800">{t.appName}</h1>
        <CapsuleButton onMore={() => setIsShareOpen(true)} />
      </header>

      <main className="px-4 pt-4 max-w-lg mx-auto">
        <AnimatePresence mode="wait">
          {activeTab === 'home' && (
            <motion.div
              key="home"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-4"
            >
              {!report && !loading && (
                <div className="flex flex-col items-center justify-center py-20 text-center">
                  <div className="w-20 h-20 bg-white rounded-3xl flex items-center justify-center shadow-sm mb-6">
                    <Sparkles className="text-emerald-500" size={40} />
                  </div>
                  <h2 className="text-xl font-bold mb-2">{t.appName}</h2>
                  <p className="text-gray-500 text-sm mb-8 px-10">
                    {settings.language === 'zh' 
                      ? "为您聚合AI、商业、趣事与八卦，开启活力满满的一天。" 
                      : "Aggregating AI, business, fun facts, and gossip for a vibrant start to your day."}
                  </p>
                  <button
                    onClick={handleGenerate}
                    className="bg-[#07C160] text-white px-8 py-3 rounded-xl font-bold shadow-lg shadow-emerald-200 active:scale-95 transition-transform"
                  >
                    {t.generate}
                  </button>
                </div>
              )}

              {loading && (
                <div className="flex flex-col items-center justify-center py-20 text-center">
                  <Loader2 className="animate-spin text-emerald-500 mb-4" size={40} />
                  <p className="text-gray-500 font-medium">{t.generating}</p>
                </div>
              )}

              {report && !loading && (
                <>
                  <div className="text-center mb-6">
                    <h2 className="text-2xl font-black text-gray-800">{report.date}</h2>
                  </div>

                  <AlmanacCard 
                    almanac={report.almanac}
                    title={t.almanac}
                    lunarText={t.lunar}
                    suitText={t.suit}
                    avoidText={t.avoid}
                    suggestionText={t.suggestion}
                  />

                  <ReportCard 
                    title={t.aiNews}
                    items={report.aiNews}
                    icon={<Zap size={20} />}
                    readMoreText={t.readMore}
                  />

                  <ReportCard 
                    title={t.businessNews}
                    items={report.businessNews}
                    icon={<TrendingUp size={20} />}
                    readMoreText={t.readMore}
                  />

                  <ReportCard 
                    title={t.funFacts}
                    items={report.funFacts}
                    icon={<Smile size={20} />}
                    readMoreText={t.readMore}
                  />

                  <ReportCard 
                    title={t.gossip}
                    items={report.gossip}
                    icon={<Sparkles size={20} />}
                    readMoreText={t.readMore}
                  />
                  
                  <div className="py-10 text-center">
                    <button
                      onClick={handleGenerate}
                      className="text-emerald-600 font-medium text-sm flex items-center justify-center gap-1 mx-auto"
                    >
                      <Sparkles size={14} /> {t.generate}
                    </button>
                  </div>
                </>
              )}
            </motion.div>
          )}

          {activeTab === 'history' && (
            <motion.div
              key="history"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-3"
            >
              {history.length === 0 ? (
                <div className="text-center py-20 text-gray-400">
                  <p>{t.noHistory}</p>
                </div>
              ) : (
                history.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => {
                      setReport(JSON.parse(item.content));
                      setActiveTab('home');
                    }}
                    className="w-full bg-white p-4 rounded-2xl flex items-center justify-between shadow-sm border border-gray-100 text-left active:bg-gray-50"
                  >
                    <div>
                      <p className="font-bold text-gray-800">{item.date}</p>
                      <p className="text-xs text-gray-400 mt-1">
                        {item.language === 'zh' ? '简体中文' : 'English'}
                      </p>
                    </div>
                    <ChevronRight size={18} className="text-gray-300" />
                  </button>
                ))
              )}
            </motion.div>
          )}

          {activeTab === 'settings' && (
            <motion.div
              key="settings"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-4"
            >
              <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100">
                <div className="p-4 flex items-center justify-between border-b border-gray-50">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-blue-50 text-blue-500 rounded-lg">
                      <Globe size={18} />
                    </div>
                    <span className="font-medium">{t.language}</span>
                  </div>
                  <select 
                    value={settings.language}
                    onChange={(e) => updateSettings({ language: e.target.value as Language })}
                    className="bg-gray-50 border-none rounded-lg px-3 py-1 text-sm font-medium focus:ring-0"
                  >
                    <option value="zh">简体中文</option>
                    <option value="en">English</option>
                  </select>
                </div>

                <div className="p-4 flex items-center justify-between border-b border-gray-50">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-emerald-50 text-emerald-500 rounded-lg">
                      <Bell size={18} />
                    </div>
                    <span className="font-medium">{t.pushEnabled}</span>
                  </div>
                  <button 
                    onClick={() => updateSettings({ push_enabled: !settings.push_enabled })}
                    className={`w-12 h-6 rounded-full transition-colors relative ${settings.push_enabled ? 'bg-[#07C160]' : 'bg-gray-200'}`}
                  >
                    <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${settings.push_enabled ? 'left-7' : 'left-1'}`} />
                  </button>
                </div>

                <div className="p-4 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-purple-50 text-purple-500 rounded-lg">
                      <Clock size={18} />
                    </div>
                    <span className="font-medium">{t.pushTime}</span>
                  </div>
                  <input 
                    type="time"
                    value={settings.push_time}
                    onChange={(e) => updateSettings({ push_time: e.target.value })}
                    className="bg-gray-50 border-none rounded-lg px-2 py-1 text-sm font-medium focus:ring-0"
                  />
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <TabBar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        language={settings.language} 
      />

      <ShareSheet 
        isOpen={isShareOpen} 
        onClose={() => setIsShareOpen(false)} 
        language={settings.language} 
      />
    </div>
  );
}
