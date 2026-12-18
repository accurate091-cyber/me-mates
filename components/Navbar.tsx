// components/Navbar.tsx
import React, { useState, useEffect, useRef } from 'react';

export type ScreenMode =
  | 'vocab'
  | 'flashcard'
  | 'quiz'
  | 'ipa'
  | 'tense'
  | 'pos'
  | 'advanced'
  | 'connectors'
  | 'collocations';

export type FontSizeOption = 'sm' | 'md' | 'lg';

type MenuSection = 'profile' | 'theme' | 'font' | null;

interface ThemeOption {
  id: string;
  name: string;
  dot: string;
  isDark?: boolean;
}

interface ProgressStats {
  total: number;
  mastered: number;
  learning: number;
  newCount: number;
}

interface NavbarProps {
  activeScreen: ScreenMode;
  onScreenChange: (screen: ScreenMode) => void;
  themes: ThemeOption[];
  themeId: string;
  onThemeChange: (id: any) => void;
  username: string;
  onUsernameChange: (name: string) => void;
  stats?: ProgressStats;
}

const MAIN_NAV_ITEMS: { id: ScreenMode; label: string }[] = [
  { id: 'vocab', label: 'คลังคำ' },
  { id: 'flashcard', label: 'แฟลชการ์ด' },
  { id: 'quiz', label: 'เกม' },
];

const GUIDE_ITEMS: { id: ScreenMode; label: string }[] = [
  { id: 'ipa', label: 'คู่มือ IPA' },
  { id: 'tense', label: 'คู่มือ Tense' },
  { id: 'pos', label: 'Part of Speech' },
  { id: 'advanced', label: 'โครงสร้างประโยคขั้นสูง' },
  { id: 'connectors', label: 'การเชื่อมโยงประโยค' },
  { id: 'collocations', label: 'คำศัพท์คู่ใช้ร่วม' },
];

const FONT_SIZE_OPTIONS: {
  id: FontSizeOption;
  label: string;
  sample: string;
  px: string;
}[] = [
  { id: 'sm', label: 'เล็ก', sample: 'A-', px: '14px' },
  { id: 'md', label: 'ปกติ', sample: 'A', px: '16px' },
  { id: 'lg', label: 'ใหญ่', sample: 'A+', px: '18px' },
];

const DARK_THEME_KEYWORDS = [
  'dark',
  'black',
  'night',
  'midnight',
  'obsidian',
  'forest-sage',
  'plum-dusk',
  'charcoal',
  'noir',
];

const FONT_STORAGE_KEY = 'vocab-studio-font-size';

