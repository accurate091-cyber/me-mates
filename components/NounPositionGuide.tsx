import React, { useState } from 'react';

type RoleKey = 'subject' | 'object' | 'prep' | 'detAdj';

interface NounItem {
  id: string;
  label: string;
  role: string;
  roleTh: string;
  rule: string;
  color: RoleKey;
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
    role: 'Subject (S)',
    roleTh: 'ประธาน',
    rule: "อยู่หน้ากริยา 'deployed' ทำหน้าที่เป็นผู้กระทำในโครง S + V + O",
    color: 'subject',
  },
  {
    id: 'obj',
    label: 'feature',
    role: 'Object (O)',
    roleTh: 'กรรมตรง',
    rule: "เป็นกรรมตรงของ 'deployed' (เมื่อเปิดชั้น Det / Adj จะรวม 'a new' เป็นก้อนกรรมเดียวกัน)",
    color: 'object',
  },
  {
    id: 'detAdj',
    label: 'a new',
    role: 'Det / Adj Layer',
    roleTh: 'ส่วนแทรกหน้ากรรม',
    rule: "แทรกอยู่หน้า 'feature' เพื่อขยายรายละเอียด ไม่ได้เปลี่ยนหน้าที่หลักว่าทั้งก้อนเป็น Object",
    color: 'detAdj',
  },
  {
    id: 'prep',
    label: 'the server',
    role: 'Object of Preposition',
    roleTh: 'กรรมของบุพบท',
    rule: "ตามหลังคำบุพบท 'on' เพื่อต่อส่วนขยายสถานที่ให้ประโยคสมบูรณ์",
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

  const [showDetAdj, setShowDetAdj] = useState<boolean>(true);
  const [showPrep, setShowPrep] = useState<boolean>(true);

  const active = NOUN_ITEMS.find((item) => item.id === selectedId) ?? NOUN_ITEMS[0];

  const spokenSentence =
    [
      'The developer',
      'deployed',
      showDetAdj ? 'a new feature' : 'feature',
      showPrep ? 'on the server' : '',
    ]
      .filter(Boolean)
      .join(' ') + '.';

  const handlePlay = () => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(spokenSentence);
    utter.lang = 'en-US';
    setPlaying(true);
    utter.onend = () => setPlaying(false);
    utter.onerror = () => setPlaying(false);
    window.speechSynthesis.speak(utter);
  };

  const resetToBaseSvo = () => {
    setShowDetAdj(false);
    setShowPrep(false);
    setSelectedId('subj');
    setShowPopup(true);
  };

  return (
    <div className="w-full max-w-2xl mx-auto space-y-4 pb-24">
      {/* เซกชันเดียว: โครงสร้าง S+V+O เด่น ๆ + ปุ่มเปิด/ปิดชั้นแทรก + 4 ช่องบอกสีตำแหน่ง/ชนิดคำ */}
      <section className="bg-white rounded-2xl border border-stone-200 p-4 sm:p-5 space-y-4 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-bold uppercase tracking-wide text-stone-500">
              โครงสร้าง
            </span>
            <div className="flex items-center gap-1.5 text-sm sm:text-base font-extrabold">
              <span className="px-2.5 py-1 rounded-lg bg-blue-100 text-blue-900">S : Subject</span>
              <span className="text-stone-400">+</span>
              <span className="px-2.5 py-1 rounded-lg bg-stone-200 text-stone-900">V : Verb</span>
              <span className="text-stone-400">+</span>
              <span className="px-2.5 py-1 rounded-lg bg-emerald-100 text-emerald-900">O : Object</span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
            <button
              type="button"
              onClick={resetToBaseSvo}
              className="px-2.5 py-1 rounded-lg border border-stone-300 bg-stone-50 text-stone-700 font-semibold hover:bg-stone-100"
            >
              ฐานดิบ S+V+O
            </button>
            <button
              type="button"
              onClick={() => setShowDetAdj((prev) => !prev)}
              className={`px-2.5 py-1 rounded-lg border font-semibold ${
                showDetAdj
                  ? 'bg-purple-100 border-purple-300 text-purple-800'
                  : 'bg-white border-stone-200 text-stone-500'
              }`}
            >
              {showDetAdj ? '✓ Det/Adj' : '+ Det/Adj'}
            </button>
            <button
              type="button"
              onClick={() => setShowPrep((prev) => !prev)}
              className={`px-2.5 py-1 rounded-lg border font-semibold ${
                showPrep
                  ? 'bg-amber-100 border-amber-300 text-amber-800'
                  : 'bg-white border-stone-200 text-stone-500'
              }`}
            >
              {showPrep ? '✓ Prep' : '+ Prep'}
            </button>
          </div>
        </div>

        {/* 4 ช่องบอกสีตำแหน่ง/ชนิดคำอยู่ใต้โครงสร้าง S+V+O */}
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
      </section>

      {/* การ์ดประโยคตัวอย่างที่คลิกดูคำอธิบายได้ */}
      <div className="bg-white rounded-2xl border border-stone-200 p-6 space-y-5">
        <div className="flex items-center justify-between text-xs text-stone-500">
          <span>กดคำในประโยคเพื่อดูตำแหน่ง</span>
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

          <span className="px-1.5 py-0.5 rounded-md bg-stone-100 text-stone-700">deployed</span>

          {showDetAdj ? (
            <span className="inline-flex items-center gap-1.5 bg-purple-50 px-2 py-1 rounded-lg border border-purple-200">
              <button
                type="button"
                onClick={() => {
                  setSelectedId('detAdj');
                  setShowPopup(true);
                }}
                className="text-xs font-semibold text-purple-700 bg-purple-100 px-1.5 py-0.5 rounded"
              >
                a new
              </button>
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
          ) : (
            <button
              type="button"
              onClick={() => {
                setSelectedId('obj');
                setShowPopup(true);
              }}
              className={`px-2.5 py-1 rounded-lg ${CHIP_STYLE.object}`}
            >
              feature
            </button>
          )}

          {showPrep && (
            <>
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
            </>
          )}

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
