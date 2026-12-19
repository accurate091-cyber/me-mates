import React, { useState } from 'react';
import { EXAMPLES, POPUP_BADGE, type PhrasePart, ROLES } from '../data/pos/noun/position';
import { NOUN_TYPE_CARDS, type NounTypeCard } from '../data/pos/noun/types';
import { NOUN_AFFIX_ITEMS, type NounAffixItem } from '../data/pos/noun/affixes';
import { NounRulesSection } from './pos/noun/NounRulesSection';

function ColoredPhrase({
  part,
  boxClass,
  headClass,
  ids,
  selectedId,
  onOpen,
}: {
  part: PhrasePart;
  boxClass: string;
  headClass: string;
  ids: { group: string; det: string; adj: string };
  selectedId: string;
  onOpen: (id: string) => void;
}) {
  return (
    <span
      role="button"
      tabIndex={0}
      onClick={() => onOpen(ids.group)}
      onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && onOpen(ids.group)}
      className={`inline-flex items-baseline gap-1.5 border border-b-2 px-2.5 py-1 rounded-md cursor-pointer ${boxClass}`}
    >
      {part.det && (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onOpen(ids.det);
          }}
          className={`font-semibold text-indigo-700 hover:underline ${
            selectedId === ids.det ? 'underline decoration-2' : ''
          }`}
        >
          {part.det}
        </button>
      )}
      {part.adj && (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onOpen(ids.adj);
          }}
          className={`font-semibold text-fuchsia-700 hover:underline ${
            selectedId === ids.adj ? 'underline decoration-2' : ''
          }`}
        >
          {part.adj}
        </button>
      )}
      <span className={`font-semibold ${headClass}`}>{part.head}</span>
    </span>
  );
}

