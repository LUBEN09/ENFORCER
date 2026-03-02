import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Screen } from '../App';
import BottomNav from './BottomNav';
import { User, Settings, LogOut, Shield, Bell, ChevronRight, Award, Flame, Activity } from 'lucide-react';

export default function Profile({ navigate }: { navigate: (s: Screen) => void, key?: string }) {
  const [user, setUser] = useState({ name: 'User', email: '' });
  const [strictMode, setStrictMode] = useState(true);
  const [notifications, setNotifications] = useState(true);

  useEffect(() => {
    const userStr = localStorage.getItem('enforcer_user');
    if (userStr) {
      setUser(JSON.parse(userStr));
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('enforcer_user');
    navigate('register');
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="flex flex-col h-full min-h-screen bg-[#0A1A10] pb-24"
    >
      <header className="p-6 pb-2">
        <h1 className="text-2xl font-bold">Profile</h1>
      </header>

      <div className="px-6 flex-1 overflow-y-auto">
        {/* User Info Card */}
        <div className="bg-white/5 border border-white/10 rounded-3xl p-6 flex flex-col items-center mb-6 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-24 bg-gradient-to-b from-emerald-500/20 to-transparent"></div>
          
          <div className="w-24 h-24 rounded-full bg-emerald-500/10 border-4 border-[#0A1A10] flex items-center justify-center text-emerald-400 mb-4 relative z-10 shadow-xl">
            <User size={40} />
            <div className="absolute bottom-0 right-0 w-6 h-6 bg-emerald-500 rounded-full border-2 border-[#0A1A10] flex items-center justify-center text-[#0A1A10]">
              <Shield size={12} fill="currentColor" />
            </div>
          </div>
          
          <h2 className="text-2xl font-bold text-white mb-1 relative z-10">{user.name}</h2>
          <p className="text-zinc-400 text-sm mb-6 relative z-10">{user.email}</p>

          <div className="grid grid-cols-3 gap-4 w-full relative z-10">
            <div className="flex flex-col items-center">
              <div className="w-10 h-10 rounded-full bg-orange-500/10 text-orange-400 flex items-center justify-center mb-2">
                <Flame size={20} fill="currentColor" />
              </div>
              <span className="text-xl font-bold">12</span>
              <span className="text-[10px] text-zinc-500 font-bold tracking-wider uppercase">Day Streak</span>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-10 h-10 rounded-full bg-emerald-500/10 text-emerald-400 flex items-center justify-center mb-2">
                <Activity size={20} />
              </div>
              <span className="text-xl font-bold">48</span>
              <span className="text-[10px] text-zinc-500 font-bold tracking-wider uppercase">Workouts</span>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-10 h-10 rounded-full bg-blue-500/10 text-blue-400 flex items-center justify-center mb-2">
                <Award size={20} />
              </div>
              <span className="text-xl font-bold">Top 5%</span>
              <span className="text-[10px] text-zinc-500 font-bold tracking-wider uppercase">Ranking</span>
            </div>
          </div>
        </div>

        {/* Settings */}
        <div className="space-y-6">
          <div>
            <h3 className="text-xs font-bold tracking-wider uppercase text-emerald-500 mb-3 ml-2">Preferences</h3>
            <div className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden">
              <div className="p-4 flex items-center justify-between border-b border-white/5">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-emerald-500/10 flex items-center justify-center text-emerald-400">
                    <Shield size={16} />
                  </div>
                  <div>
                    <p className="font-medium text-sm">Strict Mode</p>
                    <p className="text-[10px] text-zinc-500">No overrides allowed</p>
                  </div>
                </div>
                <div 
                  className={`w-12 h-6 rounded-full flex items-center p-1 cursor-pointer transition-colors ${strictMode ? 'bg-emerald-400' : 'bg-zinc-700'}`}
                  onClick={() => setStrictMode(!strictMode)}
                >
                  <div className={`w-4 h-4 bg-white rounded-full shadow-sm transition-transform ${strictMode ? 'translate-x-6' : 'translate-x-0'}`}></div>
                </div>
              </div>
              <div className="p-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-blue-500/10 flex items-center justify-center text-blue-400">
                    <Bell size={16} />
                  </div>
                  <div>
                    <p className="font-medium text-sm">Notifications</p>
                    <p className="text-[10px] text-zinc-500">Reminders to workout</p>
                  </div>
                </div>
                <div 
                  className={`w-12 h-6 rounded-full flex items-center p-1 cursor-pointer transition-colors ${notifications ? 'bg-emerald-400' : 'bg-zinc-700'}`}
                  onClick={() => setNotifications(!notifications)}
                >
                  <div className={`w-4 h-4 bg-white rounded-full shadow-sm transition-transform ${notifications ? 'translate-x-6' : 'translate-x-0'}`}></div>
                </div>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-xs font-bold tracking-wider uppercase text-emerald-500 mb-3 ml-2">Account</h3>
            <div className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden">
              <button className="w-full p-4 flex items-center justify-between border-b border-white/5 hover:bg-white/5 transition-colors text-left">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-zinc-800 flex items-center justify-center text-zinc-400">
                    <Settings size={16} />
                  </div>
                  <p className="font-medium text-sm">Change PIN</p>
                </div>
                <ChevronRight size={16} className="text-zinc-500" />
              </button>
              <button 
                onClick={handleLogout}
                className="w-full p-4 flex items-center justify-between hover:bg-white/5 transition-colors text-left"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-red-500/10 flex items-center justify-center text-red-400">
                    <LogOut size={16} />
                  </div>
                  <p className="font-medium text-sm text-red-400">Log Out</p>
                </div>
                <ChevronRight size={16} className="text-zinc-500" />
              </button>
            </div>
          </div>
        </div>
      </div>

      <BottomNav current="profile" navigate={navigate} />
    </motion.div>
  );
}
