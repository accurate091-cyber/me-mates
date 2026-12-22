// components/home/AiInsightCard.tsx
import React, { useMemo, useState } from 'react';
import type { ThemeConfig } from '../../themes';
import type { ScreenMode } from '../Navbar';
import type { HomeWordItem } from './WordOfDayCard';

export interface StudyStatsSummary {
  total: number;
  mastered: number;
  learning: number;
  newCount: number;
}

interface AiInsightCardProps {
  words: HomeWordItem[];
  stats: StudyStatsSummary;
  darkMode: boolean;
  theme: ThemeConfig;
  streak?: number;
  diagnosticScores?: {
    grammar?: number; // / 10
    listening?: number; // / 10
  };
  onNavigate?: (screen: ScreenMode) => void;
}

export function AiInsightCard({
  words,
  stats,
  darkMode,
  theme,
  streak = 0,
  diagnosticScores,
  onNavigate,
}: AiInsightCardProps) {
  const [collapsed, setCollapsed] = useState(false);

  const insight = useMemo(() => {
    const masteredPct =
      stats.total > 0 ? Math.round((stats.mastered / stats.total) * 100) : 0;

    const strength =
      stats.total === 0
        ? 'โครงสร้างคลังพร้อมใช้งานแล้ว แม้ยังไม่มีคำศัพท์ในรายการ'
        : stats.mastered > 0
          ? `จำได้แล้ว ${stats.mastered}/${stats.total} คำ (${masteredPct}%) และมีสตรีคต่อเนื่อง ${streak} วัน`
          : `สะสมคลังไว้ ${stats.total} คำแล้ว พร้อมเริ่มเก็บแต้มจำได้แรก`;

    const learningSamples = words
      .filter((w) => w.status === 'learning')
      .slice(0, 3)
      .map((w) => w.word);

    const bottleneck =
      stats.total === 0
        ? 'ยังไม่มีข้อมูลการฝึกจริง แนะนำเริ่มจากแฟลชการ์ดหรือแบบทดสอบเบื้องต้น'
        : stats.learning > 0
          ? `ค้างในกลุ่มกำลังฝึก ${stats.learning} คำ${
              learningSamples.length > 0 ? ` (${learningSamples.join(', ')})` : ''
            } และคำใหม่ ${stats.newCount} คำ`
          : stats.newCount > 0
            ? `คำใหม่ ${stats.newCount} คำยังไม่ถูกย้ายเข้าโหมดกำลังฝึก`
            : 'จัดสถานะครบแล้ว ควรทวนแบบเว้นระยะสม่ำเสมอ';

    const missingPosCount = words.filter((w) => !w.partOfSpeech).length;
    const missingExampleCount = words.filter((w) => !w.example).length;

    const grammarScore = diagnosticScores?.grammar;
    const listeningScore = diagnosticScores?.listening;

    let focusTopic = 'Articles, Nouns & Tenses (TOEIC)';
    if (typeof grammarScore === 'number' && grammarScore < 7) {
      focusTopic = 'ไวยากรณ์พื้นฐาน (Articles, Plural Nouns & Verb Tenses)';
    } else if (typeof listeningScore === 'number' && listeningScore < 7) {
      focusTopic = 'การฟังสำเนียงธรรมชาติ (Linking sounds & 0.6x dictation)';
    }

    const nextAddition =
      missingPosCount > 0
        ? `เติมชนิดคำอีก ${missingPosCount} คำ${
            missingExampleCount > 0 ? ` และประโยคตัวอย่าง ${missingExampleCount} คำ` : ''
          }`
        : `โฟกัส ${focusTopic} พร้อม collocations และ word family`;

    const actionTarget: ScreenMode =
      stats.learning > 0 ? 'flashcard' : 'quiz';
    const actionLabel =
      stats.learning > 0
        ? `ทวนคำกำลังฝึก (${stats.learning}) →`
        : 'ไปทำแบบทดสอบ 10+10 →';

    return {
      strength,
      bottleneck,
      nextAddition,
      focusTopic,
      actionTarget,
      actionLabel,
    };
  }, [words, stats, streak, diagnosticScores]);

  const surface = darkMode
    ? 'bg-[#FBF7EE]/95 border-[#E3D7BE] text-[#2D2A24]'
    : `bg-white/95 ${theme.cardBorder}`;
  const rowSurface = darkMode
    ? 'bg-[#F4EDE0]/75 border-[#E3D7BE]'
    : `bg-gray-50/75 ${theme.cardBorder}`;

  return (
    <section className={`border rounded-2xl p-4 shadow-sm space-y-2.5 ${surface}`}>
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span
            className={`text-[11px] px-2.5 py-0.5 rounded-full font-bold ${theme.accentBg} ${theme.accentText}`}
          >
            วิเคราะห์โดย AI
          </span>
          {(typeof diagnosticScores?.grammar === 'number' ||
            typeof diagnosticScores?.listening === 'number') && (
            <span className="text-[11px] font-semibold text-gray-500">
              G: {diagnosticScores?.grammar ?? '-'}/10 · L:{' '}
              {diagnosticScores?.listening ?? '-'}/10
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={() => setCollapsed((prev) => !prev)}
          className="text-xs text-gray-500 hover:text-[#2D3142] font-semibold"
        >
          {collapsed ? 'ขยาย ▼' : 'ย่อ ▲'}
        </button>
      </div>

      {!collapsed && (
        <div className="space-y-2 text-xs">
          <div className={`border rounded-xl p-2.5 ${rowSurface}`}>
            <p className="font-bold text-[#1E7A45]">จุดเด่น</p>
            <p className="text-gray-700 mt-0.5 leading-relaxed">{insight.strength}</p>
          </div>

          <div className={`border rounded-xl p-2.5 ${rowSurface}`}>
            <p className="font-bold text-[#92600A]">จุดที่ยังสะดุด</p>
            <p className="text-gray-700 mt-0.5 leading-relaxed">{insight.bottleneck}</p>
          </div>

          <div className={`border rounded-xl p-2.5 ${rowSurface}`}>
            <p className={`font-bold ${theme.accentText}`}>ควรเพิ่ม & โฟกัส</p>
            <p className="text-gray-700 mt-0.5 leading-relaxed">{insight.nextAddition}</p>
            <p className="text-[11px] text-gray-500 mt-1">
              หัวข้อแนะนำ: {insight.focusTopic}
            </p>
          </div>

          {onNavigate && (
            <button
              type="button"
              onClick={() => onNavigate(insight.actionTarget)}
              className={`w-full rounded-xl border px-3 py-2 text-left text-xs font-extrabold transition-colors ${theme.buttonBg} ${theme.accentText}`}
            >
              {insight.actionLabel}
            </button>
          )}
        </div>
      )}
    </section>
  );
}
