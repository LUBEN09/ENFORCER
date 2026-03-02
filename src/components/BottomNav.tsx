import React from 'react';
import { Home, Calendar as CalendarIcon, User } from 'lucide-react';
import { Screen } from '../App';

export default function BottomNav({ current, navigate }: { current: string, navigate: (s: Screen) => void }) {
  return (
    <nav className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-[#0A1A10]/90 backdrop-blur-lg border-t border-white/5 flex justify-around p-4 z-50">
      <button 
        onClick={() => navigate('dashboard')}
        className={`flex flex-col items-center gap-1 transition-colors ${current === 'dashboard' ? 'text-emerald-400' : 'text-zinc-500 hover:text-zinc-300'}`}
      >
        <Home size={24} />
        <span className="text-[10px] font-medium">Home</span>
      </button>
      <button 
        onClick={() => navigate('calendar')}
        className={`flex flex-col items-center gap-1 transition-colors ${current === 'calendar' ? 'text-emerald-400' : 'text-zinc-500 hover:text-zinc-300'}`}
      >
        <CalendarIcon size={24} />
        <span className="text-[10px] font-medium">Plan</span>
      </button>
      <button 
        onClick={() => navigate('profile')}
        className={`flex flex-col items-center gap-1 transition-colors ${current === 'profile' ? 'text-emerald-400' : 'text-zinc-500 hover:text-zinc-300'}`}
      >
        <User size={24} />
        <span className="text-[10px] font-medium">Profile</span>
      </button>
    </nav>
  );
}
