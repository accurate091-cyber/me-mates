// components/HomeView.tsx
import React, { useMemo } from 'react';
import type { ThemeConfig } from '../themes';
import type { ScreenMode } from './Navbar';
import { WordOfDayCard, type HomeWordItem } from './home/WordOfDayCard';
import { AiInsightCard, type StudyStatsSummary } from './home/AiInsightCard';

interface HomeViewProps {
  username: string;
  words: HomeWordItem[];
  stats: StudyStatsSummary;
  streak?: number;
  pixieDust?: number;
  darkMode: boolean;
  theme: ThemeConfig;
  onNavigate: (screen: ScreenMode) => void;
}

const CHEER_LINES = [
  'Small steps every day build big confidence.',
  'อุ่นเครื่องวันละนิด ก่อนเข้าสนามจริงแบบไม่ต้องรีบ',
  'จำได้เพิ่มอีกคำในวันนี้ ก็คือแต้มต่อที่เพิ่มขึ้นแล้ว',
];

export function HomeView({
  username,
  words,
  stats,
  streak = 0,
  pixieDust = 0,
  darkMode,
  theme,
  onNavigate,
}: HomeViewProps) {
  const cheerLine = useMemo(() => {
    const dayIndex = new Date().getDate() % CHEER_LINES.length;
    return CHEER_LINES[dayIndex];
  }, []);

  const surface = darkMode
    ? 'bg-[#FBF7EE]/95 border-[#E3D7BE] text-[#2D2A24]'
    : `bg-white/95 ${theme.cardBorder}`;
  const statSurface = darkMode
    ? 'bg-[#F4EDE0]/85 border-[#E3D7BE]'
    : `bg-gray-50/80 ${theme.cardBorder}`;

  const masteredPercent =
    stats.total > 0 ? Math.round((stats.mastered / stats.total) * 100) : 0;

  return (
    <div className="px-6 max-w-2xl mx-auto space-y-4">
      {/* 1. ประโยคเชียร์อัพ + ทางลัดเริ่มท่องศัพท์ทันที */}
      <section className={`relative overflow-hidden border rounded-2xl p-5 shadow-sm ${surface}`}>
        <div className="relative z-10 pr-28 sm:pr-44 space-y-3">
          <div className="space-y-1">
            <p className="text-xs font-semibold text-gray-500">
              สวัสดี, {username || 'ผู้เรียน'}
            </p>
            <h2 className={`text-xl sm:text-2xl font-extrabold leading-snug ${theme.accentText}`}>
              {cheerLine}
            </h2>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('flashcard')}
            className={`px-4 py-2 rounded-xl border text-xs font-extrabold transition-colors shrink-0 ${theme.buttonBg} ${theme.accentText}`}
          >
            เริ่มท่องศัพท์ →
          </button>
        </div>

        <img
          src={`${import.meta.env.BASE_URL}images/cat-mascot.png`}
          alt="Cat mascot"
          className="pointer-events-none absolute inset-y-0 right-2 h-full w-auto object-contain object-bottom"
        />
      </section>

      {/* 1.5 แถบ Streak & Pixie Dust */}
      <section className="grid grid-cols-2 gap-3">
        <div className={`border rounded-2xl px-4 py-3 shadow-sm flex items-center justify-between ${surface}`}>
          <div className="flex items-center gap-2">
            <span className="text-lg leading-none" aria-hidden="true">🔥</span>
            <span className="text-xs font-bold text-gray-500">Streak</span>
          </div>
          <span className={`text-base font-extrabold ${theme.accentText}`}>
            {streak} วัน
          </span>
        </div>

        <div className={`border rounded-2xl px-4 py-3 shadow-sm flex items-center justify-between ${surface}`}>
          <div className="flex items-center gap-2">
            <span className="text-lg leading-none" aria-hidden="true">✨</span>
            <span className="text-xs font-bold text-gray-500">Pixie Dust</span>
          </div>
          <span className={`text-base font-extrabold ${theme.accentText}`}>
            {pixieDust}
          </span>
        </div>
      </section>

      {/* 2. Word of the Day (สลับขึ้นมาอยู่ก่อนความคืบหน้า) */}
      <WordOfDayCard
        words={words}
        darkMode={darkMode}
        theme={theme}
        onOpenVocab={() => onNavigate('vocab')}
      />

      {/* 3. ความคืบหน้าและสถิติ */}
      <section className={`border rounded-2xl p-5 shadow-sm space-y-3 ${surface}`}>
        <div className="flex items-center justify-between">
          <h3 className={`text-sm font-extrabold ${theme.accentText}`}>
            ความคืบหน้า
          </h3>
          <span className="text-xs font-semibold text-gray-500">
            {masteredPercent}%
          </span>
        </div>

        <div className="grid grid-cols-3 gap-2.5 text-center">
          <div className={`border rounded-xl p-3 ${statSurface}`}>
            <p className={`text-lg font-extrabold ${theme.accentText}`}>{stats.total}</p>
            <p className="text-[11px] text-gray-500">คำทั้งหมด</p>
          </div>
          <div className={`border rounded-xl p-3 ${statSurface}`}>
            <p className="text-lg font-extrabold text-[#1E7A45]">{stats.mastered}</p>
            <p className="text-[11px] text-gray-500">จำได้แล้ว</p>
          </div>
          <div className={`border rounded-xl p-3 ${statSurface}`}>
            <p className="text-lg font-extrabold text-[#92600A]">{stats.learning}</p>
            <p className="text-[11px] text-gray-500">กำลังฝึก</p>
          </div>
        </div>

        <div className="w-full h-2 rounded-full bg-black/10 overflow-hidden">
          <div
            className="h-full rounded-full bg-[#1E7A45] transition-all duration-300"
            style={{ width: `${masteredPercent}%` }}
          />
        </div>
      </section>

      {/* 4. วิเคราะห์โดย AI ครึ่งซ้าย + เว้นครึ่งขวาไว้รอไอเดีย */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-start">
        <AiInsightCard
          words={words}
          stats={stats}
          darkMode={darkMode}
          theme={theme}
        />
        <div aria-hidden="true" className="hidden md:block" />
      </div>

      {/* 5. ทางลัดไปโหมดหลักและคู่มือ */}
      <section className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        <button
          type="button"
          onClick={() => onNavigate('vocab')}
          className={`p-3 rounded-2xl border text-left transition-colors ${theme.buttonBg} ${theme.accentText}`}
        >
          <p className="text-sm font-extrabold">คลังคำศัพท์</p>
          <p className="text-[11px] text-gray-600 mt-0.5">ค้นหาและเพิ่มคำ</p>
        </button>
        <button
          type="button"
          onClick={() => onNavigate('flashcard')}
          className={`p-3 rounded-2xl border text-left transition-colors ${theme.buttonBg} ${theme.accentText}`}
        >
          <p className="text-sm font-extrabold">แฟลชการ์ด</p>
          <p className="text-[11px] text-gray-600 mt-0.5">ทวนคำที่ค้าง</p>
        </button>
        <button
          type="button"
          onClick={() => onNavigate('quiz')}
          className={`p-3 rounded-2xl border text-left transition-colors ${theme.buttonBg} ${theme.accentText}`}
        >
          <p className="text-sm font-extrabold">เกม</p>
          <p className="text-[11px] text-gray-600 mt-0.5">ทดสอบความแม่น</p>
        </button>
        <button
          type="button"
          onClick={() => onNavigate('ipa')}
          className={`p-3 rounded-2xl border text-left transition-colors ${theme.buttonBg} ${theme.accentText}`}
        >
          <p className="text-sm font-extrabold">คู่มือ IPA</p>
          <p className="text-[11px] text-gray-600 mt-0.5">เช็กเสียงอ่าน</p>
        </button>
      </section>
    </div>
  );
}
