import React, { useState, useMemo } from 'react';
import { ArrowLeft, Search, Check, Plus, Minus, User, Filter } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Screen } from '../App';

type Exercise = {
  id: string;
  name: string;
  category: string;
  type: 'reps' | 'seconds';
  defaultTarget: number;
  color: string;
  image: string;
};

const EXERCISES: Exercise[] = [
  { id: 'squats', name: 'Squats', category: 'Legs', type: 'reps', defaultTarget: 15, color: 'emerald', image: 'https://images.unsplash.com/photo-1574680096145-d05b474e2155?auto=format&fit=crop&q=80&w=400&h=200' },
  { id: 'jacks', name: 'Jumping Jacks', category: 'Cardio', type: 'seconds', defaultTarget: 60, color: 'blue', image: 'https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?auto=format&fit=crop&q=80&w=400&h=200' },
  { id: 'pushups', name: 'Push-ups', category: 'Chest', type: 'reps', defaultTarget: 10, color: 'orange', image: 'https://images.unsplash.com/photo-1598971639058-fab3c3109a00?auto=format&fit=crop&q=80&w=400&h=200' },
  { id: 'plank', name: 'Plank', category: 'Core', type: 'seconds', defaultTarget: 30, color: 'purple', image: 'https://images.unsplash.com/photo-1566241440091-ec10de8db2e1?auto=format&fit=crop&q=80&w=400&h=200' },
  { id: 'lunges', name: 'Lunges', category: 'Legs', type: 'reps', defaultTarget: 20, color: 'emerald', image: 'https://images.unsplash.com/photo-1434682881908-b43d0467b798?auto=format&fit=crop&q=80&w=400&h=200' },
  { id: 'burpees', name: 'Burpees', category: 'Cardio', type: 'reps', defaultTarget: 10, color: 'red', image: 'https://images.unsplash.com/photo-1599058917212-d750089bc07e?auto=format&fit=crop&q=80&w=400&h=200' },
  { id: 'crunches', name: 'Crunches', category: 'Core', type: 'reps', defaultTarget: 20, color: 'purple', image: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&q=80&w=400&h=200' },
  { id: 'highknees', name: 'High Knees', category: 'Cardio', type: 'seconds', defaultTarget: 30, color: 'blue', image: 'https://images.unsplash.com/photo-1538805060514-97d9cc17730c?auto=format&fit=crop&q=80&w=400&h=200' },
];

const CATEGORIES = ['All', 'Legs', 'Cardio', 'Chest', 'Core'];

export default function CreateRoutine({ navigate }: { navigate: (s: Screen) => void, key?: string }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  
  // Maps exercise id to its target value (reps or seconds)
  const [selectedExercises, setSelectedExercises] = useState<Record<string, number>>({
    'squats': 15,
    'jacks': 60,
    'pushups': 10
  });

  const filteredExercises = useMemo(() => {
    return EXERCISES.filter(ex => {
      const matchesSearch = ex.name.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = selectedCategory === 'All' || ex.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, selectedCategory]);

  const toggleExercise = (id: string, defaultTarget: number) => {
    setSelectedExercises(prev => {
      const next = { ...prev };
      if (next[id]) {
        delete next[id];
      } else {
        next[id] = defaultTarget;
      }
      return next;
    });
  };

  const updateTarget = (id: string, delta: number, type: 'reps' | 'seconds') => {
    setSelectedExercises(prev => {
      if (!prev[id]) return prev;
      const current = prev[id];
      const min = type === 'reps' ? 1 : 10;
      const step = type === 'reps' ? 1 : 10;
      const nextValue = Math.max(min, current + (delta * step));
      return { ...prev, [id]: nextValue };
    });
  };

  const getColorClasses = (color: string) => {
    const map: Record<string, { bg: string, text: string, border: string }> = {
      emerald: { bg: 'bg-emerald-500/20', text: 'text-emerald-400', border: 'border-emerald-500/30' },
      blue: { bg: 'bg-blue-500/20', text: 'text-blue-400', border: 'border-blue-500/30' },
      orange: { bg: 'bg-orange-500/20', text: 'text-orange-400', border: 'border-orange-500/30' },
      purple: { bg: 'bg-purple-500/20', text: 'text-purple-400', border: 'border-purple-500/30' },
      red: { bg: 'bg-red-500/20', text: 'text-red-400', border: 'border-red-500/30' },
    };
    return map[color] || map.emerald;
  };

  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="flex flex-col h-full min-h-screen bg-[#0A1A10]"
    >
      <header className="flex items-center gap-4 p-6 pb-2">
        <button onClick={() => navigate('dashboard')} className="p-2 -ml-2 hover:bg-white/5 rounded-full transition-colors">
          <ArrowLeft size={24} />
        </button>
        <h1 className="text-xl font-semibold">Create Mandatory Routine</h1>
      </header>

      <div className="px-6 flex-1 pb-28 flex flex-col">
        <p className="text-zinc-400 text-sm mb-6">
          Select exercises to verify with AI camera. These will unlock your blocked apps.
        </p>

        <div className="bg-white/5 border border-white/10 rounded-xl p-3 flex items-center gap-3 mb-4">
          <Search size={20} className="text-zinc-500" />
          <input 
            type="text" 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search exercises..." 
            className="bg-transparent border-none outline-none text-sm w-full placeholder:text-zinc-500 text-white"
          />
        </div>

        {/* Categories Filter */}
        <div className="flex gap-2 overflow-x-auto pb-2 mb-4 scrollbar-hide -mx-6 px-6">
          {CATEGORIES.map(category => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-1.5 rounded-full text-xs font-bold tracking-wider uppercase whitespace-nowrap transition-colors ${
                selectedCategory === category 
                  ? 'bg-emerald-500 text-zinc-950' 
                  : 'bg-white/5 text-zinc-400 hover:bg-white/10 border border-white/10'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="flex justify-between items-end mb-4">
          <h2 className="text-xs font-bold tracking-wider uppercase text-zinc-500">
            {searchQuery ? 'Search Results' : 'Exercise Library'}
          </h2>
          <span className="text-emerald-400 text-xs font-medium">
            {Object.keys(selectedExercises).length} Selected
          </span>
        </div>

        <div className="space-y-4 overflow-y-auto flex-1 pb-4 pr-2 -mr-2">
          <AnimatePresence>
            {filteredExercises.map((exercise) => {
              const isSelected = !!selectedExercises[exercise.id];
              const targetValue = selectedExercises[exercise.id] || exercise.defaultTarget;
              const colors = getColorClasses(exercise.color);

              return (
                <motion.div 
                  key={exercise.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className={`border rounded-2xl p-4 transition-all ${
                    isSelected 
                      ? `bg-white/5 ${colors.border}` 
                      : 'bg-white/5 border-white/10 opacity-60 hover:opacity-100'
                  }`}
                >
                  <div 
                    className="flex justify-between items-start cursor-pointer"
                    onClick={() => toggleExercise(exercise.id, exercise.defaultTarget)}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${colors.bg} ${colors.text}`}>
                        <User size={20} />
                      </div>
                      <div>
                        <h3 className="font-semibold text-white">{exercise.name}</h3>
                        <p className="text-zinc-500 text-xs">{exercise.category} • {exercise.type === 'reps' ? 'Strength' : 'Endurance'}</p>
                      </div>
                    </div>
                    <div className={`w-6 h-6 rounded flex items-center justify-center transition-colors ${
                      isSelected ? 'bg-emerald-500 text-zinc-950' : 'border border-zinc-600'
                    }`}>
                      {isSelected && <Check size={16} strokeWidth={3} />}
                    </div>
                  </div>

                  {isSelected && (
                    <motion.div 
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      className="border-t border-white/5 pt-4 mt-4 overflow-hidden"
                    >
                      <div className="w-full h-32 rounded-xl overflow-hidden mb-4 relative">
                        <img 
                          src={exercise.image} 
                          alt={exercise.name} 
                          className="w-full h-full object-cover opacity-80"
                          referrerPolicy="no-referrer"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#0A1A10] to-transparent opacity-60"></div>
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-zinc-500 font-medium tracking-wider">
                          {exercise.type === 'reps' ? 'TARGET' : 'DURATION'}
                        </span>
                        <div className="flex items-center gap-4">
                          <button 
                            onClick={(e) => { e.stopPropagation(); updateTarget(exercise.id, -1, exercise.type); }} 
                            className="w-8 h-8 rounded bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors text-white"
                          >
                            <Minus size={16} />
                          </button>
                          <span className="font-bold text-lg w-10 text-center text-white">
                            {targetValue}{exercise.type === 'seconds' ? 's' : ''}
                          </span>
                          <button 
                            onClick={(e) => { e.stopPropagation(); updateTarget(exercise.id, 1, exercise.type); }} 
                            className="w-8 h-8 rounded bg-emerald-500 flex items-center justify-center text-zinc-950 hover:bg-emerald-400 transition-colors"
                          >
                            <Plus size={16} />
                          </button>
                          <span className="text-sm text-zinc-400 w-12 text-right">
                            {exercise.type === 'reps' ? 'Reps' : 'Secs'}
                          </span>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </motion.div>
              );
            })}
            {filteredExercises.length === 0 && (
              <div className="text-center py-8 text-zinc-500 text-sm">
                No exercises found matching your criteria.
              </div>
            )}
          </AnimatePresence>
        </div>
      </div>

      <div className="fixed bottom-0 left-0 right-0 max-w-md mx-auto p-6 bg-gradient-to-t from-[#0A1A10] via-[#0A1A10] to-transparent z-10 pointer-events-none">
        <button 
          onClick={() => navigate('schedule_block')}
          disabled={Object.keys(selectedExercises).length === 0}
          className="w-full bg-emerald-400 text-zinc-950 rounded-2xl py-4 font-bold text-lg hover:bg-emerald-300 transition-colors shadow-lg shadow-emerald-500/20 disabled:opacity-50 disabled:cursor-not-allowed pointer-events-auto"
        >
          Next Step
        </button>
      </div>
    </motion.div>
  );
}
