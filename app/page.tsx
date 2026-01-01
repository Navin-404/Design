'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Palette } from 'lucide-react';
import DarkCryptoDashboard from './components/DarkCryptoDashboard';

import GlassmorphismDashboard from './components/GlassmorphismDashboard'; 
import CleanLightDashboard from './components/CleanLightDashboard';

type Theme = 'dark-crypto' | 'glassmorphism' | 'clean-light'; 

export default function Home() {
  const [theme, setTheme] = useState<Theme>('glassmorphism'); // Set as default
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const themes: { id: Theme; label: string }[] = [
    { id: 'dark-crypto', label: 'Dark Crypto' },
    { id: 'glassmorphism', label: 'Glassmorphism' }, 
    { id: 'clean-light', label: 'Clean Light' },
  ];

  return (
    <main className="relative min-h-screen bg-black"> {/* Ensure bg is black for the glass effect */}
      {/* Floating Switcher - Unchanged */}
      <div className="fixed top-4 right-4 z-50">
        <div className="relative">
          <button
            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
            className="flex items-center gap-2 px-4 py-2 bg-black/80 backdrop-blur-md border border-white/20 rounded-full text-sm font-medium text-white hover:bg-black transition-colors shadow-lg"
          >
            <Palette size={16} />
            <span>Switch Theme</span>
          </button>
          <AnimatePresence>
            {isDropdownOpen && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="absolute right-0 mt-2 w-56 bg-[#1A1B23]/90 backdrop-blur-xl border border-white/10 rounded-xl shadow-2xl overflow-hidden"
              >
                {themes.map((t) => (
                  <button
                    key={t.id}
                    onClick={() => {
                      setTheme(t.id);
                      setIsDropdownOpen(false);
                    }}
                    className={`block w-full text-left px-4 py-3 text-sm transition-colors ${
                      theme === t.id
                        ? 'bg-white/10 text-white font-medium'
                        : 'text-white/60 hover:bg-white/5 hover:text-white'
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={theme}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="h-full"
        >
          {theme === 'dark-crypto' && <DarkCryptoDashboard />}
          {theme === 'glassmorphism' && <GlassmorphismDashboard />} 
          {theme === 'clean-light' && <CleanLightDashboard />}
        </motion.div>
      </AnimatePresence>
    </main>
  );
}