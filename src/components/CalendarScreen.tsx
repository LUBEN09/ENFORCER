import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Screen } from '../App';
import BottomNav from './BottomNav';
import { ChevronLeft, ChevronRight, CheckCircle2, Flame, User, Plus } from 'lucide-react';

export default function CalendarScreen({ navigate }: { navigate: (s: Screen) => void, key?: string }) {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(new Date());

  const daysInMonth = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 0).getDate();
  const firstDayOfMonth = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1).getDay();

  const prevMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
  };

  const nextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));
  };

  const handleDateClick = (day: number) => {
    setSelectedDate(new Date(currentDate.getFullYear(), currentDate.getMonth(), day));
  };

  // Mock data for completed days (e.g., 5, 12, 18, 24)
  const completedDays = [5, 12, 18, 24, 25, 26, 27];

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="flex flex-col h-full min-h-screen bg-[#0A1A10] pb-24"
    >
      <header className="p-6 pb-2 flex justify-between items-center">
        <h1 className="text-2xl font-bold">Plan Routines</h1>
        <button onClick={() => navigate('create_routine')} className="bg-emerald-500/20 text-emerald-400 p-2 rounded-full hover:bg-emerald-500/30 transition-colors">
          <Plus size={20} />
        </button>
      </header>

      <div className="px-6 flex-1 overflow-y-auto">
        {/* Calendar Widget */}
        <div className="bg-white/5 border border-white/10 rounded-3xl p-5 mb-6">
          <div className="flex justify-between items-center mb-6">
            <button onClick={prevMonth} className="p-2 hover:bg-white/10 rounded-full transition-colors">
              <ChevronLeft size={20} />
            </button>
            <h2 className="text-lg font-semibold">
              {currentDate.toLocaleString('default', { month: 'long', year: 'numeric' })}
            </h2>
            <button onClick={nextMonth} className="p-2 hover:bg-white/10 rounded-full transition-colors">
              <ChevronRight size={20} />
            </button>
          </div>

          <div className="grid grid-cols-7 gap-2 text-center mb-2">
            {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((day, i) => (
              <div key={i} className="text-xs font-bold text-zinc-500">{day}</div>
            ))}
          </div>

          <div className="grid grid-cols-7 gap-2">
            {Array.from({ length: firstDayOfMonth }).map((_, i) => (
              <div key={`empty-${i}`} className="w-10 h-10"></div>
            ))}
            {Array.from({ length: daysInMonth }).map((_, i) => {
              const day = i + 1;
              const isSelected = selectedDate.getDate() === day && selectedDate.getMonth() === currentDate.getMonth();
              const isCompleted = completedDays.includes(day);
              const isToday = new Date().getDate() === day && new Date().getMonth() === currentDate.getMonth();

              return (
                <button
                  key={day}
                  onClick={() => handleDateClick(day)}
                  className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-medium relative transition-colors ${
                    isSelected ? 'bg-emerald-500 text-zinc-950' : 
                    isCompleted ? 'bg-emerald-500/20 text-emerald-400' : 
                    isToday ? 'border border-emerald-500 text-emerald-400' : 'hover:bg-white/10'
                  }`}
                >
                  {day}
                  {isCompleted && !isSelected && (
                    <div className="absolute bottom-1 w-1 h-1 bg-emerald-400 rounded-full"></div>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Selected Day Details */}
        <div>
          <h3 className="text-xs font-bold tracking-wider uppercase text-emerald-500 mb-4 ml-2">
            {selectedDate.toLocaleDateString('default', { weekday: 'long', month: 'short', day: 'numeric' })}
          </h3>
          
          <div className="space-y-3">
            {/* Planned Routine */}
            <div className="bg-white/5 border border-emerald-500/30 rounded-2xl p-4 flex items-center justify-between relative overflow-hidden">
              <div className="absolute left-0 top-0 bottom-0 w-1 bg-emerald-500"></div>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-emerald-500/20 flex items-center justify-center text-emerald-400">
                  <Flame size={20} fill="currentColor" />
                </div>
                <div>
                  <h4 className="font-semibold">Morning Burn</h4>
                  <p className="text-emerald-400 text-xs">07:00 AM • 3 Exercises</p>
                </div>
              </div>
              <button 
                onClick={() => navigate('ai_verification')}
                className="bg-emerald-400 text-zinc-950 px-4 py-1.5 rounded-full text-sm font-semibold hover:bg-emerald-300 transition-colors"
              >
                Start
              </button>
            </div>

            {/* Completed Routine */}
            <div className="bg-white/5 border border-white/10 rounded-2xl p-4 flex items-center justify-between opacity-60">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-zinc-800 flex items-center justify-center text-zinc-400">
                  <User size={20} />
                </div>
                <div>
                  <h4 className="font-semibold line-through text-zinc-400">Evening Stretch</h4>
                  <p className="text-zinc-500 text-xs">08:00 PM • 15 Mins</p>
                </div>
              </div>
              <div className="w-6 h-6 rounded-full bg-emerald-500/20 flex items-center justify-center text-emerald-400">
                <CheckCircle2 size={14} />
              </div>
            </div>
          </div>
        </div>
      </div>

      <BottomNav current="calendar" navigate={navigate} />
    </motion.div>
  );
}
