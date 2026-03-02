import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Screen } from '../App';
import { Lock, Delete } from 'lucide-react';

export default function LockScreen({ navigate }: { navigate: (s: Screen) => void, key?: string }) {
  const [pin, setPin] = useState('');
  const [error, setError] = useState(false);
  const [userName, setUserName] = useState('');

  useEffect(() => {
    const userStr = localStorage.getItem('enforcer_user');
    if (userStr) {
      const user = JSON.parse(userStr);
      setUserName(user.name);
    }
  }, []);

  const handleNumber = (num: string) => {
    if (pin.length < 4) {
      const newPin = pin + num;
      setPin(newPin);
      setError(false);
      
      if (newPin.length === 4) {
        verifyPin(newPin);
      }
    }
  };

  const handleDelete = () => {
    setPin(pin.slice(0, -1));
    setError(false);
  };

  const verifyPin = (enteredPin: string) => {
    const userStr = localStorage.getItem('enforcer_user');
    if (userStr) {
      const user = JSON.parse(userStr);
      if (user.pin === enteredPin) {
        setTimeout(() => navigate('dashboard'), 300);
      } else {
        setError(true);
        setTimeout(() => setPin(''), 500);
      }
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0 }}
      className="flex flex-col h-full min-h-screen bg-[#0A1A10] items-center text-center px-6 pt-20 pb-12"
    >
      <div className="w-16 h-16 rounded-full bg-emerald-500/10 flex items-center justify-center text-emerald-500 mb-6">
        <Lock size={32} />
      </div>
      
      <p className="text-zinc-300 font-medium tracking-widest text-sm mb-2 uppercase">Welcome Back</p>
      <h1 className="text-3xl font-bold text-white mb-12">{userName || 'User'}</h1>

      {/* PIN Dots */}
      <div className="flex gap-4 mb-16">
        {[0, 1, 2, 3].map((index) => (
          <div 
            key={index}
            className={`w-4 h-4 rounded-full transition-colors duration-300 ${
              error ? 'bg-red-500' : 
              pin.length > index ? 'bg-emerald-400' : 'bg-white/10'
            }`}
          />
        ))}
      </div>

      {error && (
        <motion.p 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-red-400 text-sm font-medium mb-8 -mt-8"
        >
          Incorrect PIN. Try again.
        </motion.p>
      )}

      {/* Numpad */}
      <div className="grid grid-cols-3 gap-x-8 gap-y-6 max-w-[280px] w-full mt-auto mb-8">
        {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((num) => (
          <button
            key={num}
            onClick={() => handleNumber(num.toString())}
            className="w-20 h-20 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center text-3xl font-medium transition-colors active:scale-95"
          >
            {num}
          </button>
        ))}
        <div className="w-20 h-20"></div> {/* Empty space */}
        <button
          onClick={() => handleNumber('0')}
          className="w-20 h-20 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center text-3xl font-medium transition-colors active:scale-95"
        >
          0
        </button>
        <button
          onClick={handleDelete}
          className="w-20 h-20 rounded-full flex items-center justify-center text-zinc-400 hover:text-white transition-colors active:scale-95"
        >
          <Delete size={28} />
        </button>
      </div>
    </motion.div>
  );
}
