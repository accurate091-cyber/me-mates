import React, { useState } from 'react';

type RoleKey = 'subject' | 'object' | 'prep' | 'detAdj';

interface NounItem {
  id: string;
  label: string;
  role: string;
  roleTh: string;
  rule: string;
  color: RoleKey;
  prefix?: string;
}

const ROLES: { key: RoleKey; en: string; th: string; badge: string; dot: string }[] = [
  { key: 'subject', en: 'Subject', th: 'ประธาน', badge: 'bg-blue-50 border-blue-200 text-blue-800', dot: 'bg-blue-500' },
  { key: 'object', en: 'Object', th: 'กรรม', badge: 'bg-emerald-50 border-emerald-200 text-emerald-800', dot: 'bg-emerald-500' },
  { key: 'prep', en: 'Preposition', th: 'หลังบุพบท', badge: 'bg-amber-50 border-amber-200 text-amber-800', dot: 'bg-amber-500' },
  { key: 'detAdj', en: 'Det / Adj', th: 'หลังคำนำหน้า/ขยาย', badge: 'bg-purple-50 border-purple-200 text-purple-800', dot: 'bg-purple-500' },
];

const NOUN_ITEMS: NounItem[] = [
  {
    id: 'subj',
    label: 'The developer',
    role: 'Subject',
    roleTh: 'ประธาน',
    rule: "อยู่หน้ากริยา 'deployed' ทำหน้าที่เป็นผู้กระทำ",
    color: 'subject',
  },
  {
    id: 'obj',
    label: 'feature',
    prefix: 'a new',
    role: 'Object (Det + Adj + N)',
    roleTh: 'กรรมที่มีคำขยายนำหน้า',
    rule: "อยู่หลัง 'a new' และทำหน้าที่เป็นกรรมตรงของ 'deployed'",
    color: 'object',
  },
  {
    id: 'prep',
    label: 'the server',
    role: 'Object of Preposition',
    roleTh: 'กรรมของบุพบท',
    rule: "ตามหลังคำบุพบท 'on' เพื่อทำให้วลีสมบูรณ์",
    color: 'prep',
  },
];

const POPUP_BADGE: Record<RoleKey, string> = {
  subject: 'bg-blue-100 text-blue-800',
  object: 'bg-emerald-100 text-emerald-800',
  prep: 'bg-amber-100 text-amber-800',
  detAdj: 'bg-purple-100 text-purple-800',
};

const CHIP_STYLE: Record<RoleKey, string> = {
  subject: 'bg-blue-50 text-blue-800 border-b-2 border-blue-500',
  object: 'bg-emerald-50 text-emerald-800 border-b-2 border-emerald-500',
  prep: 'bg-amber-50 text-amber-800 border-b-2 border-amber-500',
  detAdj: 'bg-purple-50 text-purple-800 border-b-2 border-purple-500',
};

export function NounPositionGuide({ onNext }: { onNext?: () => void }) {
  const [selectedId, setSelectedId] = useState<string>('subj');
  const [showPopup, setShowPopup] = useState<boolean>(true);
  const [playing, setPlaying] = useState<boolean>(false);

  const active = NOUN_ITEMS.find((item) => item.id === selectedId) ?? NOUN_ITEMS[0];

  const handlePlay = () => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance('The developer deployed a new feature on the server.');
    utter.lang = 'en-US';
    setPlaying(true);
    utter.onend = () => setPlaying(false);
    utter.onerror = () => setPlaying(false);
    window.speechSynthesis.speak(utter);
  };

  return (
    <div className="w-full max-w-2xl mx-auto space-y-5 pb-24">
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        {ROLES.map((r) => (
          <div key={r.key} className={`flex items-center gap-2 border px-3 py-2 rounded-xl ${r.badge}`}>
            <span className={`w-2.5 h-2.5 rounded-full ${r.dot}`} />
            <div className="leading-tight">
              <p className="text-xs font-bold">{r.en}</p>
              <p className="text-[11px] opacity-80">{r.th}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-2xl border border-stone-200 p-6 space-y-5">
        <div className="flex items-center justify-between text-xs text-stone-500">
          <span>กดคำนามในประโยคเพื่อดูตำแหน่ง</span>
          <button
            type="button"
            onClick={() => setShowPopup((prev) => !prev)}
            className="font-semibold text-amber-800 underline"
          >
            {showPopup ? 'ซ่อนคำอธิบาย' : 'แสดงคำอธิบาย'}
          </button>
        </div>

        <p className="text-xl sm:text-2xl font-medium text-stone-800 flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => {
              setSelectedId('subj');
              setShowPopup(true);
            }}
            className={`px-2.5 py-1 rounded-lg ${CHIP_STYLE.subject}`}
          >
            The developer
          </button>
          <span>deployed</span>
          <span className="inline-flex items-center gap-1.5 bg-purple-50 px-2 py-1 rounded-lg border border-purple-200">
            <span className="text-xs font-semibold text-purple-700 bg-purple-100 px-1.5 py-0.5 rounded">
              a new
            </span>
            <button
              type="button"
              onClick={() => {
                setSelectedId('obj');
                setShowPopup(true);
              }}
              className={`px-2 py-0.5 rounded-md ${CHIP_STYLE.object}`}
            >
              feature
            </button>
          </span>
          <span>on</span>
          <button
            type="button"
            onClick={() => {
              setSelectedId('prep');
              setShowPopup(true);
            }}
            className={`px-2.5 py-1 rounded-lg ${CHIP_STYLE.prep}`}
          >
            the server
          </button>
          <span>.</span>
        </p>

        {showPopup && (
          <div className="rounded-xl border border-stone-200 bg-stone-50 p-4 flex items-start justify-between gap-3">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className={`px-2 py-0.5 rounded-full text-xs font-bold ${POPUP_BADGE[active.color]}`}>
                  {active.role}
                </span>
                <span className="text-sm font-bold text-stone-900">{active.label}</span>
              </div>
              <p className="text-sm text-stone-600">{active.rule}</p>
            </div>
            <button
              type="button"
              onClick={() => setShowPopup(false)}
              className="text-stone-400 hover:text-stone-700 text-sm font-bold px-1.5"
              aria-label="Close"
            >
              ✕
            </button>
          </div>
        )}
      </div>

      <div className="fixed bottom-0 inset-x-0 bg-white/95 backdrop-blur border-t border-stone-200 px-4 py-3">
        <div className="max-w-2xl mx-auto flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={handlePlay}
            className="px-5 py-2.5 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-800 text-sm font-semibold"
          >
            {playing ? 'กำลังอ่าน...' : '▶ Play Audio'}
          </button>
          <button
            type="button"
            onClick={onNext}
            className="px-6 py-2.5 rounded-xl bg-amber-800 hover:bg-amber-900 text-white text-sm font-semibold"
          >
            Next →
          </button>
        </div>
      </div>
    </div>
  );
}
