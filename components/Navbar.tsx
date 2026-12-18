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

type MenuSection = 'profile' | 'theme' | null;

interface ThemeOption {
  id: string;
  name: string;
  dot: string;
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
  const guideRef = useRef<HTMLDivElement>(null);

  const isGuideActive = GUIDE_ITEMS.some((item) => item.id === activeScreen);
  const activeTheme = themes.find((t) => t.id === themeId);

  useEffect(() => {
    setDraftName(username);
  }, [username]);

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
    <header className="sticky top-0 z-20 bg-white/80 backdrop-blur border-b border-gray-100">
      <div className="max-w-2xl mx-auto px-6 h-14 flex items-center justify-between gap-2">
        <h1 className="font-extrabold text-lg text-[#2D3142] whitespace-nowrap">
          Vocab Studio
        </h1>

        <div className="flex items-center gap-2 min-w-0">
          <nav className="flex items-center gap-1 bg-gray-100/80 p-1 rounded-xl">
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
                      ? 'bg-white text-[#2D3142] shadow-sm'
                      : 'text-gray-500 hover:text-[#2D3142]'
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
                    ? 'bg-white text-[#2D3142] shadow-sm'
                    : 'text-gray-500 hover:text-[#2D3142]'
                }`}
              >
                <span>คู่มือ</span>
                <span className="text-[9px]">{isGuideOpen ? '▲' : '▼'}</span>
              </button>

              {isGuideOpen && (
                <div className="absolute right-0 mt-2 w-52 bg-white border border-gray-200 rounded-2xl shadow-xl p-1.5 z-30 space-y-0.5">
                  {GUIDE_ITEMS.map((item) => {
                    const isActive = item.id === activeScreen;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => handleSelectGuide(item.id)}
                        className={`w-full text-left px-3 py-2 rounded-xl text-xs transition-colors flex items-center justify-between ${
                          isActive
                            ? 'bg-gray-100 text-[#2D3142] font-bold'
                            : 'text-gray-600 hover:bg-gray-50 font-medium'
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
              className="w-9 h-9 rounded-xl border border-gray-200 bg-white hover:bg-gray-50 flex flex-col items-center justify-center gap-1 transition-colors"
              aria-label="เปิดเมนู"
              title="เมนูผู้ใช้ / ธีม"
            >
              <span className="w-4 h-0.5 bg-[#2D3142] rounded-full" />
              <span className="w-4 h-0.5 bg-[#2D3142] rounded-full" />
              <span className="w-4 h-0.5 bg-[#2D3142] rounded-full" />
            </button>

            {isMenuOpen && (
              <div className="absolute right-0 mt-2 w-72 bg-white border border-gray-200 rounded-2xl shadow-xl p-2 z-30 space-y-1.5">
                {/* หัวเมนู + ปุ่มปิด */}
                <div className="flex items-center justify-between px-2.5 pt-1 pb-1.5 border-b border-gray-100">
                  <span className="text-xs font-bold text-[#2D3142] truncate">
                    สวัสดี, {username || 'ผู้เรียน'}
                  </span>
                  <button
                    type="button"
                    onClick={() => setIsMenuOpen(false)}
                    className="text-xs text-gray-400 hover:text-gray-700 px-1"
                    title="ปิดเมนู"
                  >
                    ✕
                  </button>
                </div>

                {/* 1. เมนูชื่อผู้ใช้ */}
                <div className="border border-gray-100 rounded-xl overflow-hidden">
                  <button
                    type="button"
                    onClick={() => toggleSection('profile')}
                    className="w-full px-3 py-2 flex items-center justify-between text-xs font-semibold text-[#2D3142] hover:bg-gray-50"
                  >
                    <span>👤 ชื่อผู้ใช้</span>
                    <span className="text-[10px] text-gray-400">
                      {openSection === 'profile' ? '▲' : '▼'}
                    </span>
                  </button>

                  {openSection === 'profile' && (
                    <div className="px-3 pb-3 pt-1 space-y-2 border-t border-gray-100 bg-gray-50/50">
                      <input
                        type="text"
                        value={draftName}
                        onChange={(e) => setDraftName(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') handleSaveName();
                        }}
                        placeholder="กรอกชื่อของคุณ..."
                        className="w-full px-2.5 py-1.5 text-xs bg-white border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-200"
                      />
                      <button
                        type="button"
                        onClick={handleSaveName}
                        className="w-full py-1.5 rounded-lg bg-[#2D3142] text-white text-xs font-bold hover:opacity-90"
                      >
                        บันทึกชื่อ
                      </button>
                    </div>
                  )}
                </div>

                {/* 2. เมนูธีมสี (ถาดจานสีน้ำ) */}
                <div className="border border-gray-100 rounded-xl overflow-hidden">
                  <button
                    type="button"
                    onClick={() => toggleSection('theme')}
                    className="w-full px-3 py-2 flex items-center justify-between text-xs font-semibold text-[#2D3142] hover:bg-gray-50"
                  >
                    <span>🎨 ธีมสี</span>
                    <span className="text-[10px] text-gray-400">
                      {openSection === 'theme' ? '▲' : '▼'}
                    </span>
                  </button>

                  {openSection === 'theme' && (
                    <div className="p-3 border-t border-gray-100 bg-gray-50/50">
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
                                  ? 'border-[#2D3142] scale-110 shadow-sm'
                                  : 'border-white hover:scale-105 shadow-sm'
                              }`}
                              title={t.name}
                              aria-label={t.name}
                            >
                              <span className={`w-6 h-6 rounded-full ${t.dot}`} />
                              {isActive && (
                                <span className="absolute inset-0 flex items-center justify-center text-[10px] text-[#2D3142] font-bold drop-shadow-[0_0_2px_rgba(255,255,255,0.9)]">
                                  ✓
                                </span>
                              )}
                            </button>
                          );
                        })}
                      </div>

                      {/* แสดงเฉพาะชื่อธีมที่กำลังเลือกอยู่ */}
                      {activeTheme && (
                        <div className="mt-2.5 flex items-center justify-center gap-1.5 px-2.5 py-1.5 bg-white border border-gray-100 rounded-lg">
                          <span className={`w-2.5 h-2.5 rounded-full shrink-0 ${activeTheme.dot}`} />
                          <span className="text-xs font-semibold text-[#2D3142] truncate">
                            {activeTheme.name}
                          </span>
                        </div>
                      )}

                      <p className="text-[10px] text-gray-400 text-center mt-2">
                        เวอร์ชัน 1.5.0
                      </p>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
