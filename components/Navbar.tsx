import React, { useState, useEffect, useRef } from 'react';
import { DISPLAY_VERSION } from '../src/version';
import {
  getThemeById,
  isDarkTheme as checkIsDarkTheme,
  type ThemeConfig,
  type ThemeId,
} from '../themes';
import {
  audioService,
  type VoiceId,
} from '../services/audioService';
import { GuideDropdown } from './Navbar/GuideDropdown';
import { SettingsMenu } from './Navbar/SettingsMenu';

export type ScreenMode =
  | 'home'
  | 'vocab'
  | 'flashcard'
  | 'quiz'
  | 'spelling'
  | 'ipa'
  | 'tense'
  | 'pos'
  | 'advanced'
  | 'connectors'
  | 'collocations';

export type FontSizeOption = 'sm' | 'md' | 'lg';

interface ProgressStats {
  total: number;
  mastered: number;
  learning: number;
  newCount: number;
}

interface NavbarProps {
  activeScreen: ScreenMode;
  onScreenChange: (screen: ScreenMode) => void;
  themes: ThemeConfig[];
  themeId: ThemeId;
  onThemeChange: (id: ThemeId) => void;
  username: string;
  onUsernameChange: (name: string) => void;
  avatarId?: string;
  stats?: ProgressStats;
  onOpenProfile?: () => void;
}

const MAIN_NAV_ITEMS: { id: Exclude<ScreenMode, 'home'>; label: string }[] = [
  { id: 'vocab', label: 'คลังคำ' },
  { id: 'flashcard', label: 'แฟลชการ์ด' },
  { id: 'quiz', label: 'เกม' },
  { id: 'spelling', label: 'สะกดคำ' },
];

const GUIDE_IDS: ScreenMode[] = [
  'ipa',
  'tense',
  'pos',
  'advanced',
  'connectors',
  'collocations',
];

const FONT_SIZE_PX: Record<FontSizeOption, string> = {
  sm: '14px',
  md: '16px',
  lg: '18px',
};

const FONT_STORAGE_KEY = 'vocab-studio-font-size';

const AVATAR_EMOJI_MAP: Record<string, string> = {
  cat: '🐱',
  dog: '🐶',
  fox: '🦊',
  panda: '🐼',
  rabbit: '🐰',
  bear: '🐻',
  owl: '🦉',
  star: '⭐',
};

