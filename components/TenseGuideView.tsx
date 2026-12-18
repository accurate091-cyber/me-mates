// components/TenseGuideView.tsx
import React, { useState } from 'react';
import {
  TENSE_DATA,
  TENSE_GROUPS,
  PATTERN_SUMMARY,
  CONFUSED_PAIRS,
  TENSE_CONTRACTIONS,
  TENSE_POPUP_IDS,
  GRAMMAR_POPUPS,
  type TenseGroup,
  type TenseExample,
  type GrammarPopupTopic,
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
  const [activePopup, setActivePopup] = useState<GrammarPopupTopic | null>(null);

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
            <p className="text-xs text-gray-800">{ex.th}</p>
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

      {/* หน้าการ์ด 4 ช่อง */}
      {activeTab !== 'summary' ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {visibleTenses.map((tense) => {
            const isExpanded = expandedId === tense.id;
            const contractions = TENSE_CONTRACTIONS[tense.id] || [];
            const popupIds = TENSE_POPUP_IDS[tense.id] || [];

            return (
              <div
                key={tense.id}
                className={`bg-white/95 border ${cardBorder} rounded-2xl shadow-sm transition-all ${
                  isExpanded ? 'sm:col-span-2' : ''
                }`}
              >
                {/* ส่วนหัวการ์ด */}
                <button
                  type="button"
                  onClick={() => toggleCard(tense.id)}
                  className="w-full p-4 text-left space-y-2 hover:bg-gray-50/60 rounded-2xl transition-colors"
                >
                  <div className="flex items-start justify-between gap-2">
                    <h3 className={`text-xl font-extrabold leading-tight ${accentText}`}>
                      {tense.name}
                    </h3>
                    <span className="text-[11px] font-medium text-gray-400 shrink-0">
                      {isExpanded ? 'ซ่อน ▲' : 'ดูเพิ่ม ▼'}
                    </span>
                  </div>

                  {/* ป้ายโครงสร้าง: ใหญ่ หนา เด่นขึ้น */}
                  <span
                    className={`inline-block text-sm font-mono font-bold px-3 py-1 rounded-full ${accentBg} ${accentText}`}
                  >
                    {tense.shortLabel}
                  </span>

                  {/* การใช้งาน: สีเข้มขึ้น อ่านชัด */}
                  <p className="text-sm font-medium text-[#2D3142] leading-relaxed">
                    {tense.summary}
                  </p>
                  <p className="text-xs font-bold text-[#1E2235]">
                    {tense.focus}
                  </p>
                </button>

                {/* ส่วนรายละเอียดเมื่อกดเปิด */}
                {isExpanded && (
                  <div className="px-4 pb-5 pt-3 border-t border-gray-100 space-y-4">
                    {/* โครงสร้าง 3 รูปแบบ: ใหญ่ เข้ม เด่นชัด */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                      <div className="p-3 rounded-xl bg-[#F0FDF6] border border-[#BBF7D0]">
                        <p className="text-xs font-bold text-[#1E7A45] mb-1">
                          บอกเล่า (+)
                        </p>
                        <p className="text-sm sm:text-[15px] font-mono font-bold text-[#1E2235] leading-snug">
                          {tense.affirmative}
                        </p>
                      </div>
                      <div className="p-3 rounded-xl bg-red-50 border border-red-100">
                        <p className="text-xs font-bold text-red-700 mb-1">
                          ปฏิเสธ (-)
                        </p>
                        <p className="text-sm sm:text-[15px] font-mono font-bold text-[#1E2235] leading-snug">
                          {tense.negative}
                        </p>
                      </div>
                      <div className="p-3 rounded-xl bg-sky-50 border border-sky-100">
                        <p className="text-xs font-bold text-[#1D5FA8] mb-1">
                          คำถาม (?)
                        </p>
                        <p className="text-sm sm:text-[15px] font-mono font-bold text-[#1E2235] leading-snug">
                          {tense.question}
                        </p>
                      </div>
                    </div>

                    {/* รูปย่อ (Contractions) แบบไม่เด่นมาก + ปุ่มฟังเสียง */}
                    {contractions.length > 0 && (
                      <div className="flex flex-wrap items-center gap-1.5 px-1">
                        <span className="text-[11px] font-semibold text-gray-400 mr-1">
                          รูปย่อ:
                        </span>
                        {contractions.map((c) => (
                          <button
                            key={c.short}
                            type="button"
                            onClick={() =>
                              audioService.speakWord(c.speakText || c.short, 0.9)
                            }
                            className="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg bg-gray-50 hover:bg-gray-100 border border-gray-200/80 text-[11px] text-gray-600 transition-colors"
                            title={`ฟังเสียง ${c.short}`}
                          >
                            <span className="font-mono font-semibold text-gray-700">
                              {c.short}
                            </span>
                            <span className="text-gray-400">= {c.full}</span>
                            <span className="text-[10px]">🔊</span>
                          </button>
                        ))}
                      </div>
                    )}

                    {/* ความรู้เพิ่มเติม + ปุ่มกดเปิดป๊อปอัพ */}
                    <div className="space-y-2">
                      <h4 className="text-xs font-bold text-[#2D3142]">
                        ความรู้เพิ่มเติม
                      </h4>
                      <ul className="list-disc list-inside space-y-1 text-xs text-gray-700 leading-relaxed">
                        {tense.extraNotes.map((note, idx) => (
                          <li key={idx}>{note}</li>
                        ))}
                      </ul>

                      {popupIds.length > 0 && (
                        <div className="flex flex-wrap items-center gap-1.5 pt-1">
                          {popupIds.map((pid) => {
                            const topic = GRAMMAR_POPUPS[pid];
                            if (!topic) return null;
                            return (
                              <button
                                key={pid}
                                type="button"
                                onClick={() => setActivePopup(topic)}
                                className={`px-2.5 py-1 rounded-full text-[11px] font-semibold border border-current/20 hover:opacity-85 transition-opacity ${accentBg} ${accentText}`}
                              >
                                📖 อ่านเพิ่ม: {topic.title}
                              </button>
                            );
                          })}
                        </div>
                      )}
                    </div>

                    {/* ข้อยกเว้น */}
                    <div className="space-y-1.5 p-3 rounded-xl bg-amber-50/80 border border-amber-200/70">
                      <h4 className="text-xs font-bold text-amber-800">
                        ข้อยกเว้น & จุดที่ต้องระวัง
                      </h4>
                      <ul className="list-disc list-inside space-y-1 text-xs text-amber-950/90 leading-relaxed">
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
                  className={`inline-block text-sm font-mono font-bold px-3 py-1 rounded-full ${accentBg} ${accentText}`}
                >
                  {item.formula}
                </span>
                <p className="text-xs font-medium text-[#2D3142] leading-relaxed">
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
                  <p className="text-xs text-gray-700 leading-relaxed">{item.tip}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ป๊อปอัพ (Modal) แสดงความรู้เพิ่มเติม */}
      {activePopup && (
        <div
          className="fixed inset-0 z-50 bg-black/40 backdrop-blur-[2px] flex items-center justify-center p-4"
          onClick={() => setActivePopup(null)}
        >
          <div
            className={`w-full max-w-md bg-white border ${cardBorder} rounded-2xl shadow-2xl p-5 space-y-3`}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <h3 className={`text-base font-extrabold ${accentText}`}>
                {activePopup.title}
              </h3>
              <button
                type="button"
                onClick={() => setActivePopup(null)}
                className="text-gray-400 hover:text-gray-700 text-sm px-1"
                aria-label="ปิดหน้าต่าง"
              >
                ✕
              </button>
            </div>

            <ul className="list-disc list-inside space-y-1.5 text-xs text-[#2D3142] leading-relaxed">
              {activePopup.points.map((pt, idx) => (
                <li key={idx}>{pt}</li>
              ))}
            </ul>

            <div className="space-y-2 pt-1">
              <p className="text-[11px] font-bold text-gray-500">ตัวอย่าง</p>
              {activePopup.examples.map((ex, idx) => (
                <div
                  key={idx}
                  className="p-2.5 rounded-xl bg-gray-50 border border-gray-100 space-y-0.5"
                >
                  <p className="text-xs font-semibold text-[#2D3142]">{ex.en}</p>
                  <p className="text-[11px] text-gray-600">{ex.th}</p>
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setActivePopup(null)}
              className="w-full py-2 rounded-xl bg-[#2D3142] text-white text-xs font-bold hover:opacity-90"
            >
              เข้าใจแล้ว ปิดหน้าต่าง
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
