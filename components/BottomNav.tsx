import React from 'react';
import type { ScreenMode } from './Navbar';

interface BottomNavProps {
  activeScreen: ScreenMode;
  onScreenChange: (screen: ScreenMode) => void;
  onOpenSettings: () => void;
  className?: string;
}

export function BottomNav({
  activeScreen,
  onScreenChange,
  onOpenSettings,
  className = '',
}: BottomNavProps) {
  const navItems: Array<{ id: ScreenMode; label: string; icon: string }> = [
    { id: 'home', label: 'หน้าหลัก', icon: '🏠' },
    { id: 'vocab', label: 'คลังคำ', icon: '📖' },
    { id: 'flashcard', label: 'แฟลชการ์ด', icon: '🗂️' },
    { id: 'quiz', label: 'ฝึกฝน', icon: '⭐' },
  ];

  return (
    <div
      className={`pointer-events-none fixed inset-x-0 bottom-0 z-40 flex justify-center px-3 pb-[calc(env(safe-area-inset-bottom)+8px)] ${className}`}
    >
      <nav
        aria-label="Bottom Navigation"
        style={{
          position: 'relative',
          left: 'auto',
          right: 'auto',
          width: '100%',
          maxWidth: '42rem',
        }}
        className="pointer-events-auto rounded-2xl border border-black/10 bg-[#F7F3EA]/95 shadow-lg backdrop-blur"
      >
        <div className="grid h-16 grid-cols-5 px-1">
          {navItems.map((item) => {
            const isActive = activeScreen === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onScreenChange(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`flex min-w-0 flex-col items-center justify-center gap-0.5 rounded-xl px-1 text-[11px] font-semibold transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-black/5 text-[#2D3142]'
                    : 'text-[#2D3142]/55 hover:bg-black/[0.03] hover:text-[#2D3142]'
                }`}
              >
                <span className="text-lg leading-none">{item.icon}</span>
                <span className="w-full truncate text-center">{item.label}</span>
              </button>
            );
          })}

          <button
            type="button"
            onClick={onOpenSettings}
            className="flex min-w-0 flex-col items-center justify-center gap-0.5 rounded-xl px-1 text-[11px] font-semibold text-[#2D3142]/55 transition-colors hover:bg-black/[0.03] hover:text-[#2D3142] cursor-pointer"
          >
            <span className="text-lg leading-none">⚙️</span>
            <span className="w-full truncate text-center">ตั้งค่า</span>
          </button>
        </div>
      </nav>
    </div>
  );
}
