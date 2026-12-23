import React from 'react';
import type { ScreenMode } from './Navbar';
import type { ThemeId } from '../themes';

export type HeaderScreenMode = ScreenMode | 'practice' | 'profile';

interface ThemeOption {
  id: ThemeId;
  name: string;
}

interface StatsSummary {
  total: number;
  mastered: number;
  learning: number;
  newCount: number;
}

interface AppHeaderProps {
  isLandscape: boolean;
  username: string;
  avatarId?: string;
  streak: number;
  pixieDust: number;
  stats: StatsSummary;
  darkMode: boolean;
  activeScreen: HeaderScreenMode;
  themes: ThemeOption[];
  themeId: ThemeId;
  onThemeChange: (id: ThemeId) => void;
  onUsernameChange: (name: string) => void;
  onNavigate: (screen: HeaderScreenMode) => void;
  onOpenProfile: () => void;
  onOpenStreak?: () => void;
  onOpenPixie?: () => void;
}

const AVATAR_GLYPHS: Record<string, string> = {
  'earth-wichianmaat': '🐱',
  cat: '🐱',
  fox: '🦊',
  owl: '🦉',
  star: '⭐',
};

const NAV_ITEMS: Array<{ id: HeaderScreenMode; label: string }> = [
  { id: 'vocab', label: 'คลังศัพท์' },
  { id: 'flashcard', label: 'แฟลชการ์ด' },
  { id: 'practice', label: 'ฝึกฝน' },
  { id: 'profile', label: 'โปรไฟล์' },
];

export function AppHeader({
  isLandscape,
  username,
  avatarId,
  streak,
  pixieDust,
  darkMode,
  activeScreen,
  onNavigate,
  onOpenProfile,
  onOpenStreak,
  onOpenPixie,
}: AppHeaderProps) {
  const glyph = (avatarId && AVATAR_GLYPHS[avatarId]) || '⭐';

  return (
    <header
      className={`top-nav ${isLandscape ? 'is-visible' : ''} sticky top-0 z-40 w-full border-b backdrop-blur-md ${
        darkMode
          ? 'border-white/10 bg-[#1e1a17]/90 text-white'
          : 'border-black/10 bg-[#f7f3eb]/95 text-[#2D3142]'
      }`}
    >
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-2 px-4 py-2">
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="shrink-0 cursor-pointer whitespace-nowrap px-1 text-sm font-extrabold tracking-tight"
        >
          Vocab Studio
        </button>

        {/* ซ่อน navbar ตรงกลางในโหมดแนวตั้ง / แสดงเฉพาะแนวนอนหรือจอกว้าง */}
        <nav
          aria-label="Primary navigation"
          className={`${
            isLandscape ? 'flex' : 'hidden'
          } min-w-0 items-center gap-1 overflow-x-auto rounded-full p-0.5 lg:flex`}
          style={{
            backgroundColor: darkMode
              ? 'rgba(255, 255, 255, 0.06)'
              : 'rgba(255, 255, 255, 0.65)',
          }}
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeScreen === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  if (item.id === 'profile') {
                    onOpenProfile();
                    return;
                  }
                  onNavigate(item.id);
                }}
                className="shrink-0 cursor-pointer whitespace-nowrap rounded-full px-3 py-1 text-xs font-semibold transition-all"
                style={
                  isActive
                    ? {
                        backgroundColor: 'var(--accent, #c2824f)',
                        color: 'var(--accent-contrast, #ffffff)',
                        boxShadow: '0 1px 4px rgba(0, 0, 0, 0.08)',
                      }
                    : {
                        color: darkMode
                          ? 'rgba(255, 255, 255, 0.72)'
                          : 'rgba(45, 49, 66, 0.72)',
                      }
                }
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={() => onOpenStreak?.()}
            className={`flex cursor-pointer items-center gap-1 whitespace-nowrap rounded-full px-2.5 py-1 text-[11px] font-semibold transition-transform hover:scale-105 active:scale-95 ${
              darkMode
                ? 'bg-orange-400/15 text-orange-200 hover:bg-orange-400/25'
                : 'bg-orange-50 text-orange-700 hover:bg-orange-100'
            }`}
            title="กดเพื่อดูรายละเอียด Streak"
          >
            <span>🔥</span>
            <span>{streak} วัน</span>
          </button>

          <button
            type="button"
            onClick={() => onOpenPixie?.()}
            className={`flex cursor-pointer items-center gap-1 whitespace-nowrap rounded-full px-2.5 py-1 text-[11px] font-semibold transition-transform hover:scale-105 active:scale-95 ${
              darkMode
                ? 'bg-amber-400/15 text-amber-200 hover:bg-amber-400/25'
                : 'bg-amber-50 text-amber-800 hover:bg-amber-100'
            }`}
            title="กดเพื่อดูรายละเอียด Pixie Dust"
          >
            <span>✨</span>
            <span>{pixieDust}</span>
          </button>

          <button
            type="button"
            onClick={onOpenProfile}
            className={`${
              isLandscape ? 'flex' : 'hidden'
            } lg:flex cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-full border px-2.5 py-1 text-xs font-semibold ${
              darkMode
                ? 'border-white/15 bg-white/10 text-white hover:bg-white/15'
                : 'border-black/10 bg-white text-[#2D3142] hover:bg-slate-50'
            }`}
          >
            <span className="text-sm leading-none">{glyph}</span>
            <span className="max-w-[96px] truncate">{username}</span>
          </button>
        </div>
      </div>
    </header>
  );
}
