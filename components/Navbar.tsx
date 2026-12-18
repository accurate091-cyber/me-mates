// components/Navbar.tsx
import React, { useState, useEffect } from 'react';

type ScreenMode = 'vocab' | 'flashcard' | 'quiz' | 'ipa' | 'tense';
type MenuSection = 'profile' | 'progress' | 'theme' | null;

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
  stats: ProgressStats;
}

const NAV_ITEMS: { id: ScreenMode; label: string }[] = [
  { id: 'vocab', label: 'คลังคำ' },
  { id: 'flashcard', label: 'แฟลชการ์ด' },
  { id: 'quiz', label: 'ควิซ' },
  { id: 'ipa', label: 'คู่มือ IPA' },
  { id: 'tense', label: 'คู่มือ Tense' },
];

export function Navbar({
  activeScreen,
  onScreenChange,
  themes,
  themeId,
  onThemeChange,
  username,
  onUsernameChange,
  stats,
}: NavbarProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [openSection, setOpenSection] = useState<MenuSection>('progress');
  const [draftName, setDraftName] = useState(username);

  useEffect(() => {
    setDraftName(username);
  }, [username]);

  const toggleSection = (section: MenuSection) => {
    setOpenSection((prev) => (prev === section ? null : section));
  };

  const handleSaveName = () => {
    const trimmed = draftName.trim();
    onUsernameChange(trimmed || 'ผู้เรียน');
  };

  const masteredPct =
    stats.total > 0 ? Math.round((stats.mastered / stats.total) * 100) : 0;
  const learningPct =
    stats.total > 0 ? Math.round((stats.learning / stats.total) * 100) : 0;

  return (
    <header className="sticky top-0 z-20 bg-white/80 backdrop-blur border-b border-gray-100">
      <div className="max-w-2xl mx-auto px-6 h-14 flex items-center justify-between gap-2">
        <h1 className="font-extrabold text-lg text-[#2D3142] whitespace-nowrap">
          Vocab Studio
        </h1>

        <div className="flex items-center gap-2 min-w-0">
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

          {/* ปุ่มขีด 3 ขีด */}
          <div className="relative shrink-0">
            <button
              type="button"
              onClick={() => setIsMenuOpen((prev) => !prev)}
              className="w-9 h-9 rounded-xl border border-gray-200 bg-white hover:bg-gray-50 flex flex-col items-center justify-center gap-1 transition-colors"
              aria-label="เปิดเมนู"
              title="เมนูผู้ใช้ / ความก้าวหน้า / ธีม"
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

                {/* 2. เมนูวิเคราะห์ความก้าวหน้า */}
                <div className="border border-gray-100 rounded-xl overflow-hidden">
                  <button
                    type="button"
                    onClick={() => toggleSection('progress')}
                    className="w-full px-3 py-2 flex items-center justify-between text-xs font-semibold text-[#2D3142] hover:bg-gray-50"
                  >
                    <span>📊 วิเคราะห์ความก้าวหน้า</span>
                    <span className="text-[10px] text-gray-400">
                      {openSection === 'progress' ? '▲' : '▼'}
                    </span>
                  </button>

                  {openSection === 'progress' && (
                    <div className="px-3 pb-3 pt-2 space-y-2.5 border-t border-gray-100 bg-gray-50/50">
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-gray-500">ความคืบหน้าทั้งหมด</span>
                        <span className="font-bold text-[#1E7A45]">
                          {masteredPct}%
                        </span>
                      </div>

                      {/* แถบ Progress Bar */}
                      <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden flex">
                        <div
                          className="h-full bg-[#4ADE80] transition-all duration-300"
                          style={{ width: `${masteredPct}%` }}
                        />
                        <div
                          className="h-full bg-[#FBBF24] transition-all duration-300"
                          style={{ width: `${learningPct}%` }}
                        />
                      </div>

                      <div className="grid grid-cols-3 gap-1.5 text-center">
                        <div className="bg-white rounded-lg p-1.5 border border-gray-100">
                          <p className="text-sm font-extrabold text-[#1E7A45]">
                            {stats.mastered}
                          </p>
                          <p className="text-[10px] text-gray-500">จำได้แล้ว</p>
                        </div>
                        <div className="bg-white rounded-lg p-1.5 border border-gray-100">
                          <p className="text-sm font-extrabold text-[#D97706]">
                            {stats.learning}
                          </p>
                          <p className="text-[10px] text-gray-500">กำลังฝึก</p>
                        </div>
                        <div className="bg-white rounded-lg p-1.5 border border-gray-100">
                          <p className="text-sm font-extrabold text-gray-600">
                            {stats.newCount}
                          </p>
                          <p className="text-[10px] text-gray-500">ยังไม่เริ่ม</p>
                        </div>
                      </div>

                      <p className="text-[11px] text-gray-500 text-center">
                        ทั้งหมด {stats.total} คำในคลัง
                      </p>
                    </div>
                  )}
                </div>

                {/* 3. เมนูธีมสี */}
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
                    <div className="p-1.5 space-y-1 border-t border-gray-100 bg-gray-50/50">
                      {themes.map((t) => {
                        const isActive = t.id === themeId;
                        return (
                          <button
                            key={t.id}
                            type="button"
                            onClick={() => onThemeChange(t.id)}
                            className={`w-full flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                              isActive
                                ? 'bg-white text-[#2D3142] font-bold shadow-sm'
                                : 'text-gray-600 hover:bg-white/70'
                            }`}
                          >
                            <span
                              className={`w-3.5 h-3.5 rounded-full border border-black/10 shrink-0 ${t.dot}`}
                            />
                            <span>{t.name}</span>
                            {isActive && (
                              <span className="ml-auto text-[10px]">✓</span>
                            )}
                          </button>
                        );
                      })}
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
