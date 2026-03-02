import React from 'react';
import { Settings, Home, Clock, User, AlertTriangle, Flame, CheckCircle2, Plus } from 'lucide-react';
import { motion } from 'motion/react';
import { Screen } from '../App';
import BottomNav from './BottomNav';

export default function Dashboard({ navigate }: { navigate: (s: Screen) => void, key?: string }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="flex flex-col h-full min-h-screen pb-20"
    >
      {/* Header */}
      <header className="flex justify-between items-center p-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Enforcer</h1>
          <p className="text-zinc-400 text-sm">Tuesday, Oct 24</p>
        </div>
        <button className="p-2 bg-zinc-800 rounded-full hover:bg-zinc-700 transition-colors">
          <Settings size={20} className="text-zinc-300" />
        </button>
      </header>

      <div className="px-6 space-y-6 flex-1">
        {/* App Lock Status */}
        <section>
          <h2 className="text-lg font-semibold mb-3">App Lock Status</h2>
          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 relative overflow-hidden">
            <div className="flex justify-between items-start mb-4 relative z-10">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <div className="w-2.5 h-2.5 rounded-full bg-orange-500 animate-pulse"></div>
                  <h3 className="font-semibold text-lg">System Active</h3>
                </div>
                <p className="text-zinc-400 text-sm max-w-[200px]">
                  Social apps remain locked until your daily routine is verified.
                </p>
              </div>
              <div className="w-12 h-6 bg-orange-500 rounded-full flex items-center p-1 cursor-pointer" onClick={() => navigate('access_denied')}>
                <div className="w-4 h-4 bg-white rounded-full translate-x-6 shadow-sm"></div>
              </div>
            </div>
            
            <div className="bg-red-500/10 border border-red-500/20 rounded-xl p-3 flex items-center gap-3 relative z-10">
              <AlertTriangle size={18} className="text-red-400 flex-shrink-0" />
              <p className="text-red-400 text-xs font-medium">
                Instagram, TikTok, and 4 others are currently locked.
              </p>
            </div>

            {/* Background Lock Icon */}
            <div className="absolute right-4 top-10 opacity-5 pointer-events-none">
               <svg width="100" height="100" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                  <path d="M19 11H5C3.89543 11 3 11.8954 3 13V20C3 21.1046 3.89543 22 5 22H19C20.1046 22 21 21.1046 21 20V13C21 11.8954 20.1046 11 19 11Z" />
                  <path d="M7 11V7C7 4.23858 9.23858 2 12 2C14.7614 2 17 4.23858 17 7V11" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
               </svg>
            </div>
          </div>
        </section>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 flex flex-col items-center justify-center text-center">
            <motion.div whileHover={{ scale: 1.2, rotate: 10 }} className="text-orange-500 mb-2 cursor-pointer">
              <Flame size={28} fill="currentColor" />
            </motion.div>
            <h3 className="text-2xl font-bold mb-1">4 Day</h3>
            <p className="text-zinc-500 text-xs font-bold tracking-wider uppercase">Streak</p>
          </div>
          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 flex flex-col items-center justify-center text-center">
            <motion.div whileHover={{ scale: 1.2 }} className="text-orange-500 mb-2 cursor-pointer">
              <CheckCircle2 size={28} fill="currentColor" />
            </motion.div>
            <h3 className="text-2xl font-bold mb-1">85%</h3>
            <p className="text-zinc-500 text-xs font-bold tracking-wider uppercase">Completion</p>
          </div>
        </div>

        {/* Today's Routine */}
        <section>
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-semibold">Today's Routine</h2>
            <button className="text-orange-500 text-xs font-bold tracking-wider uppercase" onClick={() => navigate('schedule_block')}>View All</button>
          </div>
          
          <div className="space-y-3">
            {/* Completed */}
            <div className="bg-zinc-900/50 border border-zinc-800/50 rounded-2xl p-4 flex items-center justify-between opacity-60">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-orange-500/20 flex items-center justify-center text-orange-500">
                  <User size={20} />
                </div>
                <div>
                  <h4 className="font-semibold line-through text-zinc-400">Morning Jog</h4>
                  <p className="text-zinc-500 text-xs">07:00 AM • 15 Mins</p>
                </div>
              </div>
              <div className="w-6 h-6 rounded-full bg-orange-500 flex items-center justify-center text-zinc-950">
                <CheckCircle2 size={14} />
              </div>
            </div>

            {/* Active */}
            <div className="bg-zinc-900 border border-orange-500/50 rounded-2xl p-4 flex items-center justify-between relative overflow-hidden">
              <div className="absolute left-0 top-0 bottom-0 w-1 bg-orange-500"></div>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-orange-500 flex items-center justify-center text-white shadow-lg shadow-orange-500/20">
                  <User size={20} />
                </div>
                <div>
                  <h4 className="font-semibold">Squats Session</h4>
                  <p className="text-orange-400 text-xs">Due: 10:00 AM • 20 Reps</p>
                </div>
              </div>
              <button 
                onClick={() => navigate('ai_verification')}
                className="bg-white text-black px-4 py-1.5 rounded-full text-sm font-semibold hover:bg-zinc-200 transition-colors"
              >
                Start
              </button>
            </div>

            {/* Pending */}
            <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-4 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-zinc-800 flex items-center justify-center text-zinc-400">
                  <User size={20} />
                </div>
                <div>
                  <h4 className="font-semibold">Plank Hold</h4>
                  <p className="text-zinc-500 text-xs">02:00 PM • 60 Seconds</p>
                </div>
              </div>
              <div className="w-2 h-2 rounded-full bg-zinc-700"></div>
            </div>
          </div>
        </section>

        <button 
          onClick={() => navigate('create_routine')}
          className="w-full bg-gradient-to-r from-emerald-500 to-emerald-400 text-zinc-950 rounded-2xl py-4 font-semibold flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/20 hover:opacity-90 transition-opacity"
        >
          <Plus size={20} />
          Add New Routine
        </button>
      </div>

      <BottomNav current="dashboard" navigate={navigate} />
    </motion.div>
  );
}
