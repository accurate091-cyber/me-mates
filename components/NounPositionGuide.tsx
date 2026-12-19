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
  { key: 'detAdj', en: 'Det / Adj', th: 'คำนำหน้า/ขยาย', badge: 'bg-purple-50 border-purple-200 text-purple-800', dot: 'bg-purple-500' },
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
    label: 'a new feature',
    role: 'Object (O)',
    roleTh: 'กรรมตรงทั้งก้อน',
    rule: "ทั้งก้อน 'a new feature' ทำหน้าที่เป็นกรรมตรงของ 'deployed' โดยมี 'feature' เป็นคำนามหลัก",
    color: 'object',
  },
  {
    id: 'detAdj',
    label: 'a new',
    role: 'Det / Adj',
    roleTh: 'ส่วนขยายหน้ากรรม',
    rule: "เป็นคำนำหน้า (a) และคำคุณศัพท์ (new) ที่ขยาย 'feature' อยู่ภายในก้อนกรรมเดียวกัน",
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
  const [showPopup, setShowPopup] = useState<boolean>(false);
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
    <div className="w-full max-w-2xl mx-auto space-y-4 pb-24">
      <section className="bg-white rounded-2xl border border-stone-200 p-4 sm:p-5 space-y-4 shadow-sm">
        {/* ส่วนบน: โครงสร้าง S+V+O + 4 ชิปสี */}
        <div className="space-y-2.5">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="text-sm sm:text-base font-bold tracking-wide text-stone-600">
              โครงสร้าง
            </span>
           <div className="flex flex-wrap items-center gap-2 text-base sm:text-xl font-extrabold">
            <span className="px-3.5 py-1.5 rounded-xl bg-blue-100 text-blue-900">S : Subject</span>
            <span className="text-stone-400">+</span>
            <span className="px-3.5 py-1.5 rounded-xl bg-stone-200 text-stone-900">V : Verb</span>
            <span className="text-stone-400">+</span>
            <span className="px-3.5 py-1.5 rounded-xl bg-emerald-100 text-emerald-900">O : Object</span>
          </div>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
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
        </div>

        {/* ส่วนล่างในเซกชันเดียวกัน: ประโยคตัวอย่างขนาดเล็กลง + คำอธิบาย */}
        <div className="border-t border-stone-200 pt-3.5 space-y-3">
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

          <p className="text-base sm:text-lg font-medium text-stone-800 flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => {
                setSelectedId('subj');
                setShowPopup(true);
              }}
              className={`px-2 py-0.5 rounded-md ${CHIP_STYLE.subject}`}
            >
              The developer
            </button>

            <span className="px-1.5 py-0.5 rounded-md bg-stone-100 text-stone-700">deployed</span>

            <span
              role="button"
              tabIndex={0}
              onClick={() => {
                setSelectedId('obj');
                setShowPopup(true);
              }}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  setSelectedId('obj');
                  setShowPopup(true);
                }
              }}
              className="inline-flex items-center gap-1 bg-emerald-50 border border-emerald-200 border-b-2 border-b-emerald-500 px-2 py-0.5 rounded-md cursor-pointer"
            >
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedId('detAdj');
                  setShowPopup(true);
                }}
                className="text-[11px] font-semibold text-purple-700 bg-purple-100 border border-purple-200 px-1.5 py-0.2 rounded hover:bg-purple-200"
              >
                a new
              </button>
              <span className="text-emerald-800">feature</span>
            </span>

            <span>on</span>

            <button
              type="button"
              onClick={() => {
                setSelectedId('prep');
                setShowPopup(true);
              }}
              className={`px-2 py-0.5 rounded-md ${CHIP_STYLE.prep}`}
            >
              the server
            </button>

            <span>.</span>
          </p>
        <p className="text-xs text-stone-500">
          คำแปล: นักพัฒนาได้ปล่อยฟีเจอร์ใหม่บนเซิร์ฟเวอร์
        </p>
          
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
                className="text-stone-400 hover:text-stone-700 text-sm font-bold px-1.5"
                aria-label="Close"
              >
                ✕
              </button>
            </div>
          )}
        </div>
      </section>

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
