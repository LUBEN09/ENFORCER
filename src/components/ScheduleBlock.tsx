import React, { useState } from 'react';
import { ArrowLeft, AlertTriangle, Instagram, Music2, Twitter, Gamepad2, Tv, Plus, Check } from 'lucide-react';
import { motion } from 'motion/react';
import { Screen } from '../App';

export default function ScheduleBlock({ navigate }: { navigate: (s: Screen) => void, key?: string }) {
  const [apps, setApps] = useState({
    ig: true,
    tiktok: true,
    twitter: false,
    genshin: true,
    candy: false,
    netflix: true
  });

  const toggleApp = (key: keyof typeof apps) => {
    setApps(prev => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="flex flex-col h-full min-h-screen bg-[#0A1A10]"
    >
      <header className="flex items-center justify-between p-6">
        <button onClick={() => navigate('create_routine')} className="p-2 -ml-2 hover:bg-white/5 rounded-full transition-colors">
          <ArrowLeft size={24} />
        </button>
        <h1 className="text-xl font-semibold">Schedule & Block</h1>
        <button onClick={() => navigate('dashboard')} className="bg-emerald-400 text-zinc-950 px-4 py-1.5 rounded-full font-semibold text-sm hover:bg-emerald-300 transition-colors">
          Save
        </button>
      </header>

      <div className="px-6 pb-24">
        <div className="bg-orange-500/10 border border-orange-500/20 rounded-xl p-4 flex items-start gap-3 mb-8">
          <AlertTriangle size={20} className="text-orange-500 flex-shrink-0 mt-0.5" />
          <p className="text-orange-100/80 text-sm leading-relaxed">
            Strict Mode Enabled: Selected apps will be completely inaccessible until your AI-verified workout is complete. No overrides allowed.
          </p>
        </div>

        <section className="mb-8">
          <h2 className="text-lg font-semibold mb-4">Mandatory Start Time</h2>
          <div className="flex gap-3">
            <div className="flex-1 flex flex-col items-center gap-2">
              <div className="w-full aspect-square bg-white/5 border border-white/10 rounded-2xl flex items-center justify-center text-xl font-bold">
                Daily
              </div>
              <span className="text-[10px] font-bold tracking-wider uppercase text-zinc-500">Frequency</span>
            </div>
            <div className="flex-1 flex flex-col items-center gap-2">
              <div className="w-full aspect-square bg-white/5 border border-white/10 rounded-2xl flex items-center justify-center text-xl font-bold text-emerald-400">
                07
              </div>
              <span className="text-[10px] font-bold tracking-wider uppercase text-zinc-500">Hour</span>
            </div>
            <div className="flex-1 flex flex-col items-center gap-2">
              <div className="w-full aspect-square bg-white/5 border border-white/10 rounded-2xl flex items-center justify-center text-xl font-bold">
                00
              </div>
              <span className="text-[10px] font-bold tracking-wider uppercase text-zinc-500">Min</span>
            </div>
            <div className="flex-1 flex flex-col items-center gap-2">
              <div className="w-full aspect-square bg-white/5 border border-white/10 rounded-2xl flex items-center justify-center text-xl font-bold">
                AM
              </div>
              <span className="text-[10px] font-bold tracking-wider uppercase text-zinc-500">Format</span>
            </div>
          </div>
        </section>

        <section>
          <div className="mb-6">
            <h2 className="text-lg font-semibold">Select Apps to Block</h2>
            <p className="text-zinc-400 text-sm">Toggle on to lock these apps during scheduled time.</p>
          </div>

          <div className="space-y-6">
            {/* Social Media */}
            <div>
              <h3 className="text-xs font-bold tracking-wider uppercase text-emerald-500 mb-4">Social Media</h3>
              <div className="space-y-4">
                <AppItem 
                  icon={<Instagram size={24} />} 
                  name="Instagram" 
                  category="Social Networking" 
                  color="bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-500"
                  active={apps.ig} 
                  onToggle={() => toggleApp('ig')} 
                />
                <AppItem 
                  icon={<Music2 size={24} />} 
                  name="TikTok" 
                  category="Entertainment" 
                  color="bg-black border border-zinc-800"
                  active={apps.tiktok} 
                  onToggle={() => toggleApp('tiktok')} 
                />
                <AppItem 
                  icon={<Twitter size={24} />} 
                  name="X (Twitter)" 
                  category="News" 
                  color="bg-black border border-zinc-800"
                  active={apps.twitter} 
                  onToggle={() => toggleApp('twitter')} 
                />
              </div>
            </div>

            {/* Games */}
            <div>
              <h3 className="text-xs font-bold tracking-wider uppercase text-emerald-500 mb-4">Games</h3>
              <div className="space-y-4">
                <AppItem 
                  icon={<Gamepad2 size={24} />} 
                  name="Genshin Impact" 
                  category="Role Playing" 
                  color="bg-blue-500"
                  active={apps.genshin} 
                  onToggle={() => toggleApp('genshin')} 
                />
                <AppItem 
                  icon={<div className="w-6 h-6 bg-white rounded-sm rotate-45"></div>} 
                  name="Candy Crush" 
                  category="Casual" 
                  color="bg-orange-400"
                  active={apps.candy} 
                  onToggle={() => toggleApp('candy')} 
                />
              </div>
            </div>

            {/* Streaming */}
            <div>
              <h3 className="text-xs font-bold tracking-wider uppercase text-emerald-500 mb-4">Streaming</h3>
              <div className="space-y-4">
                <AppItem 
                  icon={<Tv size={24} />} 
                  name="Netflix" 
                  category="Movies & TV" 
                  color="bg-red-600"
                  active={apps.netflix} 
                  onToggle={() => toggleApp('netflix')} 
                />
              </div>
            </div>
          </div>
        </section>
      </div>

      <button className="fixed bottom-6 right-6 w-14 h-14 bg-white text-zinc-950 rounded-full flex items-center justify-center shadow-xl hover:scale-105 transition-transform">
        <Plus size={28} />
      </button>
    </motion.div>
  );
}

function AppItem({ icon, name, category, color, active, onToggle }: any) {
  return (
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-4">
        <div className={`w-12 h-12 rounded-2xl flex items-center justify-center text-white ${color}`}>
          {icon}
        </div>
        <div>
          <h4 className="font-semibold">{name}</h4>
          <p className="text-zinc-500 text-xs">{category}</p>
        </div>
      </div>
      <div 
        className={`w-12 h-6 rounded-full flex items-center p-1 cursor-pointer transition-colors ${active ? 'bg-emerald-400' : 'bg-zinc-700'}`}
        onClick={onToggle}
      >
        <div className={`w-4 h-4 bg-white rounded-full shadow-sm transition-transform ${active ? 'translate-x-6' : 'translate-x-0'}`}>
          {active && <Check size={12} className="text-emerald-500 m-auto mt-[2px]" strokeWidth={4} />}
        </div>
      </div>
    </div>
  );
}
