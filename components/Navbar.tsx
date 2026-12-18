
// components/Navbar.tsx
import React from 'react';

type ScreenMode = 'vocab' | 'flashcard' | 'quiz';

interface Props {
  activeScreen: ScreenMode;
  onScreenChange: (mode: ScreenMode) => void;
}

export const Navbar: React.FC<Props> = ({ activeScreen, onScreenChange }) => {
  return (
    <nav className="w-full bg-[#FAF8F5] border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-4xl mx-auto px-4 py-3 flex items-center justify-between">
        <h1 className="text-xl font-bold text-[#2D3142]">Vocab Studio</h1>
        <div className="flex space-x-2 bg-gray-100 p-1 rounded-xl">
          <button
            onClick={() => onScreenChange('vocab')}
            className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-all ${
              activeScreen === 'vocab'
                ? 'bg-white text-[#2D3142] shadow-sm'
                : 'text-gray-500 hover:text-gray-900'
            }`}
          >
            คลังคำ
          </button>
          <button
            onClick={() => onScreenChange('flashcard')}
            className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-all ${
              activeScreen === 'flashcard'
                ? 'bg-white text-[#2D3142] shadow-sm'
                : 'text-gray-500 hover:text-gray-900'
            }`}
          >
            แฟลชการ์ด
          </button>
          <button
            onClick={() => onScreenChange('quiz')}
            className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-all ${
              activeScreen === 'quiz'
                ? 'bg-white text-[#2D3142] shadow-sm'
                : 'text-gray-500 hover:text-gray-900'
            }`}
          >
            ควิซ
          </button>
        </div>
      </div>
    </nav>
  );
};
