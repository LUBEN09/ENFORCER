import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Screen } from '../App';
import { ShieldCheck, ArrowRight } from 'lucide-react';

export default function Register({ navigate }: { navigate: (s: Screen) => void, key?: string }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [pin, setPin] = useState('');
  const [confirmPin, setConfirmPin] = useState('');
  const [error, setError] = useState('');

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !pin || !confirmPin) {
      setError('All fields are required');
      return;
    }
    if (pin.length !== 4 || !/^\d+$/.test(pin)) {
      setError('PIN must be exactly 4 digits');
      return;
    }
    if (pin !== confirmPin) {
      setError('PINs do not match');
      return;
    }

    localStorage.setItem('enforcer_user', JSON.stringify({ name, email, pin }));
    navigate('dashboard');
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="flex flex-col h-full min-h-screen bg-[#0A1A10] px-6 py-12"
    >
      <div className="flex-1 flex flex-col justify-center max-w-sm mx-auto w-full">
        <div className="flex justify-center mb-8">
          <div className="w-20 h-20 bg-emerald-500/10 rounded-full flex items-center justify-center text-emerald-500">
            <ShieldCheck size={40} />
          </div>
        </div>
        
        <h1 className="text-3xl font-bold text-center mb-2">Welcome to Enforcer</h1>
        <p className="text-zinc-400 text-center text-sm mb-10">Create your account to start building discipline.</p>

        <form onSubmit={handleRegister} className="space-y-5">
          {error && (
            <div className="bg-red-500/10 border border-red-500/20 text-red-400 text-sm p-3 rounded-xl text-center">
              {error}
            </div>
          )}

          <div>
            <label className="block text-xs font-bold tracking-wider uppercase text-zinc-500 mb-2 ml-1">Full Name</label>
            <input 
              type="text" 
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white outline-none focus:border-emerald-500/50 transition-colors"
              placeholder="John Doe"
            />
          </div>

          <div>
            <label className="block text-xs font-bold tracking-wider uppercase text-zinc-500 mb-2 ml-1">Email</label>
            <input 
              type="email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white outline-none focus:border-emerald-500/50 transition-colors"
              placeholder="john@example.com"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold tracking-wider uppercase text-zinc-500 mb-2 ml-1">4-Digit PIN</label>
              <input 
                type="password" 
                maxLength={4}
                inputMode="numeric"
                value={pin}
                onChange={(e) => setPin(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white outline-none focus:border-emerald-500/50 transition-colors text-center tracking-[0.5em] font-mono text-lg"
                placeholder="••••"
              />
            </div>
            <div>
              <label className="block text-xs font-bold tracking-wider uppercase text-zinc-500 mb-2 ml-1">Confirm PIN</label>
              <input 
                type="password" 
                maxLength={4}
                inputMode="numeric"
                value={confirmPin}
                onChange={(e) => setConfirmPin(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white outline-none focus:border-emerald-500/50 transition-colors text-center tracking-[0.5em] font-mono text-lg"
                placeholder="••••"
              />
            </div>
          </div>

          <button 
            type="submit"
            className="w-full bg-emerald-400 text-zinc-950 rounded-xl py-4 font-bold text-lg flex items-center justify-center gap-2 hover:bg-emerald-300 transition-colors shadow-lg shadow-emerald-500/20 mt-8"
          >
            Create Account <ArrowRight size={20} />
          </button>
        </form>
      </div>
    </motion.div>
  );
}
