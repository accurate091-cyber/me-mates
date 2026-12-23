import React from 'react';
import type { ScreenMode } from './Navbar';
import type { ThemeId } from '../themes';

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
  activeScreen: ScreenMode;
  themes: ThemeOption[];
  themeId: ThemeId;
  onThemeChange: (id: ThemeId) => void;
  onUsernameChange: (name: string) => void;
  onNavigate: (screen: ScreenMode) => void;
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

export function AppHeader({
  isLandscape,
  username,
  avatarId,
  streak,
  pixieDust,
  darkMode,
  onNavigate,
  onOpenProfile,
  onOpenStreak,
  onOpenPixie,
}: AppHeaderProps) {
  const glyph = (avatarId && AVATAR_GLYPHS[avatarId]) || '⭐';

  return (
    <header
      className={`top-nav ${isLandscape ? 'is-visible' : ''} w-full border-b backdrop-blur-md ${
        darkMode
          ? 'border-white/10 bg-[#1e1a17]/85 text-white'
          : 'border-black/10 bg-[#f7f3eb]/90 text-[#2D3142]'
      }`}
    >
      <div className="mx-auto flex w-full max-w-5xl items-center justify-between gap-2 px-3 py-2">
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="shrink-0 cursor-pointer text-sm font-extrabold tracking-tight"
        >
          Vocab Studio
        </button>

        <div className="flex items-center gap-1.5 overflow-x-auto sm:gap-2">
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
            className={`flex cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-full border px-2.5 py-1 text-xs font-semibold ${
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