export function NounPositionGuide() {
  const [lv, setLv] = useState(0);
  const [selectedId, setSelectedId] = useState('subj');
  const [showPopup, setShowPopup] = useState(true);
  const [activeTip, setActiveTip] = useState<NounTypeCard | null>(null);
  const [selectedAffix, setSelectedAffix] = useState<NounAffixItem | null>(null);
  const [affixTab, setAffixTab] = useState<'suffix' | 'prefix'>('suffix');

  const cur = EXAMPLES[lv];
  const active = cur.items.find((i) => i.id === selectedId) ?? cur.items[0];

  const openInfo = (id: string) => {
    setSelectedId(id);
    setShowPopup(true);
  };
  const changeLv = (idx: number) => {
    setLv(idx);
    setSelectedId('subj');
    setShowPopup(true);
  };

  return (
    <div className="w-full max-w-2xl mx-auto space-y-4 pb-6">
      {/* Section 1: ตำแหน่งคำในประโยค */}
      <section className="bg-white rounded-2xl border border-stone-200 p-4 sm:p-5 space-y-4 shadow-sm">
        <div className="space-y-1">
          <h2 className="text-lg sm:text-xl font-extrabold text-stone-900">
            ตำแหน่งของ Noun
          </h2>
          <p className="text-xs sm:text-sm text-stone-500">
            คลิกที่คำไฮไลต์สีในประโยคเพื่อดูสูตรและเหตุผล · เทียบตำแหน่งจากโครงสร้างหลัก
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 text-base sm:text-xl font-extrabold">
          <span className="text-sm sm:text-base font-bold text-stone-600">โครงสร้าง</span>
          <span className="px-3.5 py-1.5 rounded-xl bg-blue-100 text-blue-900">S : Subject</span>
          <span className="text-stone-400">+</span>
          <span className="px-3.5 py-1.5 rounded-xl bg-stone-200 text-stone-900">V : Verb</span>
          <span className="text-stone-400">+</span>
          <span className="px-3.5 py-1.5 rounded-xl bg-emerald-100 text-emerald-900">O : Object</span>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {ROLES.map((r) => (
            <span
              key={r.key}
              className={`inline-flex items-center gap-1.5 border px-2 py-0.5 rounded-lg text-[11px] ${r.badge}`}
            >
              <span className={`w-2 h-2 rounded-full ${r.dot}`} />
              <span className="font-bold">{r.en}</span>
              <span className="opacity-80">{r.th}</span>
            </span>
          ))}
        </div>

        <div className="border-t border-stone-200 pt-3.5 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-stone-500">
            <div className="flex flex-wrap items-center gap-1.5">
              {EXAMPLES.map((ex, i) => (
                <button
                  key={ex.level}
                  type="button"
                  onClick={() => changeLv(i)}
                  className={`px-2 py-0.5 rounded-lg font-semibold border ${
                    i === lv
                      ? 'bg-stone-900 text-white border-stone-900'
                      : 'bg-stone-50 text-stone-600 border-stone-200'
                  }`}
                >
                  Lv.{ex.level}
                </button>
              ))}
              <span className="text-[11px] text-stone-400">{cur.title}</span>
            </div>
            <button
              type="button"
              onClick={() => setShowPopup((p) => !p)}
              className="font-semibold text-amber-800 underline"
            >
              {showPopup ? 'ซ่อนคำอธิบาย' : 'ดูคำอธิบาย'}
            </button>
          </div>

          <p className="text-base sm:text-lg font-medium flex flex-wrap items-center gap-1.5">
            <ColoredPhrase
              part={cur.subject}
              boxClass="bg-blue-50/80 border-blue-200 border-b-blue-500"
              headClass="text-blue-900"
              ids={{ group: 'subj', det: 'subjDet', adj: 'subjAdj' }}
              selectedId={selectedId}
              onOpen={openInfo}
            />
            <button
              type="button"
              onClick={() => openInfo('verb')}
              className="px-2 py-1 rounded-md bg-stone-100 border-b-2 border-stone-400 text-stone-700"
            >
              {cur.verb}
            </button>
            <ColoredPhrase
              part={cur.object}
              boxClass="bg-emerald-50/80 border-emerald-200 border-b-emerald-500"
              headClass="text-emerald-900"
              ids={{ group: 'obj', det: 'objDet', adj: 'objAdj' }}
              selectedId={selectedId}
              onOpen={openInfo}
            />
            {cur.prep && (
              <>
                <span className="text-stone-600">{cur.prep.word}</span>
                <ColoredPhrase
                  part={cur.prep}
                  boxClass="bg-amber-50/80 border-amber-200 border-b-amber-500"
                  headClass="text-amber-900"
                  ids={{ group: 'prep', det: 'prepDet', adj: 'prepAdj' }}
                  selectedId={selectedId}
                  onOpen={openInfo}
                />
              </>
            )}
            <span>.</span>
          </p>

          <p className="text-xs text-stone-500">คำแปล: {cur.translation}</p>

          {showPopup && (
            <div className="rounded-xl border border-stone-200 bg-stone-50 p-3 flex items-start justify-between gap-3">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className={`px-2 py-0.5 rounded-full text-xs font-bold ${POPUP_BADGE[active.color]}`}>
                    {active.role}
                  </span>
                  <span className="text-sm font-bold text-stone-900">{active.label}</span>
                </div>
                <p className="text-xs sm:text-sm text-stone-600">{active.rule}</p>
              </div>
              <button
                type="button"
                onClick={() => setShowPopup(false)}
                className="text-stone-400 font-bold px-1.5"
              >
                ✕
              </button>
            </div>
          )}
        </div>
      </section>

     {/* Section 2: ประเภทคำนาม (บทเรียนอิสระ 5 หมวดหลัก + ป๊อปอัปข้อควรระวัง) */}
      <section className="bg-white rounded-2xl border border-stone-200 p-4 sm:p-6 space-y-4 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-base sm:text-lg font-bold text-stone-800">
            ประเภทคำนาม (5 หมวดหลัก)
          </h2>
          <span className="text-xs sm:text-sm text-stone-400">
            
          </span>
        </div>

        <div className="grid grid-cols-1 gap-3.5">
          {NOUN_TYPE_CARDS.map((card) => (
            <div
              key={card.id}
              className="rounded-xl bg-stone-50 border border-stone-200 p-4 sm:p-5 space-y-3"
            >
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={`px-3 py-1 rounded-full text-xs sm:text-sm font-bold border ${card.badgeClass}`}
                  >
                    {card.en}
                  </span>
                  <span className="text-sm font-semibold text-stone-700">
                    {card.th}
                  </span>
                </div>

                {card.tipLabel && card.tipPoints && (
                  <button
                    type="button"
                    onClick={() => setActiveTip(card)}
                    className="px-3 py-1.5 rounded-lg text-xs sm:text-sm font-bold bg-white border border-stone-300 text-amber-800 hover:bg-amber-50 transition-colors shrink-0"
                  >
                    {card.tipLabel}
                  </button>
                )}
              </div>

              <p className="text-sm text-stone-600 leading-relaxed">
                {card.summary}
              </p>

              <div className="flex flex-wrap gap-2 pt-0.5">
                {card.examples.map(([word, meaning]) => (
                  <span
                    key={`${card.id}-${word}`}
                    className="inline-flex items-center gap-1.5 text-sm bg-white border border-stone-200 text-stone-800 rounded-lg px-3 py-1.5"
                  >
                    <strong className="font-semibold text-stone-900">
                      {word}
                    </strong>
                    <span className="text-xs sm:text-sm text-stone-500">
                      {meaning}
                    </span>
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
              <NounRulesSection />
      </section>



      {/* Section 3: Prefix & Suffix ของคำนาม (แท็บสลับ + จัดแถวตามกลุ่ม) */}
     {/* Section 3: Prefix & Suffix ของคำนาม (แท็บสลับ + จัดแถวตามกลุ่ม) */}
      <section className="bg-white rounded-2xl border border-stone-200 p-4 sm:p-6 space-y-4 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-base sm:text-lg font-bold text-stone-800">
              Prefix &amp; Suffix ของคำนาม
            </h2>
            <p className="text-xs sm:text-sm text-stone-400">
              Pre- เติมหน้าคำ · Suffix - เติมหลังคำ · คลิกที่แต่ละตัวเพื่อดูตัวอย่างคำและคำแปลไทย
            </p>
          </div>

          <div className="inline-flex rounded-xl bg-stone-100 p-1 border border-stone-200">
            <button
              type="button"
              onClick={() => setAffixTab('suffix')}
              className={`px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-bold transition-colors ${
                affixTab === 'suffix'
                  ? 'bg-rose-600 text-white shadow-sm'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              Suffix - เติมหลังคำ
            </button>
            <button
              type="button"
              onClick={() => setAffixTab('prefix')}
              className={`px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-bold transition-colors ${
                affixTab === 'prefix'
                  ? 'bg-cyan-700 text-white shadow-sm'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              Pre - เติมหน้าคำ
            </button>
          </div>
        </div>

        <div className="space-y-4">
          {Array.from(
            new Set(
              NOUN_AFFIX_ITEMS.filter((item) => item.kind === affixTab).map(
                (item) => item.group
              )
            )
          ).map((groupName) => (
            <div key={groupName} className="space-y-2">
              <h3 className="text-xs sm:text-sm font-bold text-stone-600">
                {groupName}
              </h3>
              <div className="flex flex-wrap gap-2">
                {NOUN_AFFIX_ITEMS.filter(
                  (item) => item.kind === affixTab && item.group === groupName
                ).map((item) => {
                  const isSelected = selectedAffix?.id === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setSelectedAffix(item)}
                      className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-sm font-semibold transition-colors ${
                        isSelected
                          ? 'bg-stone-900 text-white border-stone-900'
                          : 'bg-stone-50 text-stone-800 border-stone-200 hover:bg-stone-100'
                      }`}
                    >
                      <strong>{item.token}</strong>
                      {item.toeicHighFreq && (
                        <span
                          className={`text-[10px] px-1.5 py-0.5 rounded-full font-bold ${
                            isSelected
                              ? 'bg-amber-400 text-stone-900'
                              : 'bg-amber-100 text-amber-800'
                          }`}
                        >
                          TOEIC
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Modal: ข้อควรระวัง / อ่านเพิ่มเติมของประเภทคำนาม */}
      {activeTip && (
        <div
          className="fixed inset-0 z-50 bg-black/45 backdrop-blur-[1px] flex items-center justify-center p-4"
          onClick={() => setActiveTip(null)}
        >
          <div
            className="w-full max-w-md bg-white rounded-2xl border border-stone-200 shadow-xl p-5 space-y-3"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="space-y-1">
                <span className={`inline-block px-2 py-0.5 rounded-full text-[11px] font-bold border ${activeTip.badgeClass}`}>
                  {activeTip.en}
                </span>
                <h3 className="text-base font-extrabold text-stone-900">{activeTip.tipTitle}</h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveTip(null)}
                className="text-stone-400 hover:text-stone-700 font-bold px-1.5 text-lg leading-none"
                aria-label="ปิดหน้าต่าง"
              >
                ✕
              </button>
            </div>

            <ul className="space-y-2 text-xs sm:text-sm text-stone-700 list-disc pl-5 leading-relaxed">
              {activeTip.tipPoints?.map((point, idx) => (
                <li key={idx}>{point}</li>
              ))}
            </ul>

            <div className="pt-2 flex justify-end">
              <button
                type="button"
                onClick={() => setActiveTip(null)}
                className="px-4 py-1.5 rounded-xl bg-stone-900 text-white text-xs font-bold hover:opacity-90"
              >
                เข้าใจแล้ว
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal: ตัวอย่างคำของ Prefix / Suffix */}
      {selectedAffix && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-stone-950/45 backdrop-blur-[2px] p-4"
          onClick={() => setSelectedAffix(null)}
        >
          <div
            className="w-full max-w-lg max-h-[85vh] overflow-y-auto rounded-3xl bg-white border border-stone-200 shadow-2xl p-5 sm:p-6 space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-3 border-b border-stone-100 pb-3.5">
              <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span
                    className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-bold ${
                      selectedAffix.kind === 'prefix'
                        ? 'bg-cyan-100 text-cyan-800'
                        : 'bg-rose-100 text-rose-800'
                    }`}
                  >
                    {selectedAffix.kind === 'prefix'
                      ? 'Pre - เติมหน้าคำ'
                      : 'Suffix - เติมหลังคำ'}
                  </span>
                  <span className="text-xs font-medium text-stone-500">
                    {selectedAffix.group}
                  </span>
                  {selectedAffix.toeicHighFreq && (
                    <span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-amber-100 text-amber-800">
                      ออก TOEIC บ่อย
                    </span>
                  )}
                </div>

                <h3 className="text-xl font-extrabold text-stone-900">
                  {selectedAffix.token}
                </h3>
                <p className="text-sm text-stone-600 leading-relaxed">
                  {selectedAffix.meaning}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setSelectedAffix(null)}
                aria-label="ปิดหน้าต่าง"
                className="w-9 h-9 rounded-full bg-stone-100 hover:bg-stone-200 text-stone-600 font-bold flex items-center justify-center transition-colors shrink-0"
              >
                ✕
              </button>
            </div>

            {/* Examples */}
            <div className="space-y-2">
              <div className="text-xs font-bold text-stone-500">
                ตัวอย่างคำศัพท์
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {selectedAffix.examples.map(([word, meaning]) => (
                  <div
                    key={`${selectedAffix.id}-${word}`}
                    className="rounded-2xl bg-stone-50 border border-stone-200 px-3.5 py-2.5 space-y-0.5"
                  >
                    <div className="text-sm font-bold text-stone-900">
                      {word}
                    </div>
                    <div className="text-xs text-stone-600 leading-snug">
                      {meaning}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between pt-2 border-t border-stone-100">
              <span className="text-xs text-stone-400">
                แตะพื้นที่ว่างด้านนอกเพื่อปิด
              </span>
              <button
                type="button"
                onClick={() => setSelectedAffix(null)}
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
