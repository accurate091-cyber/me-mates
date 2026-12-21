import React from 'react';
import type { ScreenMode } from './Navbar';

interface BottomNavProps {
  activeScreen: ScreenMode;
  onScreenChange: (screen: ScreenMode) => void;
  onOpenSettings: () => void;
}

export function BottomNav({
  activeScreen,
  onScreenChange,
  onOpenSettings,
}: BottomNavProps) {
  const navItems: Array<{ id: ScreenMode; label: string; icon: string }> = [
    { id: 'home', label: 'หน้าหลัก', icon: '🏠' },
    { id: 'vocab', label: 'คลังคำ', icon: '📖' },
    { id: 'flashcard', label: 'แฟลชการ์ด', icon: '🗂️' },
    { id: 'quiz', label: 'ฝึกฝน', icon: '⭐' },
  ];

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 z-40 border-t border-black/10 bg-[#F7F3EA]/95 pb-[env(safe-area-inset-bottom)] backdrop-blur">
      <div className="grid grid-cols-5 h-16">
        {navItems.map((item) => {
          const isActive = activeScreen === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onScreenChange(item.id)}
              className={`flex flex-col items-center justify-center gap-0.5 text-[11px] font-semibold cursor-pointer ${
                isActive ? 'text-[#2D3142]' : 'text-[#2D3142]/50'
              }`}
            >
              <span className="text-lg leading-none">{item.icon}</span>
              <span>{item.label}</span>
            </button>
          );
        })}

        {/* ปุ่มที่ 5: ตั้งค่า (รวม โปรไฟล์ / ธีม / เสียง / ขนาดตัวอักษร) */}
        <button
          type="button"
          onClick={onOpenSettings}
          className="flex flex-col items-center justify-center gap-0.5 text-[11px] font-semibold text-[#2D3142]/50 hover:text-[#2D3142] cursor-pointer"
        >
          <span className="text-lg leading-none">⚙️</span>
          <span>ตั้งค่า</span>
        </button>
      </div>
    </nav>
  );
}
