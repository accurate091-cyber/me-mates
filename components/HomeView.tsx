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
      {/* ประโยคเชียร์อัพ (ไม่ใส่ป้าย welcome code) */}
      <section className={`border rounded-2xl p-6 shadow-sm space-y-3 ${surface}`}>
        <div className="space-y-1">
          <p className="text-xs font-semibold text-gray-500">
            สวัสดี, {username || 'ผู้เรียน'}
          </p>
          <h2 className={`text-xl sm:text-2xl font-extrabold leading-snug ${theme.accentText}`}>
            {cheerLine}
          </h2>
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

        <div className="space-y-1 pt-0.5">
          <div className="flex items-center justify-between text-[11px] text-gray-500">
            <span>ความคืบหน้าคำที่จำได้</span>
            <span className="font-semibold">{masteredPercent}%</span>
          </div>
          <div className="w-full h-2 rounded-full bg-black/10 overflow-hidden">
            <div
              className="h-full rounded-full bg-[#1E7A45] transition-all duration-300"
              style={{ width: `${masteredPercent}%` }}
            />
          </div>
        </div>
      </section>

      <WordOfDayCard
        words={words}
        darkMode={darkMode}
        theme={theme}
        onOpenVocab={() => onNavigate('vocab')}
      />

      <AiInsightCard
        words={words}
        stats={stats}
        darkMode={darkMode}
        theme={theme}
      />

      {/* ทางลัดไปโหมดหลักและคู่มือ */}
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
