import React, { useState } from 'react';
import { EXAMPLES, NOUN_SUFFIX_CHEATSHEET, POPUP_BADGE, PhrasePart, ROLES } from '../data/nounGuideData';

function ColoredPhrase({
  part, boxClass, headClass, ids, selectedId, onOpen,
}: {
  part: PhrasePart; boxClass: string; headClass: string;
  ids: { group: string; det: string; adj: string }; selectedId: string; onOpen: (id: string) => void;
}) {
  return (
    <span
      role="button" tabIndex={0}
      onClick={() => onOpen(ids.group)}
      onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && onOpen(ids.group)}
      className={`inline-flex items-baseline gap-1.5 border border-b-2 px-2.5 py-1 rounded-md cursor-pointer ${boxClass}`}
    >
      {part.det && (
        <button type="button" onClick={(e) => { e.stopPropagation(); onOpen(ids.det); }}
          className={`font-semibold text-indigo-700 hover:underline ${selectedId === ids.det ? 'underline decoration-2' : ''}`}>
          {part.det}
        </button>
      )}
      {part.adj && (
        <button type="button" onClick={(e) => { e.stopPropagation(); onOpen(ids.adj); }}
          className={`font-semibold text-fuchsia-700 hover:underline ${selectedId === ids.adj ? 'underline decoration-2' : ''}`}>
          {part.adj}
        </button>
      )}
      <span className={`font-semibold ${headClass}`}>{part.head}</span>
    </span>
  );
}

