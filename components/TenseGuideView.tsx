// components/TenseGuideView.tsx
import React, { useState } from 'react';
import {
  TENSE_DATA,
  TENSE_GROUPS,
  PATTERN_SUMMARY,
  CONFUSED_PAIRS,
  type TenseGroup,
  type TenseExample,
} from '../data/tenseData';
import { audioService } from '../services/audioService';

interface TenseGuideViewProps {
  cardBorder: string;
  accentBg: string;
  accentText: string;
  buttonBg: string;
}

export function TenseGuideView({
  cardBorder,
  accentBg,
  accentText,
  buttonBg,
}: TenseGuideViewProps) {
  const [activeTab, setActiveTab] = useState<TenseGroup | 'summary'>('present');
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const visibleTenses =
    activeTab === 'summary'
      ? []
      : TENSE_DATA.filter((item) => item.group === activeTab);

  const handleTabChange = (tabId: TenseGroup | 'summary') => {
    setActiveTab(tabId);
    setExpandedId(null);
  };

  const toggleCard = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  const renderExampleList = (title: string, examples: TenseExample[]) => (
    <div className="space-y-2">
      <h4 className="text-xs font-bold text-[#2D3142]">{title}</h4>
      <div className="space-y-2">
        {examples.map((ex, idx) => (
          <div
            key={`${ex.en}-${idx}`}
            className="p-3 rounded-xl bg-gray-50/90 border border-gray-100 space-y-1.5"
          >
            <div className="flex items-start justify-between gap-2">
              <p className="text-sm font-semibold text-[#2D3142] leading-snug">
                {idx + 1}. {ex.en}
              </p>
              <div className="flex items-center gap-1 shrink-0">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    audioService.speakWord(ex.en, 1.0);
                  }}
                  className={`px-2 py-1 rounded-lg border text-[11px] font-medium ${buttonBg} ${accentText}`}
                  title="ฟังเสียงปกติ"
                >
                  🔊
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    audioService.speakWord(ex.en, 0.6);
                  }}
                  className="px-2 py-1 rounded-lg border border-gray-200 bg-white hover:bg-gray-100 text-[11px] font-medium text-gray-600"
                  title="ฟังช้า"
                >
                  0.6x
                </button>
              </div>
            </div>
            <p className="text-xs text-gray-700">{ex.th}</p>
            <p className="text-[11px] text-gray-500">({ex.note})</p>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div className="px-6 max-w-2xl mx-auto space-y-5">
      {/* แถบเลือกกลุ่มเวลา + สรุปแพทเทิร์น */}
      <div className="flex flex-wrap items-center gap-2">
        {TENSE_GROUPS.map((group) => {
          const isActive = activeTab === group.id;
          return (
            <button
              key={group.id}
              type="button"
              onClick={() => handleTabChange(group.id)}
              className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all border ${
                isActive
                  ? `${accentBg} ${accentText} border-transparent shadow-sm`
                  : 'bg-white/80 text-gray-600 border-gray-200 hover:bg-white'
              }`}
            >
              {group.label}
            </button>
          );
        })}
      </div>

      {/* หน้าการ์ด 4 ช่อง (ปัจจุบัน / อดีต / อนาคต) */}
      {activeTab !== 'summary' ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {visibleTenses.map((tense) => {
            const isExpanded = expandedId === tense.id;
            return (
              <div
                key={tense.id}
                className={`bg-white/95 border ${cardBorder} rounded-2xl shadow-sm transition-all ${
                  isExpanded ? 'sm:col-span-2' : ''
                }`}
              >
                {/* ส่วนหัวการ์ด (กดเพื่อเปิด/ซ่อน) */}
                <button
                  type="button"
                  onClick={() => toggleCard(tense.id)}
                  className="w-full p-4 text-left space-y-2 hover:bg-gray-50/60 rounded-2xl transition-colors"
                >
                  <div className="flex items-start justify-between gap-2">
                    <h3 className={`text-lg font-extrabold leading-tight ${accentText}`}>
                      {tense.name}
                    </h3>
                    <span className="text-[11px] font-medium text-gray-400 shrink-0">
                      {isExpanded ? 'ซ่อน ▲' : 'ดูเพิ่ม ▼'}
                    </span>
                  </div>

                  <span
                    className={`inline-block text-[11px] font-mono px-2.5 py-0.5 rounded-full font-semibold ${accentBg} ${accentText}`}
                  >
                    {tense.shortLabel}
                  </span>

                  <p className="text-xs text-gray-600 leading-relaxed">
                    {tense.summary}
                  </p>
                  <p className="text-xs font-semibold text-[#2D3142]">
                    {tense.focus}
                  </p>
                </button>

                {/* ส่วนรายละเอียด (แสดงเมื่อกดเปิดการ์ด) */}
                {isExpanded && (
                  <div className="px-4 pb-5 pt-3 border-t border-gray-100 space-y-4">
                    {/* โครงสร้าง 3 รูปแบบ */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                      <div className="p-2.5 rounded-xl bg-[#F0FDF6] border border-[#BBF7D0]">
                        <p className="text-[10px] font-bold text-[#1E7A45] mb-0.5">
                          บอกเล่า (+)
                        </p>
                        <p className="text-xs font-mono text-[#2D3142]">
                          {tense.affirmative}
                        </p>
                      </div>
                      <div className="p-2.5 rounded-xl bg-red-50 border border-red-100">
                        <p className="text-[10px] font-bold text-red-700 mb-0.5">
                          ปฏิเสธ (-)
                        </p>
                        <p className="text-xs font-mono text-[#2D3142]">
                          {tense.negative}
                        </p>
                      </div>
                      <div className="p-2.5 rounded-xl bg-sky-50 border border-sky-100">
                        <p className="text-[10px] font-bold text-[#1D5FA8] mb-0.5">
                          คำถาม (?)
                        </p>
                        <p className="text-xs font-mono text-[#2D3142]">
                          {tense.question}
                        </p>
                      </div>
                    </div>

                    {/* ความรู้เพิ่มเติม */}
                    <div className="space-y-1.5">
                      <h4 className="text-xs font-bold text-[#2D3142]">
                        ความรู้เพิ่มเติม
                      </h4>
                      <ul className="list-disc list-inside space-y-1 text-xs text-gray-600 leading-relaxed">
                        {tense.extraNotes.map((note, idx) => (
                          <li key={idx}>{note}</li>
                        ))}
                      </ul>
                    </div>

                    {/* ข้อยกเว้น */}
                    <div className="space-y-1.5 p-3 rounded-xl bg-amber-50/80 border border-amber-200/70">
                      <h4 className="text-xs font-bold text-amber-800">
                        ข้อยกเว้น & จุดที่ต้องระวัง
                      </h4>
                      <ul className="list-disc list-inside space-y-1 text-xs text-amber-900/90 leading-relaxed">
                        {tense.exceptions.map((exc, idx) => (
                          <li key={idx}>{exc}</li>
                        ))}
                      </ul>
                    </div>

                    {/* ตัวอย่างประโยค 5 + 5 */}
                    {renderExampleList('ตัวอย่างทั่วไป (5 ประโยค)', tense.generalExamples)}
                    {renderExampleList('ตัวอย่างแนว TOEIC (5 ประโยค)', tense.toeicExamples)}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      ) : (
        /* แท็บสรุปแพทเทิร์น */
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {PATTERN_SUMMARY.map((item) => (
              <div
                key={item.name}
                className={`bg-white/95 border ${cardBorder} rounded-2xl p-4 shadow-sm space-y-2`}
              >
                <h3 className={`text-lg font-extrabold ${accentText}`}>
                  {item.name}
                </h3>
                <span
                  className={`inline-block text-xs font-mono px-2.5 py-0.5 rounded-full font-semibold ${accentBg} ${accentText}`}
                >
                  {item.formula}
                </span>
                <p className="text-xs text-gray-600 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>

          <div className={`bg-white/95 border ${cardBorder} rounded-2xl p-4 shadow-sm space-y-3`}>
            <h3 className={`text-sm font-bold ${accentText}`}>
              คู่สับสนยอดฮิตใน TOEIC
            </h3>
            <div className="space-y-2.5">
              {CONFUSED_PAIRS.map((item) => (
                <div
                  key={item.pair}
                  className="p-3 rounded-xl bg-gray-50 border border-gray-100 space-y-1"
                >
                  <p className="text-xs font-bold text-[#2D3142]">{item.pair}</p>
                  <p className="text-xs text-gray-600 leading-relaxed">{item.tip}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
