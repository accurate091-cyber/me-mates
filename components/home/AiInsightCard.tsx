// components/home/AiInsightCard.tsx
import React, { useMemo, useState } from 'react';
import type { ThemeConfig } from '../../themes';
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
}

export function AiInsightCard({
  words,
  stats,
  darkMode,
  theme,
}: AiInsightCardProps) {
  const [collapsed, setCollapsed] = useState(false);

  const insight = useMemo(() => {
    const masteredPct =
      stats.total > 0 ? Math.round((stats.mastered / stats.total) * 100) : 0;

    const strength =
      stats.total === 0
        ? 'โครงสร้างคลังพร้อมใช้งานแล้ว แม้ยังไม่มีคำศัพท์ในรายการ'
        : stats.mastered > 0
          ? `จำได้แล้ว ${stats.mastered}/${stats.total} คำ (${masteredPct}%)`
          : `สะสมคลังไว้ ${stats.total} คำแล้ว`;

    const bottleneck =
      stats.total === 0
        ? 'ยังไม่มีข้อมูลการฝึกจริง'
        : stats.learning > 0
          ? `ค้างในกลุ่มกำลังฝึก ${stats.learning} คำ และคำใหม่ ${stats.newCount} คำ`
          : stats.newCount > 0
            ? `คำใหม่ ${stats.newCount} คำยังไม่ถูกย้ายเข้าโหมดกำลังฝึก`
            : 'จัดสถานะครบแล้ว ควรทวนสม่ำเสมอ';

    const missingPosCount = words.filter((w) => !w.partOfSpeech).length;
    const nextAddition =
      missingPosCount > 0
        ? `เติมชนิดคำอีก ${missingPosCount} คำ และเพิ่มตัวอย่าง TOEIC`
        : 'เพิ่ม collocations และแยกเด็คตามหัวข้อ';

    return { strength, bottleneck, nextAddition };
  }, [words, stats]);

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
            <p className={`font-bold ${theme.accentText}`}>ควรเพิ่ม</p>
            <p className="text-gray-700 mt-0.5 leading-relaxed">{insight.nextAddition}</p>
          </div>
        </div>
      )}
    </section>
  );
}
