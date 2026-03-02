import React, { useState, useEffect } from 'react';
import Dashboard from './components/Dashboard';
import CreateRoutine from './components/CreateRoutine';
import ScheduleBlock from './components/ScheduleBlock';
import AccessDenied from './components/AccessDenied';
import AIVerification from './components/AIVerification';
import Success from './components/Success';
import Register from './components/Register';
import LockScreen from './components/LockScreen';
import Profile from './components/Profile';
import CalendarScreen from './components/CalendarScreen';
import { AnimatePresence } from 'motion/react';

export type Screen = 'register' | 'lock_screen' | 'dashboard' | 'create_routine' | 'schedule_block' | 'access_denied' | 'ai_verification' | 'success' | 'profile' | 'calendar';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('dashboard');
  const [isAuthChecked, setIsAuthChecked] = useState(false);

  useEffect(() => {
    const user = localStorage.getItem('enforcer_user');
    if (!user) {
      setCurrentScreen('register');
    } else {
      setCurrentScreen('lock_screen');
    }
    setIsAuthChecked(true);
  }, []);

  const navigate = (screen: Screen) => setCurrentScreen(screen);

  if (!isAuthChecked) return null;

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-50 font-sans selection:bg-emerald-500/30">
      <div className="max-w-md mx-auto min-h-screen relative overflow-hidden bg-zinc-950 shadow-2xl">
        <AnimatePresence mode="wait">
          {currentScreen === 'register' && <Register key="register" navigate={navigate} />}
          {currentScreen === 'lock_screen' && <LockScreen key="lock_screen" navigate={navigate} />}
          {currentScreen === 'dashboard' && <Dashboard key="dashboard" navigate={navigate} />}
          {currentScreen === 'profile' && <Profile key="profile" navigate={navigate} />}
          {currentScreen === 'calendar' && <CalendarScreen key="calendar" navigate={navigate} />}
          {currentScreen === 'create_routine' && <CreateRoutine key="create_routine" navigate={navigate} />}
          {currentScreen === 'schedule_block' && <ScheduleBlock key="schedule_block" navigate={navigate} />}
          {currentScreen === 'access_denied' && <AccessDenied key="access_denied" navigate={navigate} />}
          {currentScreen === 'ai_verification' && <AIVerification key="ai_verification" navigate={navigate} />}
          {currentScreen === 'success' && <Success key="success" navigate={navigate} />}
        </AnimatePresence>
      </div>
    </div>
  );
}
