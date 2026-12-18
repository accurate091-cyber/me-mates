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
          ? `จำได้แล้ว ${stats.mastered}/${stats.total} คำ (${masteredPct}%) มีฐานคำที่เริ่มนำไปต่อยอดในเกมได้`
          : `สะสมคลังไว้ ${stats.total} คำแล้ว พร้อมเริ่มคัดคำที่คุ้นไปปักหมุดเป็น mastered`;

    const bottleneck =
      stats.total === 0
        ? 'ยังขาดข้อมูลการฝึกจริง จึงยังไม่เห็นหมวดคำที่สะดุด'
        : stats.learning > 0
          ? `ยังมีคำค้างในกลุ่มกำลังฝึก ${stats.learning} คำ และคำใหม่ ${stats.newCount} คำที่รอทบทวนซ้ำ`
          : stats.newCount > 0
            ? `คำใหม่ ${stats.newCount} คำยังไม่ถูกย้ายเข้าโหมดกำลังฝึก เสี่ยงลืมหลังอ่านรอบแรก`
            : 'คำในคลังถูกจัดสถานะครบแล้ว ควรระวังการทวนห่างเกินไป';

    const missingPosCount = words.filter((w) => !w.partOfSpeech).length;
    const nextAddition =
      missingPosCount > 0
        ? `เติมชนิดคำ (part of speech) ให้ครบอีก ${missingPosCount} คำ และเพิ่มประโยคตัวอย่างบริบท TOEIC`
        : 'เพิ่มคำศัพท์คู่ใช้ร่วม (collocations) และแยกเด็คตามหัวข้อออฟฟิศ/สัญญาเพื่อทวนได้ตรงจุดขึ้น';

    return { strength, bottleneck, nextAddition };
  }, [words, stats]);

  const surface = darkMode
    ? 'bg-[#FBF7EE]/95 border-[#E3D7BE] text-[#2D2A24]'
    : `bg-white/95 ${theme.cardBorder}`;
  const rowSurface = darkMode
    ? 'bg-[#F4EDE0]/75 border-[#E3D7BE]'
    : `bg-gray-50/75 ${theme.cardBorder}`;

  return (
    <section className={`border rounded-2xl p-5 shadow-sm space-y-3 ${surface}`}>
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span
            className={`text-[11px] px-2.5 py-0.5 rounded-full font-bold ${theme.accentBg} ${theme.accentText}`}
          >
            วิเคราะห์โดย AI
          </span>
          <span className="text-[11px] text-gray-500">
            สรุปจากคลังคำปัจจุบัน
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
          <div className={`border rounded-xl p-3 ${rowSurface}`}>
            <p className="font-bold text-[#1E7A45]">จุดเด่น / จุดดี</p>
            <p className="text-gray-700 mt-0.5 leading-relaxed">{insight.strength}</p>
          </div>

          <div className={`border rounded-xl p-3 ${rowSurface}`}>
            <p className="font-bold text-[#92600A]">จุดด้อย / จุดที่ยังสะดุด</p>
            <p className="text-gray-700 mt-0.5 leading-relaxed">{insight.bottleneck}</p>
          </div>

          <div className={`border rounded-xl p-3 ${rowSurface}`}>
            <p className={`font-bold ${theme.accentText}`}>สิ่งที่ควรเพิ่ม</p>
            <p className="text-gray-700 mt-0.5 leading-relaxed">{insight.nextAddition}</p>
          </div>
        </div>
      )}
    </section>
  );
}
