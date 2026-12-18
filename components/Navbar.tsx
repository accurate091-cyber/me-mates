// components/Navbar.tsx
import React from 'react';

type ScreenMode = 'vocab' | 'flashcard' | 'quiz' | 'ipa';

interface NavbarProps {
  activeScreen: ScreenMode;
  onScreenChange: (screen: ScreenMode) => void;
}

const NAV_ITEMS: { id: ScreenMode; label: string }[] = [
  { id: 'vocab', label: 'คลังคำ' },
  { id: 'flashcard', label: 'แฟลชการ์ด' },
  { id: 'quiz', label: 'ควิซ' },
  { id: 'ipa', label: 'คู่มือ IPA' },
];

export function Navbar({ activeScreen, onScreenChange }: NavbarProps) {
  return (
    <header className="sticky top-0 z-10 bg-white/80 backdrop-blur border-b border-gray-100">
      <div className="max-w-2xl mx-auto px-6 h-14 flex items-center justify-between gap-3">
        <h1 className="font-extrabold text-lg text-[#2D3142] whitespace-nowrap">
          Vocab Studio
        </h1>

        <nav className="flex items-center gap-1 bg-gray-100/80 p-1 rounded-xl overflow-x-auto">
          {NAV_ITEMS.map((item) => {
            const isActive = item.id === activeScreen;
            return (
              <button
                key={item.id}
                onClick={() => onScreenChange(item.id)}
                className={`px-3 py-1 rounded-lg text-xs font-semibold whitespace-nowrap transition-all ${
                  isActive
                    ? 'bg-white text-[#2D3142] shadow-sm'
                    : 'text-gray-500 hover:text-[#2D3142]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
