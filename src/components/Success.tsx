import React from 'react';
import { X, Share2, Trophy, ArrowRight, Instagram, Music2, Twitter, LockOpen } from 'lucide-react';
import { motion } from 'motion/react';
import { Screen } from '../App';

export default function Success({ navigate }: { navigate: (s: Screen) => void, key?: string }) {
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0 }}
      className="flex flex-col h-full min-h-screen bg-[#0A1A10]"
    >
      <header className="flex items-center justify-between p-6">
        <button onClick={() => navigate('dashboard')} className="p-2 -ml-2 bg-white/5 hover:bg-white/10 rounded-full transition-colors">
          <X size={20} />
        </button>
        <h1 className="text-xs font-bold tracking-widest uppercase text-zinc-400">SUCCESS</h1>
        <button className="p-2 -mr-2 bg-white/5 hover:bg-white/10 rounded-full transition-colors">
          <Share2 size={20} />
        </button>
      </header>

      <div className="flex-1 px-6 flex flex-col items-center pt-8 pb-24">
        
        {/* Big Trophy Animation */}
        <div className="relative mb-10">
          <motion.div 
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", bounce: 0.5, duration: 0.8 }}
            className="w-40 h-40 rounded-full border border-emerald-500/30 flex items-center justify-center relative z-10"
          >
            <div className="w-32 h-32 rounded-full bg-emerald-500/20 flex items-center justify-center">
              <Trophy size={64} className="text-emerald-400" />
            </div>
          </motion.div>
          {/* Decorative dots */}
          <motion.div 
            animate={{ rotate: 360 }} 
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="absolute inset-[-20px] rounded-full border border-dashed border-emerald-500/20 pointer-events-none"
          >
            <div className="absolute top-0 left-1/2 w-3 h-3 bg-emerald-400 rounded-full -translate-x-1/2 -translate-y-1/2 shadow-[0_0_15px_rgba(52,211,153,0.8)]"></div>
            <div className="absolute bottom-10 left-4 w-2 h-2 bg-emerald-500 rounded-full shadow-[0_0_10px_rgba(52,211,153,0.8)]"></div>
          </motion.div>
        </div>

        <h2 className="text-3xl font-bold mb-2 text-center">All Apps Unlocked!</h2>
        <p className="text-emerald-400 font-medium mb-10 text-center">Great Job! You crushed it.</p>

        {/* Stats Grid */}
        <div className="grid grid-cols-3 gap-3 w-full mb-10">
          <div className="bg-white/5 border border-white/10 rounded-2xl p-4 flex flex-col items-center text-center">
            <UserIcon size={20} className="text-emerald-400 mb-2" />
            <span className="text-2xl font-bold mb-1">20</span>
            <span className="text-[10px] text-zinc-500 font-bold tracking-wider uppercase">Squats</span>
          </div>
          <div className="bg-white/5 border border-white/10 rounded-2xl p-4 flex flex-col items-center text-center">
            <ArrowUpIcon size={20} className="text-emerald-400 mb-2" />
            <span className="text-2xl font-bold mb-1">10</span>
            <span className="text-[10px] text-zinc-500 font-bold tracking-wider uppercase">Push-ups</span>
          </div>
          <div className="bg-white/5 border border-white/10 rounded-2xl p-4 flex flex-col items-center text-center">
            <ClockIcon size={20} className="text-emerald-400 mb-2" />
            <span className="text-2xl font-bold mb-1">2:00</span>
            <span className="text-[10px] text-zinc-500 font-bold tracking-wider uppercase">Minutes</span>
          </div>
        </div>

        {/* Unlocked Apps List */}
        <div className="w-full">
          <div className="flex justify-between items-end mb-4">
            <h3 className="text-sm font-bold tracking-wider uppercase text-zinc-400">Apps Now Available</h3>
            <span className="text-emerald-400 text-xs font-medium bg-emerald-500/20 px-2 py-1 rounded-md">3 Unlocked</span>
          </div>
          <div className="space-y-3">
            <AppItem icon={<Instagram size={20} />} name="Instagram" category="Social Networking" color="bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-500" />
            <AppItem icon={<Music2 size={20} />} name="TikTok" category="Entertainment" color="bg-black border border-zinc-800" />
            <AppItem icon={<Twitter size={20} />} name="Twitter" category="News" color="bg-blue-400" />
          </div>
        </div>
      </div>

      <div className="fixed bottom-0 left-0 right-0 max-w-md mx-auto p-6 bg-gradient-to-t from-[#0A1A10] via-[#0A1A10] to-transparent">
        <button 
          onClick={() => navigate('dashboard')}
          className="w-full bg-emerald-400 text-zinc-950 rounded-2xl py-4 font-bold text-lg flex items-center justify-center gap-2 hover:bg-emerald-300 transition-colors shadow-lg shadow-emerald-500/20"
        >
          Go to Dashboard <ArrowRight size={20} />
        </button>
      </div>
    </motion.div>
  );
}

function AppItem({ icon, name, category, color }: any) {
  return (
    <div className="bg-white/5 border border-white/10 rounded-xl p-3 flex items-center justify-between">
      <div className="flex items-center gap-3">
        <div className={`w-10 h-10 rounded-lg flex items-center justify-center text-white ${color}`}>
          {icon}
        </div>
        <div>
          <h4 className="font-semibold text-sm">{name}</h4>
          <p className="text-zinc-500 text-xs">{category}</p>
        </div>
      </div>
      <div className="bg-emerald-500/20 text-emerald-400 px-3 py-1.5 rounded-full flex items-center gap-1 text-[10px] font-bold tracking-widest uppercase">
        <LockOpen size={12} />
        UNLOCKED
      </div>
    </div>
  );
}

function UserIcon({ size, className }: { size: number, className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"></path>
      <circle cx="12" cy="7" r="4"></circle>
    </svg>
  );
}

function ArrowUpIcon({ size, className }: { size: number, className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M12 19V5"></path>
      <polyline points="5 12 12 5 19 12"></polyline>
    </svg>
  );
}

function ClockIcon({ size, className }: { size: number, className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <circle cx="12" cy="12" r="10"></circle>
      <polyline points="12 6 12 12 16 14"></polyline>
    </svg>
  );
}
