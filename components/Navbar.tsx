import React, { useEffect, useState } from 'react';
import type { ScreenMode } from './Navbar';

interface NavbarProps {
  activeScreen: ScreenMode;
  onScreenChange: (screen: ScreenMode) => void;
  themes: Array<{ id: string; name?: string }>;
  themeId: string;
  onThemeChange: (id: any) => void;
  username: string;
  onUsernameChange: (name: string) => void;
  avatarId: string;
  stats: { total: number; mastered: number; learning: number; newCount: number };
  onOpenProfile: () => void;
}

const NAV_ITEMS: Array<{ id: ScreenMode; label: string }> = [
  { id: 'vocab', label: 'คลังคำ' },
  { id: 'flashcard', label: 'แฟลชการ์ด' },
  { id: 'quiz', label: 'เกม' },
  { id: 'spelling', label: 'สะกดคำ' },
];

export function Navbar({
  activeScreen,
  onScreenChange,
  username,
  onOpenProfile,
}: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const go = (screen: ScreenMode) => {
    onScreenChange(screen);
    setMenuOpen(false);
  };

  // ปิด dropdown อัตโนมัติถ้าหมุนจอไปเป็น md ขึ้นไป
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px)');
    const handleChange = () => {
      if (mq.matches) setMenuOpen(false);
    };
    handleChange();
    mq.addEventListener('change', handleChange);
    return () => mq.removeEventListener('change', handleChange);
  }, []);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-black/5 bg-[#F7F3EA]/95 backdrop-blur">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-2 px-3 sm:px-4">
        <button
          type="button"
          onClick={() => go('home')}
          className="min-w-0 shrink-0 truncate text-base font-extrabold text-[#2D3142] cursor-pointer"
        >
          Vocab Studio
        </button>

        {/* แสดงเฉพาะจอ md ขึ้นไป */}
        <nav className="hidden md:flex items-center gap-1">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => go(item.id)}
              className={`shrink-0 whitespace-nowrap rounded-lg px-3 py-1.5 text-sm font-semibold cursor-pointer ${
                activeScreen === item.id
                  ? 'bg-[#2D3142] text-white'
                  : 'text-[#2D3142]/80 hover:bg-black/5'
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={onOpenProfile}
            className="hidden sm:inline-flex max-w-[120px] truncate rounded-full border border-black/10 bg-white px-3 py-1 text-xs font-semibold text-[#2D3142] cursor-pointer"
          >
            {username}
          </button>

          {/* ซ่อน ☰ บนจอ md ขึ้นไป เพื่อไม่ให้ซ้ำกับแท็บแนวนอน */}
          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="เปิดเมนู"
            className="flex md:hidden h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-black/10 bg-white text-[#2D3142] cursor-pointer"
          >
            ☰
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="md:hidden border-t border-black/5 bg-[#F7F3EA] px-4 py-3 space-y-1.5">
          <button
            type="button"
            onClick={() => go('home')}
            className={`block w-full rounded-lg px-3 py-2 text-left text-sm font-semibold ${
              activeScreen === 'home' ? 'bg-[#2D3142] text-white' : 'hover:bg-black/5'
            }`}
          >
            หน้าหลัก
          </button>
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => go(item.id)}
              className={`block w-full rounded-lg px-3 py-2 text-left text-sm font-semibold ${
                activeScreen === item.id ? 'bg-[#2D3142] text-white' : 'hover:bg-black/5'
              }`}
            >
              {item.label}
            </button>
          ))}
          <button
            type="button"
            onClick={() => {
              setMenuOpen(false);
              onOpenProfile();
            }}
            className="block w-full rounded-lg px-3 py-2 text-left text-sm font-semibold text-[#4F46E5] hover:bg-black/5"
          >
            โปรไฟล์ ({username})
          </button>
        </div>
      )}
    </header>
  );
}
