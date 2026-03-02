import React from 'react';
import { Lock, Play } from 'lucide-react';
import { motion } from 'motion/react';
import { Screen } from '../App';

export default function AccessDenied({ navigate }: { navigate: (s: Screen) => void, key?: string }) {
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0 }}
      className="flex flex-col h-full min-h-screen bg-[#0A1A10] items-center text-center px-6 pt-12 pb-8"
    >
      <div className="w-16 h-16 rounded-full bg-emerald-500/10 flex items-center justify-center text-emerald-500 mb-6">
        <Lock size={32} />
      </div>
      
      <p className="text-zinc-300 font-medium tracking-widest text-sm mb-12">APP LOCKED</p>

      <div className="w-12 h-1 bg-red-500 rounded-full mb-6"></div>

      <h1 className="text-5xl font-black text-red-500 tracking-tight leading-none mb-6">
        ACCESS<br/>DENIED
      </h1>

      <p className="text-zinc-300 text-lg max-w-[280px] mb-12 leading-relaxed">
        You haven't completed your daily exercise routine yet. This app is locked until you sweat.
      </p>

      <div className="flex items-center gap-2 mb-12 w-full justify-center">
        <div className="flex flex-col items-center gap-2">
          <div className="w-20 h-20 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-center text-3xl font-bold text-emerald-400">
            02
          </div>
          <span className="text-[10px] font-bold tracking-wider uppercase text-zinc-500">Hours</span>
        </div>
        <span className="text-2xl font-bold text-zinc-600 -mt-6">:</span>
        <div className="flex flex-col items-center gap-2">
          <div className="w-20 h-20 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-center text-3xl font-bold text-emerald-400">
            45
          </div>
          <span className="text-[10px] font-bold tracking-wider uppercase text-zinc-500">Minutes</span>
        </div>
        <span className="text-2xl font-bold text-zinc-600 -mt-6">:</span>
        <div className="flex flex-col items-center gap-2">
          <div className="w-20 h-20 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-center text-3xl font-bold text-emerald-400">
            30
          </div>
          <span className="text-[10px] font-bold tracking-wider uppercase text-zinc-500">Seconds</span>
        </div>
      </div>

      <div className="w-full relative rounded-3xl overflow-hidden mb-6 group cursor-pointer" onClick={() => navigate('ai_verification')}>
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent z-10"></div>
        <img 
          src="https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=80&w=1000&auto=format&fit=crop" 
          alt="Squats" 
          className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-700"
          referrerPolicy="no-referrer"
        />
        <div className="absolute bottom-0 left-0 right-0 p-5 z-20 text-left">
          <div className="flex items-center gap-2 text-emerald-400 font-bold text-xs tracking-wider uppercase mb-2">
            <UserIcon size={14} /> REQUIRED ACTION
          </div>
          <h3 className="text-2xl font-bold text-white mb-1">20 Squats Pending</h3>
          <p className="text-zinc-300 text-sm">Complete this to unlock your apps immediately.</p>
        </div>
      </div>

      <button 
        onClick={() => navigate('ai_verification')}
        className="w-full bg-emerald-400 text-zinc-950 rounded-2xl py-5 font-bold text-lg flex items-center justify-center gap-3 hover:bg-emerald-300 transition-colors shadow-lg shadow-emerald-500/20 mb-6"
      >
        <Play size={20} fill="currentColor" />
        COMPLETE ROUTINE TO UNLOCK
      </button>

      <button className="text-zinc-500 text-sm hover:text-zinc-300 transition-colors">
        Emergency Unlock (3 remaining)
      </button>
    </motion.div>
  );
}

// Simple user icon for the required action badge
function UserIcon({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"></path>
      <circle cx="12" cy="7" r="4"></circle>
    </svg>
  );
}
