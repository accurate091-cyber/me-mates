import React, { useState } from 'react';
import { PronounModal } from './pos/pronoun/PronounModal';
import { PronounPositionSection } from './pos/pronoun/PronounPositionSection';
import { PronounTrapsSection } from './pos/pronoun/PronounTrapsSection';
import { PronounTypesSection } from './pos/pronoun/PronounTypesSection';
import {
  PRONOUN_EXAMPLES,
  PRONOUN_FORM_TABLE,
  PRONOUN_LEGEND,
  type PronounPopupInfo,
  type PronounRoleId,
} from '../data/pos/pronoun/position';
import {
  PRONOUN_TYPE_CARDS,
  type PronounTypeCard,
} from '../data/pos/pronoun/types';
import {
  PRONOUN_TRAP_ITEMS,
  type PronounTrapTabId,
} from '../data/pos/pronoun/traps';

const ROLE_PILL_MAP: Record<PronounRoleId, string> = PRONOUN_LEGEND.reduce(
  (acc, item) => {
    acc[item.id] = item.pillClass;
    return acc;
  },
  {} as Record<PronounRoleId, string>
);

export function PronounPositionGuide() {
  const [lv, setLv] = useState(0);
  const [activePopup, setActivePopup] = useState<PronounPopupInfo | null>(
    PRONOUN_EXAMPLES[0].items[0] ?? null
  );
  const [showExplain, setShowExplain] = useState(true);
  const [activeTip, setActiveTip] = useState<PronounTypeCard | null>(null);
  const [trapTab, setTrapTab] = useState<PronounTrapTabId>('its-vs-its');

  const cur = PRONOUN_EXAMPLES[lv];
  const activeTrap =
    PRONOUN_TRAP_ITEMS.find((item) => item.id === trapTab) ??
    PRONOUN_TRAP_ITEMS[0];

  const handleOpenPopup = (popupId?: string) => {
    if (!popupId) return;
    const found = cur.items.find((i) => i.id === popupId);
    if (found) {
      setActivePopup(found);
      setShowExplain(true);
    }
  };

  return (
    <div className="space-y-6">
      {/* Section 1: โครงสร้าง S + V + O, Legend, ตัวอย่าง 5 เลเวล และตารางผัน 5 รูป */}
      <section className="bg-white rounded-2xl border border-stone-200 p-4 sm:p-6 space-y-5 shadow-sm">
        <div className="space-y-3">
          <div>
            <h2 className="text-lg sm:text-xl font-extrabold text-stone-900">
              ตำแหน่งของ Pronoun
            </h2>
            <p className="text-xs sm:text-sm text-stone-500">
              คลิกที่คำไฮไลต์สีในประโยคเพื่อดูสูตรและเหตุผล · เทียบตำแหน่งจากโครงสร้างหลัก
            </p>
          </div>

          {/* แถบโครงสร้าง S + V + O เด่นชัดเหมือนหน้า Noun */}
         <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 pt-1">
            <span className="text-sm sm:text-base font-bold text-stone-700 mr-1">
              โครงสร้าง
            </span>
            <span className="px-4 py-2 rounded-2xl bg-blue-100/90 text-blue-900 border border-blue-200 text-base sm:text-xl font-extrabold">
              S : Subject
            </span>
            <span className="text-stone-400 font-bold text-lg sm:text-xl">+</span>
            <span className="px-4 py-2 rounded-2xl bg-stone-200/80 text-stone-900 border border-stone-200 text-base sm:text-xl font-extrabold">
              V : Verb
            </span>
            <span className="text-stone-400 font-bold text-lg sm:text-xl">+</span>
            <span className="px-4 py-2 rounded-2xl bg-emerald-100/90 text-emerald-900 border border-emerald-200 text-base sm:text-xl font-extrabold">
              O : Object
            </span>
          </div>
        </div>

        {/* Legend สี */}
        <div className="flex flex-wrap gap-1.5">
          {PRONOUN_LEGEND.map((item) => (
            <span
              key={item.id}
              className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-medium border ${item.pillClass}`}
            >
              <span className={`w-1.5 h-1.5 rounded-full ${item.dotClass}`} />
              <strong className="font-bold">{item.en}</strong>
              <span className="opacity-80">{item.th}</span>
            </span>
          ))}
        </div>

        {/* แถวปุ่ม Lv.1 - Lv.5 (ลดขนาดลงให้เรียงแถวเดียวสบายตา) */}
        <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-stone-100">
          <div className="flex flex-wrap items-center gap-1">
            {PRONOUN_EXAMPLES.map((ex, idx) => {
              const isSelected = idx === lv;
              return (
                <button
                  key={ex.level}
                  type="button"
                  onClick={() => {
                    setLv(idx);
                    setActivePopup(ex.items[0] ?? null);
                    setShowExplain(true);
                  }}
                  className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold border transition-colors ${
                    isSelected
                      ? 'bg-stone-900 text-white border-stone-900'
                      : 'bg-stone-50 text-stone-700 border-stone-200 hover:bg-stone-100'
                  }`}
                >
                  {ex.label}
                </button>
              );
            })}
            <span className="text-[11px] text-stone-500 ml-1">{cur.focus}</span>
          </div>

          <button
            type="button"
            onClick={() => {
              if (!showExplain && !activePopup && cur.items[0]) {
                setActivePopup(cur.items[0]);
              }
              setShowExplain((prev) => !prev);
            }}
            className="text-xs font-bold text-amber-800 underline underline-offset-2 hover:text-amber-900"
          >
            {showExplain ? 'ซ่อนคำอธิบาย' : 'แสดงคำอธิบาย'}
          </button>
        </div>

        {/* กล่องประโยคตัวอย่าง */}
        <div className="rounded-2xl bg-stone-50 border border-stone-200 p-4 sm:p-5 space-y-2.5">
          <div className="flex flex-wrap items-center gap-2 text-lg sm:text-xl font-semibold text-stone-900">
            {cur.tokens.map((tok, idx) =>
              tok.role ? (
                <button
                  key={`${cur.level}-${idx}-${tok.text}`}
                  type="button"
                  onClick={() => handleOpenPopup(tok.popupId)}
                  className={`px-2.5 py-0.5 rounded-xl border border-b-2 transition-transform hover:-translate-y-0.5 ${ROLE_PILL_MAP[tok.role]}`}
                >
                  {tok.text}
                </button>
              ) : (
                <span key={`${cur.level}-${idx}-${tok.text}`}>{tok.text}</span>
              )
            )}
          </div>

          <p className="text-sm text-stone-600">คำแปล: {cur.thai}</p>
        </div>

        {/* กล่องคำอธิบายแบบ Inline (ซ่อนได้เหมือนหน้า Noun) */}
        {showExplain && activePopup && (
          <div className="rounded-2xl bg-white border border-stone-200 p-4 space-y-2.5 shadow-sm">
            <div className="flex items-start justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-bold border ${activePopup.badgeClass}`}
                >
                  {activePopup.badge}
                </span>
                <span className="text-sm sm:text-base font-extrabold text-stone-900">
                  {activePopup.word}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setShowExplain(false)}
                aria-label="ซ่อนคำอธิบาย"
                className="w-7 h-7 rounded-full hover:bg-stone-100 text-stone-500 font-bold flex items-center justify-center shrink-0"
              >
                ✕
              </button>
            </div>

            <p className="text-sm text-stone-700 leading-relaxed">
              {activePopup.summary}
            </p>

            <div className="rounded-xl bg-stone-50 border border-stone-200 px-3 py-2 text-xs font-bold text-stone-700">
              สูตร: {activePopup.formula}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {activePopup.examples.map(([en, th]) => (
                <div
                  key={en}
                  className="rounded-xl bg-stone-50 border border-stone-200 px-3 py-2 space-y-0.5"
                >
                  <div className="text-xs sm:text-sm font-bold text-stone-900">
                    {en}
                  </div>
                  <div className="text-xs text-stone-600">{th}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ตารางผัน 5 รูปหลัก (สลับสี 2 โทน อ่านง่ายไม่ลายตา) */}
        <div className="space-y-2 pt-2">
          <h3 className="text-xs sm:text-sm font-bold text-stone-700">
            ตารางผัน 5 รูปหลัก (เทียบแถวเดียว)
          </h3>
          <div className="overflow-x-auto rounded-2xl border border-stone-200">
            <table className="w-full text-left text-xs sm:text-sm border-collapse min-w-[600px]">
              <thead>
                <tr className="bg-stone-100 text-stone-700 border-b border-stone-200">
                  <th className="py-2.5 px-3 font-bold">ความหมาย</th>
                  <th className="py-2.5 px-3 font-bold text-blue-800">Subject</th>
                  <th className="py-2.5 px-3 font-bold text-emerald-800">Object</th>
                  <th className="py-2.5 px-3 font-bold text-indigo-800">
                    Possessive Adj (+N)
                  </th>
                  <th className="py-2.5 px-3 font-bold text-fuchsia-800">
                    Possessive Pron (เดี่ยว)
                  </th>
                  <th className="py-2.5 px-3 font-bold text-cyan-800">Reflexive</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-200/60">
                {PRONOUN_FORM_TABLE.map((row, idx) => (
                  <tr
                    key={row.person}
                    className={`${
                      idx % 2 === 0 ? 'bg-white' : 'bg-stone-100/70'
                    } hover:bg-amber-50/50 transition-colors`}
                  >
                    <td className="py-2.5 px-3 font-medium text-stone-600">
                      {row.person}
                    </td>
                    <td className="py-2.5 px-3 font-semibold text-stone-900">
                      {row.subject}
                    </td>
                    <td className="py-2.5 px-3 font-semibold text-stone-900">
                      {row.object}
                    </td>
                    <td className="py-2.5 px-3 font-semibold text-stone-900">
                      {row.possAdj}
                    </td>
                    <td className="py-2.5 px-3 font-semibold text-stone-900">
                      {row.possPron}
                    </td>
                    <td className="py-2.5 px-3 font-semibold text-stone-900">
                      {row.reflexive}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Section 2: การ์ดประเภทของ Pronoun */}
      <section className="bg-white rounded-2xl border border-stone-200 p-4 sm:p-6 space-y-4 shadow-sm">
        <div>
          <h2 className="text-lg sm:text-2xl font-extrabold text-stone-900">
            ประเภทของ Pronoun
          </h2>
          <p className="text-xs sm:text-sm text-stone-500">
            กดที่ปุ่มเทคนิคในการ์ดที่มีจุดหลอกเพื่อเปิดป๊อปอัปการ์ดสรุปแบบอ่านไว
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {PRONOUN_TYPE_CARDS.map((card) => (
            <div
              key={card.id}
              className="rounded-2xl border border-stone-200 bg-stone-50/60 p-4 flex flex-col justify-between gap-3"
            >
              <div className="space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-1.5">
                  <span
                    className={`inline-block px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${card.badgeClass}`}
                  >
                    {card.en}
                  </span>
                  {card.toeicHighFreq && (
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-100 text-amber-800">
                      TOEIC
                    </span>
                  )}
                </div>

                <div>
                  <h3 className="text-sm font-bold text-stone-900">{card.th}</h3>
                  <p className="text-xs text-stone-600 leading-relaxed mt-0.5">
                    {card.summary}
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5 pt-1">
                  {card.examples.map(([word, meaning]) => (
                    <span
                      key={`${card.id}-${word}`}
                      title={meaning}
                      className="px-2 py-0.5 rounded-lg bg-white border border-stone-200 text-xs font-medium text-stone-800"
                    >
                      {word}
                    </span>
                  ))}
                </div>
              </div>

              {card.tipCards && card.tipCards.length > 0 && (
                <button
                  type="button"
                  onClick={() => setActiveTip(card)}
                  className="w-full py-1.5 px-3 rounded-xl text-xs font-bold bg-white hover:bg-stone-100 text-stone-800 border border-stone-200 transition-colors text-center"
                >
                  ✦ {card.tipLabel ?? 'ดูจุดหลอกสำคัญ'}
                </button>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Section 3: จุดหลอกแบบแท็บสลับ */}
      <section className="bg-white rounded-2xl border border-stone-200 p-4 sm:p-6 space-y-4 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-base sm:text-lg font-bold text-stone-800">
              จุดหลอกยอดฮิตใน TOEIC
            </h2>
            <p className="text-xs sm:text-sm text-stone-500">
              สลับแท็บเพื่อเทียบคู่คำที่ข้อสอบชอบเอามาหลอก
            </p>
          </div>

          <div className="flex flex-wrap gap-1.5 bg-stone-100 p-1 rounded-xl border border-stone-200">
            {PRONOUN_TRAP_ITEMS.map((item) => {
              const isSelected = item.id === trapTab;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setTrapTab(item.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${
                    isSelected
                      ? 'bg-[#2e1065] text-white shadow-sm'
                      : 'text-stone-600 hover:text-stone-900'
                  }`}
                >
                  {item.tabLabel}
                </button>
              );
            })}
          </div>
        </div>

        <div className="space-y-3">
          <div className="space-y-1">
            <h3 className="text-sm sm:text-base font-bold text-stone-900">
              {activeTrap.title}
            </h3>
            <p className="text-xs sm:text-sm text-stone-600">
              {activeTrap.subtitle}
            </p>
          </div>

          <div className="rounded-xl bg-amber-50 border border-amber-200 px-3.5 py-2.5 text-xs sm:text-sm text-amber-900">
            <strong>ทริคจำเร็ว:</strong> {activeTrap.toeicTip}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {[activeTrap.left, activeTrap.right].map((side, idx) => (
              <div
                key={`${activeTrap.id}-${side.label}`}
                className={`rounded-2xl border p-4 space-y-2.5 ${
                  idx === 0
                    ? 'bg-sky-50/70 border-sky-200'
                    : 'bg-rose-50/70 border-rose-200'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-base font-extrabold text-stone-900">
                    {side.label}
                  </span>
                  <span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-white/80 text-stone-700 border border-stone-200">
                    {side.tag}
                  </span>
                </div>

                <p className="text-xs sm:text-sm text-stone-700 leading-relaxed">
                  {side.rule}
                </p>

                <div className="space-y-2 pt-1">
                  {side.examples.map((ex) => (
                    <div
                      key={ex.en}
                      className="rounded-xl bg-white/90 border border-stone-200/80 px-3 py-2 space-y-0.5"
                    >
                      <div className="text-xs sm:text-sm font-bold text-stone-900">
                        {ex.en}
                      </div>
                      <div className="text-xs text-stone-600">
                        {ex.th}
                        {ex.note && (
                          <span className="ml-1.5 px-1.5 py-0.5 rounded bg-stone-100 text-[10px] font-bold text-stone-600">
                            {ex.note}
                          </span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {activeTrap.extraNote && (
            <div className="rounded-2xl bg-stone-50 border border-stone-200 p-3.5 space-y-2">
              <div className="text-xs font-bold text-stone-700">
                {activeTrap.extraNote.title}
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {activeTrap.extraNote.points.map(([label, desc]) => (
                  <div
                    key={label}
                    className="rounded-xl bg-white border border-stone-200 px-3 py-2"
                  >
                    <div className="text-xs font-bold text-stone-800">
                      {label}
                    </div>
                    <div className="text-xs text-stone-600">{desc}</div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Modal: การ์ดสรุปจุดหลอกจาก Section 2 */}
      {activeTip && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-stone-950/45 backdrop-blur-[2px] p-4"
          onClick={() => setActiveTip(null)}
        >
          <div
            className="w-full max-w-xl max-h-[85vh] overflow-y-auto rounded-3xl bg-white border border-stone-200 shadow-2xl p-5 sm:p-6 space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3 border-b border-stone-100 pb-3.5">
              <div className="space-y-1.5">
                <span
                  className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border ${activeTip.badgeClass}`}
                >
                  <span>✦</span>
                  <span>{activeTip.en}</span>
                </span>
                <h3 className="text-lg sm:text-xl font-bold text-stone-900">
                  {activeTip.tipTitle ?? activeTip.th}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setActiveTip(null)}
                aria-label="ปิดหน้าต่าง"
                className="w-9 h-9 rounded-full bg-stone-100 hover:bg-stone-200 text-stone-600 font-bold flex items-center justify-center shrink-0"
              >
                ✕
              </button>
            </div>
{/* ตารางจุดตัดผสมคำ 4×3 สำหรับ Indefinite Pronouns */}
            {activeTip.id === 'indefinite' && (
              <div className="overflow-x-auto rounded-2xl border border-stone-200">
                <table className="w-full text-center text-xs sm:text-sm border-collapse min-w-[380px]">
                  <thead>
                    <tr className="bg-emerald-50/90 text-emerald-900 border-b border-stone-200">
                      <th className="py-2 px-2.5 font-bold text-left text-stone-600">
                        คำหน้า \ คำท้าย
                      </th>
                      <th className="py-2 px-2.5 font-extrabold">
                        -one <span className="font-normal text-[11px] opacity-80">(คน)</span>
                      </th>
                      <th className="py-2 px-2.5 font-extrabold">
                        -body <span className="font-normal text-[11px] opacity-80">(คน)</span>
                      </th>
                      <th className="py-2 px-2.5 font-extrabold">
                        -thing <span className="font-normal text-[11px] opacity-80">(สิ่งของ)</span>
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-200/70">
                    {[
                      { prefix: 'every- (ทุก)', one: 'everyone', body: 'everybody', thing: 'everything' },
                      { prefix: 'some- (บาง)', one: 'someone', body: 'somebody', thing: 'something' },
                      { prefix: 'any- (ใด ๆ)', one: 'anyone', body: 'anybody', thing: 'anything' },
                      { prefix: 'no- (ไม่มี)', one: 'no one', body: 'nobody', thing: 'nothing' },
                    ].map((row, idx) => (
                      <tr
                        key={row.prefix}
                        className={idx % 2 === 0 ? 'bg-white' : 'bg-stone-50/80'}
                      >
                        <td className="py-2 px-2.5 font-bold text-left text-emerald-900 bg-emerald-50/40 border-r border-stone-200/70">
                          {row.prefix}
                        </td>
                        <td className="py-2 px-2.5 font-semibold text-stone-900">
                          {row.one}
                        </td>
                        <td className="py-2 px-2.5 font-semibold text-stone-900">
                          {row.body}
                        </td>
                        <td className="py-2 px-2.5 font-semibold text-stone-900">
                          {row.thing}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {activeTip.tipCards?.map((tc, idx) => {
                const tones = [
                  'bg-emerald-50/80 border-emerald-200 text-emerald-900',
                  'bg-sky-50/80 border-sky-200 text-sky-900',
                  'bg-violet-50/80 border-violet-200 text-violet-900',
                  'bg-amber-50/80 border-amber-200 text-amber-900',
                ];
                const toneClass = tones[idx % tones.length];

                return (
                  <div
                    key={`${activeTip.id}-tc-${idx}`}
                    className={`rounded-2xl border p-3.5 space-y-2 ${
                      idx === (activeTip.tipCards?.length ?? 0) - 1 &&
                      (activeTip.tipCards?.length ?? 0) % 2 === 1
                        ? 'sm:col-span-2'
                        : ''
                    } ${toneClass}`}
                  >
                    <div className="text-xs font-extrabold">{tc.label}</div>
                    <p className="text-xs sm:text-sm text-stone-700 leading-relaxed">
                      {tc.detail}
                    </p>
                    {tc.examples && (
                      <div className="space-y-1.5 pt-1">
                        {tc.examples.map(([en, th]) => (
                          <div
                            key={en}
                            className="rounded-xl bg-white/85 border border-stone-200/80 px-2.5 py-1.5"
                          >
                            <div className="text-xs font-bold text-stone-900">
                              {en}
                            </div>
                            <div className="text-[11px] text-stone-600">
                              {th}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-stone-100">
              <span className="text-xs text-stone-400">
                แตะพื้นที่ว่างด้านนอกเพื่อปิด
              </span>
              <button
                type="button"
                onClick={() => setActiveTip(null)}
                className="px-5 py-2 rounded-xl text-sm font-bold bg-[#2e1065] hover:bg-[#3b1582] text-white transition-colors"
              >
                เข้าใจแล้ว
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