export function Navbar({
  activeScreen,
  onScreenChange,
  themes,
  themeId,
  onThemeChange,
  username,
  onUsernameChange,
}: NavbarProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isGuideOpen, setIsGuideOpen] = useState(false);
  const [openSection, setOpenSection] = useState<MenuSection>('profile');
  const [draftName, setDraftName] = useState(username);
  const [fontSize, setFontSize] = useState<FontSizeOption>(() => {
    if (typeof window === 'undefined') return 'md';
    const saved = localStorage.getItem(FONT_STORAGE_KEY) as FontSizeOption | null;
    return saved === 'sm' || saved === 'md' || saved === 'lg' ? saved : 'md';
  });
  const guideRef = useRef<HTMLDivElement>(null);

  const isGuideActive = GUIDE_ITEMS.some((item) => item.id === activeScreen);
  const activeTheme = themes.find((t) => t.id === themeId);

  // ตรวจจับว่าเป็นธีมโทนเข้มหรือไม่
  const isDarkTheme = Boolean(
    activeTheme?.isDark ||
      DARK_THEME_KEYWORDS.some((kw) =>
        (activeTheme?.id ?? themeId).toLowerCase().includes(kw)
      )
  );

  // ชุดสีผิวสัมผัส: ธีมปกติใช้ขาว, ธีมเข้มเปลี่ยนเป็นครีมนวลถนอมสายตา
  const surfaceHeader = isDarkTheme
    ? 'bg-[#FBF7EE]/90 border-[#E8DEC8]'
    : 'bg-white/80 border-gray-100';
  const surfacePopup = isDarkTheme
    ? 'bg-[#FBF7EE] border-[#E3D7BE]'
    : 'bg-white border-gray-200';
  const surfaceSubtle = isDarkTheme
    ? 'bg-[#F4EDE0]/70 border-[#E3D7BE]'
    : 'bg-gray-50/50 border-gray-100';
  const surfacePill = isDarkTheme
    ? 'bg-[#FBF7EE] text-[#2D2A24] shadow-sm'
    : 'bg-white text-[#2D3142] shadow-sm';
  const surfaceButton = isDarkTheme
    ? 'bg-[#FBF7EE] border-[#E3D7BE] hover:bg-[#F4EDE0]'
    : 'bg-white border-gray-200 hover:bg-gray-50';
  const surfaceInput = isDarkTheme
    ? 'bg-[#FFFDF7] border-[#DFD2B7] text-[#2D2A24]'
    : 'bg-white border-gray-200 text-[#2D3142]';
  const navTrack = isDarkTheme ? 'bg-[#EFE7D6]/85' : 'bg-gray-100/80';
  const dividerColor = isDarkTheme ? 'border-[#E8DEC8]' : 'border-gray-100';
  const textPrimary = isDarkTheme ? 'text-[#2D2A24]' : 'text-[#2D3142]';
  const textMuted = isDarkTheme ? 'text-[#6B6254]' : 'text-gray-500';
  const hoverItem = isDarkTheme ? 'hover:bg-[#F1E8D6]' : 'hover:bg-gray-50';

  useEffect(() => {
    setDraftName(username);
  }, [username]);

  // ปรับขนาดตัวอักษรทั้งหน้าและบันทึกค่าไว้
  useEffect(() => {
    const selected = FONT_SIZE_OPTIONS.find((opt) => opt.id === fontSize);
    if (selected) {
      document.documentElement.style.fontSize = selected.px;
      localStorage.setItem(FONT_STORAGE_KEY, fontSize);
    }
  }, [fontSize]);

  // ปิดดรอปดาวน์คู่มือเมื่อแตะพื้นที่อื่น
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (guideRef.current && !guideRef.current.contains(e.target as Node)) {
        setIsGuideOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const toggleSection = (section: MenuSection) => {
    setOpenSection((prev) => (prev === section ? null : section));
  };

  const handleSaveName = () => {
    const trimmed = draftName.trim();
    onUsernameChange(trimmed || 'ผู้เรียน');
  };

  const handleSelectGuide = (id: ScreenMode) => {
    onScreenChange(id);
    setIsGuideOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-20 backdrop-blur border-b transition-colors ${surfaceHeader}`}
    >
      <div className="max-w-2xl mx-auto px-6 h-14 flex items-center justify-between gap-2">
        <h1 className={`font-extrabold text-lg whitespace-nowrap ${textPrimary}`}>
          Vocab Studio
        </h1>

        <div className="flex items-center gap-2 min-w-0">
          <nav className={`flex items-center gap-1 p-1 rounded-xl ${navTrack}`}>
            {MAIN_NAV_ITEMS.map((item) => {
              const isActive = item.id === activeScreen;
              return (
                <button
                  key={item.id}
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

            {/* ดรอปดาวน์คู่มือ */}
            <div className="relative" ref={guideRef}>
              <button
                type="button"
                onClick={() => {
                  setIsGuideOpen((prev) => !prev);
                  setIsMenuOpen(false);
                }}
                className={`px-3 py-1 rounded-lg text-xs font-semibold whitespace-nowrap transition-all flex items-center gap-1 ${
                  isGuideActive || isGuideOpen
                    ? surfacePill
                    : `${textMuted} hover:${textPrimary}`
                }`}
              >
                <span>คู่มือ</span>
                <span className="text-[9px]">{isGuideOpen ? '▲' : '▼'}</span>
              </button>

              {isGuideOpen && (
                <div
                  className={`absolute right-0 mt-2 w-52 border rounded-2xl shadow-xl p-1.5 z-30 space-y-0.5 ${surfacePopup}`}
                >
                  {GUIDE_ITEMS.map((item) => {
                    const isActive = item.id === activeScreen;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => handleSelectGuide(item.id)}
                        className={`w-full text-left px-3 py-2 rounded-xl text-xs transition-colors flex items-center justify-between ${
                          isActive
                            ? `${isDarkTheme ? 'bg-[#EFE7D6]' : 'bg-gray-100'} ${textPrimary} font-bold`
                            : `${textMuted} ${hoverItem} font-medium`
                        }`}
                      >
                        <span>{item.label}</span>
                        {isActive && <span className="text-[10px]">✓</span>}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </nav>

          {/* ปุ่มขีด 3 ขีด */}
          <div className="relative shrink-0">
            <button
              type="button"
              onClick={() => {
                setIsMenuOpen((prev) => !prev);
                setIsGuideOpen(false);
              }}
              className={`w-9 h-9 rounded-xl border flex flex-col items-center justify-center gap-1 transition-colors ${surfaceButton}`}
              aria-label="เปิดเมนู"
              title="เมนูผู้ใช้ / ธีม / ขนาดตัวอักษร"
            >
              <span className={`w-4 h-0.5 rounded-full ${isDarkTheme ? 'bg-[#2D2A24]' : 'bg-[#2D3142]'}`} />
              <span className={`w-4 h-0.5 rounded-full ${isDarkTheme ? 'bg-[#2D2A24]' : 'bg-[#2D3142]'}`} />
              <span className={`w-4 h-0.5 rounded-full ${isDarkTheme ? 'bg-[#2D2A24]' : 'bg-[#2D3142]'}`} />
            </button>

            {isMenuOpen && (
              <div
                className={`absolute right-0 mt-2 w-72 border rounded-2xl shadow-xl p-2 z-30 space-y-1.5 ${surfacePopup}`}
              >
                {/* หัวเมนู + ปุ่มปิด */}
                <div className={`flex items-center justify-between px-2.5 pt-1 pb-1.5 border-b ${dividerColor}`}>
                  <span className={`text-xs font-bold truncate ${textPrimary}`}>
                    สวัสดี, {username || 'ผู้เรียน'}
                  </span>
                  <button
                    type="button"
                    onClick={() => setIsMenuOpen(false)}
                    className={`text-xs px-1 ${textMuted} hover:${textPrimary}`}
                    title="ปิดเมนู"
                  >
                    ✕
                  </button>
                </div>

                {/* 1. เมนูชื่อผู้ใช้ */}
                <div className={`border rounded-xl overflow-hidden ${dividerColor}`}>
                  <button
                    type="button"
                    onClick={() => toggleSection('profile')}
                    className={`w-full px-3 py-2 flex items-center justify-between text-xs font-semibold ${textPrimary} ${hoverItem}`}
                  >
                    <span>👤 ชื่อผู้ใช้</span>
                    <span className={`text-[10px] ${textMuted}`}>
                      {openSection === 'profile' ? '▲' : '▼'}
                    </span>
                  </button>

                  {openSection === 'profile' && (
                    <div className={`px-3 pb-3 pt-1 space-y-2 border-t ${surfaceSubtle}`}>
                      <input
                        type="text"
                        value={draftName}
                        onChange={(e) => setDraftName(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') handleSaveName();
                        }}
                        placeholder="กรอกชื่อของคุณ..."
                        className={`w-full px-2.5 py-1.5 text-xs border rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-200 ${surfaceInput}`}
                      />
                      <button
                        type="button"
                        onClick={handleSaveName}
                        className={`w-full py-1.5 rounded-lg text-white text-xs font-bold hover:opacity-90 ${
                          isDarkTheme ? 'bg-[#3D362B]' : 'bg-[#2D3142]'
                        }`}
                      >
                        บันทึกชื่อ
                      </button>
                    </div>
                  )}
                </div>

                {/* 2. เมนูธีมสี (ถาดจานสีน้ำ) */}
                <div className={`border rounded-xl overflow-hidden ${dividerColor}`}>
                  <button
                    type="button"
                    onClick={() => toggleSection('theme')}
                    className={`w-full px-3 py-2 flex items-center justify-between text-xs font-semibold ${textPrimary} ${hoverItem}`}
                  >
                    <span>🎨 ธีมสี</span>
                    <span className={`text-[10px] ${textMuted}`}>
                      {openSection === 'theme' ? '▲' : '▼'}
                    </span>
                  </button>

                  {openSection === 'theme' && (
                    <div className={`p-3 border-t ${surfaceSubtle}`}>
                      <div className="grid grid-cols-6 gap-2">
                        {themes.map((t) => {
                          const isActive = t.id === themeId;
                          return (
                            <button
                              key={t.id}
                              type="button"
                              onClick={() => onThemeChange(t.id)}
                              className={`w-8 h-8 rounded-full border-2 transition-all relative flex items-center justify-center mx-auto ${
                                isActive
                                  ? `${isDarkTheme ? 'border-[#3D362B]' : 'border-[#2D3142]'} scale-110 shadow-sm`
                                  : `${isDarkTheme ? 'border-[#FBF7EE]' : 'border-white'} hover:scale-105 shadow-sm`
                              }`}
                              title={t.name}
                              aria-label={t.name}
                            >
                              <span className={`w-6 h-6 rounded-full ${t.dot}`} />
                              {isActive && (
                                <span className="absolute inset-0 flex items-center justify-center text-[10px] text-white font-bold drop-shadow-[0_1px_2px_rgba(0,0,0,0.65)]">
                                  ✓
                                </span>
                              )}
                            </button>
                          );
                        })}
                      </div>

                      {/* แสดงเฉพาะชื่อธีมที่กำลังเลือกอยู่ */}
                      {activeTheme && (
                        <div
                          className={`mt-2.5 flex items-center justify-center gap-1.5 px-2.5 py-1.5 border rounded-lg ${surfaceInput}`}
                        >
                          <span className={`w-2.5 h-2.5 rounded-full shrink-0 ${activeTheme.dot}`} />
                          <span className={`text-xs font-semibold truncate ${textPrimary}`}>
                            {activeTheme.name}
                          </span>
                        </div>
                      )}
                    </div>
                  )}
                </div>

                {/* 3. เมนูขนาดตัวอักษร */}
                <div className={`border rounded-xl overflow-hidden ${dividerColor}`}>
                  <button
                    type="button"
                    onClick={() => toggleSection('font')}
                    className={`w-full px-3 py-2 flex items-center justify-between text-xs font-semibold ${textPrimary} ${hoverItem}`}
                  >
                    <span>🔠 ขนาดตัวอักษร</span>
                    <span className={`text-[10px] ${textMuted}`}>
                      {openSection === 'font' ? '▲' : '▼'}
                    </span>
                  </button>

                  {openSection === 'font' && (
                    <div className={`p-2.5 border-t ${surfaceSubtle}`}>
                      <div className="grid grid-cols-3 gap-1.5">
                        {FONT_SIZE_OPTIONS.map((opt) => {
                          const isActive = fontSize === opt.id;
                          return (
                            <button
                              key={opt.id}
                              type="button"
                              onClick={() => setFontSize(opt.id)}
                              className={`py-1.5 rounded-lg border text-xs transition-all flex flex-col items-center gap-0.5 ${
                                isActive
                                  ? `${isDarkTheme ? 'bg-[#3D362B] border-[#3D362B]' : 'bg-[#2D3142] border-[#2D3142]'} text-white font-bold shadow-sm`
                                  : `${surfaceInput} hover:opacity-85`
                              }`}
                            >
                              <span className="font-bold leading-none">{opt.sample}</span>
                              <span className="text-[10px] leading-none opacity-85">{opt.label}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>

                {/* เวอร์ชัน */}
                <p className={`text-[10px] text-center pt-1 ${textMuted}`}>
                  เวอร์ชัน 1.5.0
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