export function NounPositionGuide({ onNext }: { onNext?: () => void }) {
  const [lv, setLv] = useState(0);
  const [tab, setTab] = useState<'position' | 'affixes'>('position');
  const [selectedId, setSelectedId] = useState('subj');
  const [showPopup, setShowPopup] = useState(true);
  const [playing, setPlaying] = useState(false);

  const cur = EXAMPLES[lv];
  const active = cur.items.find((i) => i.id === selectedId) ?? cur.items[0];

  const openInfo = (id: string) => { setSelectedId(id); setTab('position'); setShowPopup(true); };
  const changeLv = (idx: number) => { setLv(idx); setSelectedId('subj'); setShowPopup(true); };

  const playAudio = () => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(cur.spoken);
    u.lang = 'en-US';
    setPlaying(true);
    u.onend = u.onerror = () => setPlaying(false);
    window.speechSynthesis.speak(u);
  };

  return (
    <div className="w-full max-w-2xl mx-auto space-y-4 pb-24">
      <section className="bg-white rounded-2xl border border-stone-200 p-4 sm:p-5 space-y-4 shadow-sm">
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
            <span key={r.key} className={`inline-flex items-center gap-1.5 border px-2 py-0.5 rounded-lg text-[11px] ${r.badge}`}>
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
                <button key={ex.level} type="button" onClick={() => changeLv(i)}
                  className={`px-2 py-0.5 rounded-lg font-semibold border ${i === lv ? 'bg-stone-900 text-white border-stone-900' : 'bg-stone-50 text-stone-600 border-stone-200'}`}>
                  Lv.{ex.level}
                </button>
              ))}
              <span className="text-[11px] text-stone-400">{cur.title}</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="inline-flex rounded-lg border border-stone-200 bg-stone-50 p-0.5 text-[11px] font-semibold">
                <button type="button" onClick={() => { setTab('position'); setShowPopup(true); }} className={`px-2 py-0.5 rounded-md ${tab === 'position' ? 'bg-white text-stone-900' : 'text-stone-500'}`}>ตำแหน่ง</button>
                <button type="button" onClick={() => { setTab('affixes'); setShowPopup(true); }} className={`px-2 py-0.5 rounded-md ${tab === 'affixes' ? 'bg-white text-stone-900' : 'text-stone-500'}`}>Pre/Suf</button>
              </div>
              <button type="button" onClick={() => setShowPopup((p) => !p)} className="font-semibold text-amber-800 underline">{showPopup ? 'ซ่อน' : 'ดู'}</button>
            </div>
          </div>

          <p className="text-base sm:text-lg font-medium flex flex-wrap items-center gap-1.5">
            <ColoredPhrase part={cur.subject} boxClass="bg-blue-50/80 border-blue-200 border-b-blue-500" headClass="text-blue-900" ids={{ group: 'subj', det: 'subjDet', adj: 'subjAdj' }} selectedId={selectedId} onOpen={openInfo} />
            <button type="button" onClick={() => openInfo('verb')} className="px-2 py-1 rounded-md bg-stone-100 border-b-2 border-stone-400 text-stone-700">{cur.verb}</button>
            <ColoredPhrase part={cur.object} boxClass="bg-emerald-50/80 border-emerald-200 border-b-emerald-500" headClass="text-emerald-900" ids={{ group: 'obj', det: 'objDet', adj: 'objAdj' }} selectedId={selectedId} onOpen={openInfo} />
            {cur.prep && (
              <>
                <span className="text-stone-600">{cur.prep.word}</span>
                <ColoredPhrase part={cur.prep} boxClass="bg-amber-50/80 border-amber-200 border-b-amber-500" headClass="text-amber-900" ids={{ group: 'prep', det: 'prepDet', adj: 'prepAdj' }} selectedId={selectedId} onOpen={openInfo} />
              </>
            )}
            <span>.</span>
          </p>

          <p className="text-xs text-stone-500">คำแปล: {cur.translation}</p>

          {showPopup && tab === 'position' && (
            <div className="rounded-xl border border-stone-200 bg-stone-50 p-3 flex items-start justify-between gap-3">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className={`px-2 py-0.5 rounded-full text-xs font-bold ${POPUP_BADGE[active.color]}`}>{active.role}</span>
                  <span className="text-sm font-bold text-stone-900">{active.label}</span>
                </div>
                <p className="text-xs sm:text-sm text-stone-600">{active.rule}</p>
              </div>
              <button type="button" onClick={() => setShowPopup(false)} className="text-stone-400 font-bold px-1.5">✕</button>
            </div>
          )}

          {showPopup && tab === 'affixes' && (
            <div className="rounded-xl border border-stone-200 bg-stone-50 p-3 space-y-2">
              <div className="grid sm:grid-cols-2 gap-2">
                {cur.affixes.map((af) => (
                  <div key={`${af.kind}-${af.token}`} className="rounded-lg bg-white border border-stone-200 p-2.5 text-xs space-y-1">
                    <div className="flex items-center gap-2">
                      <span className={`px-2 py-0.5 rounded-full text-[11px] font-bold ${POPUP_BADGE[af.kind]}`}>{af.kind === 'prefix' ? 'Prefix' : 'Suffix'}</span>
                      <strong className="text-sm text-stone-900">{af.token}</strong>
                      <span className="text-stone-400">จาก {af.baseWord}</span>
                    </div>
                    <p className="text-stone-700">{af.meaning} · {af.example}</p>
                  </div>
                ))}
              </div>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {NOUN_SUFFIX_CHEATSHEET.map((item) => (
                  <span key={item.suf} className="text-[11px] bg-white border border-stone-200 rounded-md px-2 py-0.5">
                    <strong className="text-rose-700">{item.suf}</strong> · {item.ex}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      <section className="bg-white rounded-2xl border border-stone-200 p-4 sm:p-5 space-y-3 shadow-sm">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-bold text-stone-800">ประเภทคำนาม · Lv.{cur.level}</h2>
          <span className="text-[11px] text-stone-400">ตามเลเวลที่เลือก</span>
        </div>
        <div className="grid sm:grid-cols-2 gap-2.5">
          {cur.nounTypes.map((nt) => (
            <div key={nt.word} className="rounded-xl bg-stone-50 border border-stone-200 p-3 space-y-1">
              <div className="flex items-center justify-between gap-2">
                <span className="text-sm font-bold text-stone-900">{nt.word}</span>
                <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-white border border-stone-200">{nt.type}</span>
              </div>
              <div className="text-xs font-semibold text-amber-800">{nt.typeTh}</div>
              <p className="text-xs text-stone-600">{nt.note}</p>
            </div>
          ))}
        </div>
      </section>

      <div className="fixed bottom-0 inset-x-0 bg-white/95 backdrop-blur border-t border-stone-200 px-4 py-3">
        <div className="max-w-2xl mx-auto flex items-center justify-between gap-3">
          <button type="button" onClick={playAudio} className="px-5 py-2.5 rounded-xl bg-stone-100 text-stone-800 text-sm font-semibold">
            {playing ? 'กำลังอ่าน...' : '▶ Play Audio'}
          </button>
          <button type="button" onClick={() => (lv < EXAMPLES.length - 1 ? changeLv(lv + 1) : onNext?.())} className="px-6 py-2.5 rounded-xl bg-amber-800 text-white text-sm font-semibold">
            {lv < EXAMPLES.length - 1 ? `Next Level (${lv + 2}/5) →` : 'Next →'}
          </button>
        </div>
      </div>
    </div>
  );
}