export function Navbar({
  activeScreen,
  onScreenChange,
  themes,
  themeId,
  onThemeChange,
  username,
  onUsernameChange,
  avatarId,
  onOpenProfile,
}: NavbarProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isGuideOpen, setIsGuideOpen] = useState(false);
  const [selectedVoice, setSelectedVoice] = useState<VoiceId>(() =>
    audioService.getVoice()
  );
  const [fontSize, setFontSize] = useState<FontSizeOption>(() => {
    if (typeof window === 'undefined') return 'md';
    const saved = localStorage.getItem(FONT_STORAGE_KEY) as FontSizeOption | null;
    return saved === 'sm' || saved === 'md' || saved === 'lg' ? saved : 'md';
  });

  const guideRef = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  const isGuideActive = GUIDE_IDS.includes(activeScreen);
  const isDarkMode = checkIsDarkTheme(themeId);
  const avatarEmoji = avatarId ? AVATAR_EMOJI_MAP[avatarId] ?? '👤' : '👤';

  const surfaceHeader = isDarkMode
    ? 'bg-[#FBF7EE]/90 border-[#E8DEC8]'
    : 'bg-white/80 border-gray-100';
  const surfacePill = isDarkMode
    ? 'bg-[#FBF7EE] text-[#2D2A24] shadow-sm'
    : 'bg-white text-[#2D3142] shadow-sm';
  const surfaceButton = isDarkMode
    ? 'bg-[#FBF7EE] border-[#E3D7BE] hover:bg-[#F4EDE0]'
    : 'bg-white border-gray-200 hover:bg-gray-50';
  const navTrack = isDarkMode ? 'bg-[#EFE7D6]/85' : 'bg-gray-100/80';
  const textPrimary = isDarkMode ? 'text-[#2D2A24]' : 'text-[#2D3142]';
  const textMuted = isDarkMode ? 'text-[#6B6254]' : 'text-gray-500';

  useEffect(() => {
    document.documentElement.style.fontSize = FONT_SIZE_PX[fontSize];
    localStorage.setItem(FONT_STORAGE_KEY, fontSize);
  }, [fontSize]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      const target = e.target as Node;
      if (guideRef.current && !guideRef.current.contains(target)) {
        setIsGuideOpen(false);
      }
      if (menuRef.current && !menuRef.current.contains(target)) {
        setIsMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSelectVoice = (voiceId: VoiceId) => {
    setSelectedVoice(voiceId);
    audioService.setVoice(voiceId);
  };

  return (
    <header
      className={`sticky top-0 z-20 backdrop-blur border-b transition-colors ${surfaceHeader}`}
    >
      <div className="max-w-2xl mx-auto px-6 h-14 flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => {
            onScreenChange('home');
            setIsGuideOpen(false);
            setIsMenuOpen(false);
          }}
          className={`font-extrabold text-lg whitespace-nowrap rounded-lg px-1.5 py-0.5 transition-opacity hover:opacity-80 cursor-pointer ${textPrimary} ${
            activeScreen === 'home' ? 'underline underline-offset-4 decoration-2' : ''
          }`}
          title="กลับหน้าโฮม"
        >
          Vocab Studio
        </button>

        <div className="flex items-center gap-2 min-w-0">
          <nav className={`flex items-center gap-1 p-1 rounded-xl ${navTrack}`}>
            {MAIN_NAV_ITEMS.map((item) => {
              const isActive = item.id === activeScreen;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    onScreenChange(item.id);
                    setIsGuideOpen(false);
                  }}
                  className={`px-3 py-1 rounded-lg text-xs font-semibold whitespace-nowrap transition-all ${
                    isActive
                      ? surfacePill
                      : `${textMuted} hover:${textPrimary}`
                  }`}
                >
                  {item.label}
                </button>
              );
            })}

            <GuideDropdown
              activeScreen={activeScreen}
              isGuideActive={isGuideActive}
              isGuideOpen={isGuideOpen}
              onToggle={() => {
                setIsGuideOpen((prev) => !prev);
                setIsMenuOpen(false);
              }}
              onSelectGuide={(id) => {
                onScreenChange(id);
                setIsGuideOpen(false);
              }}
              isDarkMode={isDarkMode}
              guideRef={guideRef}
            />
          </nav>

          <div className="relative shrink-0" ref={menuRef}>
            <button
              type="button"
              onClick={() => {
                setIsMenuOpen((prev) => !prev);
                setIsGuideOpen(false);
              }}
              className={`w-9 h-9 rounded-xl border flex flex-col items-center justify-center gap-1 transition-colors ${surfaceButton}`}
              aria-label="เปิดเมนู"
              title="เมนูผู้ใช้ / เสียงอ่าน / ธีม / ขนาดตัวอักษร"
            >
              <span className={`w-4 h-0.5 rounded-full ${isDarkMode ? 'bg-[#2D2A24]' : 'bg-[#2D3142]'}`} />
              <span className={`w-4 h-0.5 rounded-full ${isDarkMode ? 'bg-[#2D2A24]' : 'bg-[#2D3142]'}`} />
              <span className={`w-4 h-0.5 rounded-full ${isDarkMode ? 'bg-[#2D2A24]' : 'bg-[#2D3142]'}`} />
            </button>

            {isMenuOpen && (
              <div
                className={`absolute right-0 mt-2 w-64 rounded-2xl border backdrop-blur shadow-lg p-2 z-30 ${
                  isDarkMode
                    ? 'bg-[#FBF7EE]/95 border-[#E3D7BE]'
                    : 'bg-white/95 border-gray-200'
                }`}
              >
                <button
                  type="button"
                  onClick={() => {
                    setIsMenuOpen(false);
                    onOpenProfile?.();
                  }}
                  className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-semibold transition-colors cursor-pointer ${textPrimary} hover:bg-black/5`}
                >
                  <span className="flex items-center gap-2">
                    <span className="text-base leading-none">{avatarEmoji}</span>
                    <span>โปรไฟล์</span>
                  </span>
                  <span className={`text-xs truncate max-w-[110px] ${textMuted}`}>
                    @{username}
                  </span>
                </button>

                <div
                  className={`my-1 border-t ${
                    isDarkMode ? 'border-[#E8DEC8]' : 'border-gray-100'
                  }`}
                />

                <SettingsMenu
                  username={username}
                  onUsernameChange={onUsernameChange}
                  selectedVoice={selectedVoice}
                  onVoiceChange={handleSelectVoice}
                  themes={themes}
                  themeId={themeId}
                  onThemeChange={onThemeChange}
                  fontSize={fontSize}
                  onFontSizeChange={setFontSize}
                  isDarkMode={isDarkMode}
                  onClose={() => setIsMenuOpen(false)}
                />
              </div>
            )}
          </div>
        </div>
      </div>

      {/* เวอร์ชัน {DISPLAY_VERSION} สามารถส่งต่อให้ SettingsMenu แสดงด้านล่างสุดได้เช่นกัน */}
    </header>
  );
}
