import React, { useState } from 'react';

type RoleKey = 'subject' | 'verb' | 'object' | 'prep' | 'det' | 'adj';

interface NounItem {
  id: string;
  label: string;
  role: string;
  roleTh: string;
  rule: string;
  color: RoleKey;
}

interface ExampleLevel {
  level: number;
  title: string;
  spoken: string;
  translation: string;
  subject: { det?: string; adj?: string; head: string };
  verb: string;
  object: { det?: string; adj?: string; head: string };
  prep?: { word: string; det?: string; head: string };
  items: NounItem[];
}

const ROLES: { key: RoleKey; en: string; th: string; badge: string; dot: string }[] = [
  { key: 'subject', en: 'Subject', th: 'ประธาน', badge: 'bg-blue-50 border-blue-200 text-blue-800', dot: 'bg-blue-500' },
  { key: 'object', en: 'Object', th: 'กรรม', badge: 'bg-emerald-50 border-emerald-200 text-emerald-800', dot: 'bg-emerald-500' },
  { key: 'prep', en: 'Preposition', th: 'หลังบุพบท', badge: 'bg-amber-50 border-amber-200 text-amber-800', dot: 'bg-amber-500' },
  { key: 'det', en: 'Det', th: 'คำนำหน้า', badge: 'bg-indigo-50 border-indigo-200 text-indigo-800', dot: 'bg-indigo-500' },
  { key: 'adj', en: 'Adj', th: 'คำขยาย', badge: 'bg-fuchsia-50 border-fuchsia-200 text-fuchsia-800', dot: 'bg-fuchsia-500' },
];

const POPUP_BADGE: Record<RoleKey, string> = {
  subject: 'bg-blue-100 text-blue-800',
  verb: 'bg-stone-200 text-stone-800',
  object: 'bg-emerald-100 text-emerald-800',
  prep: 'bg-amber-100 text-amber-800',
  det: 'bg-indigo-100 text-indigo-800',
  adj: 'bg-fuchsia-100 text-fuchsia-800',
};

const EXAMPLES: ExampleLevel[] = [
  {
    level: 1,
    title: 'พื้นฐาน S + V + O',
    spoken: 'Cats drink milk.',
    translation: 'แมวดื่มนม',
    subject: { head: 'Cats' },
    verb: 'drink',
    object: { head: 'milk' },
    items: [
      { id: 'subj', label: 'Cats', role: 'Subject (S)', roleTh: 'ประธาน', rule: "อยู่หน้ากริยา 'drink' ทำหน้าที่เป็นผู้กระทำในประโยค S + V + O", color: 'subject' },
      { id: 'verb', label: 'drink', role: 'Verb (V)', roleTh: 'คำกริยา', rule: 'บอกการกระทำหลักของประโยค เชื่อมประธานกับกรรม', color: 'verb' },
      { id: 'obj', label: 'milk', role: 'Object (O)', roleTh: 'กรรมตรง', rule: "อยู่หลังกริยา 'drink' เป็นสิ่งที่ถูกกระทำโดยตรง (ไม่มีคำขยาย)", color: 'object' },
    ],
  },
  {
    level: 2,
    title: 'เติมคำนำหน้า (Det)',
    spoken: 'The chef cooked a meal.',
    translation: 'เชฟทำอาหารหนึ่งมื้อ',
    subject: { det: 'The', head: 'chef' },
    verb: 'cooked',
    object: { det: 'a', head: 'meal' },
    items: [
      { id: 'subj', label: 'The chef', role: 'Subject (S)', roleTh: 'ประธานทั้งก้อน', rule: "ทั้งก้อน 'The chef' เป็นประธาน โดยมี 'chef' เป็นคำนามหลัก", color: 'subject' },
      { id: 'subjDet', label: 'The', role: 'Determiner (Det)', roleTh: 'คำนำหน้านาม', rule: "วางหน้า 'chef' เพื่อชี้เฉพาะว่าเป็นเชฟคนนั้น", color: 'det' },
      { id: 'verb', label: 'cooked', role: 'Verb (V)', roleTh: 'คำกริยา', rule: 'กริยาช่อง 2 บอกการกระทำที่เกิดขึ้นแล้ว', color: 'verb' },
      { id: 'obj', label: 'a meal', role: 'Object (O)', roleTh: 'กรรมตรงทั้งก้อน', rule: "ทั้งก้อน 'a meal' ทำหน้าที่เป็นกรรมตรงของ 'cooked'", color: 'object' },
      { id: 'objDet', label: 'a', role: 'Determiner (Det)', roleTh: 'คำนำหน้านาม', rule: "บอกจำนวนหนึ่งหน่วย (ไม่ชี้เฉพาะ) วางอยู่หน้า 'meal'", color: 'det' },
    ],
  },
  {
    level: 3,
    title: 'เติมคำขยาย (Det + Adj)',
    spoken: 'The manager approved the final budget.',
    translation: 'ผู้จัดการอนุมัติงบประมาณขั้นสุดท้ายแล้ว',
    subject: { det: 'The', head: 'manager' },
    verb: 'approved',
    object: { det: 'the', adj: 'final', head: 'budget' },
    items: [
      { id: 'subj', label: 'The manager', role: 'Subject (S)', roleTh: 'ประธานทั้งก้อน', rule: "อยู่หน้ากริยา 'approved' ทำหน้าที่เป็นผู้ตัดสินใจ", color: 'subject' },
      { id: 'subjDet', label: 'The', role: 'Determiner (Det)', roleTh: 'คำนำหน้านาม', rule: "ชี้เฉพาะหน้าคำนาม 'manager'", color: 'det' },
      { id: 'verb', label: 'approved', role: 'Verb (V)', roleTh: 'คำกริยา', rule: "กริยาหลักที่รับกรรมตรง 'the final budget'", color: 'verb' },
      { id: 'obj', label: 'the final budget', role: 'Object (O)', roleTh: 'กรรมตรงทั้งก้อน', rule: "ทั้งก้อน 'the final budget' เป็นกรรมตรงของ 'approved' โดยมี 'budget' เป็นคำนามหลัก", color: 'object' },
      { id: 'objDet', label: 'the', role: 'Determiner (Det)', roleTh: 'คำนำหน้านาม', rule: "นำหน้านามวลี 'final budget' เพื่อชี้เฉพาะ", color: 'det' },
      { id: 'objAdj', label: 'final', role: 'Adjective (Adj)', roleTh: 'คำคุณศัพท์ขยายนาม', rule: "แทรกอยู่ระหว่าง 'the' กับ 'budget' เพื่อขยายว่าเป็นงบขั้นสุดท้าย", color: 'adj' },
    ],
  },
  {
    level: 4,
    title: 'ครบทุกตำแหน่ง (+ Prep)',
    spoken: 'The developer deployed a new feature on the server.',
    translation: 'นักพัฒนาได้ปล่อยฟีเจอร์ใหม่บนเซิร์ฟเวอร์',
    subject: { det: 'The', head: 'developer' },
    verb: 'deployed',
    object: { det: 'a', adj: 'new', head: 'feature' },
    prep: { word: 'on', det: 'the', head: 'server' },
    items: [
      { id: 'subj', label: 'The developer', role: 'Subject (S)', roleTh: 'ประธานทั้งก้อน', rule: "อยู่หน้ากริยา 'deployed' ทำหน้าที่เป็นผู้กระทำในโครง S + V + O", color: 'subject' },
      { id: 'subjDet', label: 'The', role: 'Determiner (Det)', roleTh: 'คำนำหน้านาม', rule: "ชี้เฉพาะหน้าคำนาม 'developer'", color: 'det' },
      { id: 'verb', label: 'deployed', role: 'Verb (V)', roleTh: 'คำกริยา', rule: 'กริยาหลักของประโยค แปลว่าปล่อย/ติดตั้งระบบ', color: 'verb' },
      { id: 'obj', label: 'a new feature', role: 'Object (O)', roleTh: 'กรรมตรงทั้งก้อน', rule: "ทั้งก้อน 'a new feature' ทำหน้าที่เป็นกรรมตรงของ 'deployed' โดยมี 'feature' เป็นคำนามหลัก", color: 'object' },
      { id: 'objDet', label: 'a', role: 'Determiner (Det)', roleTh: 'คำนำหน้านาม', rule: "วางหน้าสุดของก้อนกรรม เพื่อบอกจำนวน 1 ฟีเจอร์", color: 'det' },
      { id: 'objAdj', label: 'new', role: 'Adjective (Adj)', roleTh: 'คำคุณศัพท์ขยายนาม', rule: "ขยาย 'feature' ภายในก้อนกรรมเดียวกัน", color: 'adj' },
      { id: 'prep', label: 'the server', role: 'Object of Preposition', roleTh: 'กรรมของบุพบท', rule: "ตามหลังคำบุพบท 'on' เพื่อต่อส่วนขยายสถานที่ให้ประโยคสมบูรณ์", color: 'prep' },
    ],
  },
  {
    level: 5,
    title: 'แนว TOEIC ขยายครบคู่',
    spoken: 'The new engineer submitted an important report before the deadline.',
    translation: 'วิศวกรคนใหม่ส่งรายงานสำคัญก่อนกำหนดส่ง',
    subject: { det: 'The', adj: 'new', head: 'engineer' },
    verb: 'submitted',
    object: { det: 'an', adj: 'important', head: 'report' },
    prep: { word: 'before', det: 'the', head: 'deadline' },
    items: [
      { id: 'subj', label: 'The new engineer', role: 'Subject (S)', roleTh: 'ประธานทั้งก้อน', rule: "ทั้งก้อนทำหน้าที่เป็นประธาน โดยมี 'engineer' เป็นคำนามหลัก", color: 'subject' },
      { id: 'subjDet', label: 'The', role: 'Determiner (Det)', roleTh: 'คำนำหน้านาม', rule: "ชี้เฉพาะหน้าก้อนประธาน 'new engineer'", color: 'det' },
      { id: 'subjAdj', label: 'new', role: 'Adjective (Adj)', roleTh: 'คำคุณศัพท์ขยายนาม', rule: "ขยาย 'engineer' ภายในก้อนประธาน", color: 'adj' },
      { id: 'verb', label: 'submitted', role: 'Verb (V)', roleTh: 'คำกริยา', rule: 'กริยาหลักที่เจอบ่อยใน TOEIC แปลว่าส่ง/ยื่นเอกสาร', color: 'verb' },
      { id: 'obj', label: 'an important report', role: 'Object (O)', roleTh: 'กรรมตรงทั้งก้อน', rule: "ทั้งก้อนเป็นกรรมตรงของ 'submitted' โดยมี 'report' เป็นคำนามหลัก", color: 'object' },
      { id: 'objDet', label: 'an', role: 'Determiner (Det)', roleTh: 'คำนำหน้านาม', rule: "ใช้ 'an' แทน 'a' เพราะคำถัดไป ('important') ขึ้นต้นด้วยเสียงสระ", color: 'det' },
      { id: 'objAdj', label: 'important', role: 'Adjective (Adj)', roleTh: 'คำคุณศัพท์ขยายนาม', rule: "ขยาย 'report' ภายในก้อนกรรมเดียวกัน", color: 'adj' },
      { id: 'prep', label: 'the deadline', role: 'Object of Preposition', roleTh: 'กรรมของบุพบท', rule: "ตามหลังคำบุพบท 'before' เพื่อบอกเวลาที่ต้องส่งให้เสร็จ", color: 'prep' },
    ],
  },
];

export function NounPositionGuide({ onNext }: { onNext?: () => void }) {
  const [levelIndex, setLevelIndex] = useState<number>(0);
  const [selectedId, setSelectedId] = useState<string>('subj');
  const [showPopup, setShowPopup] = useState<boolean>(true);
  const [playing, setPlaying] = useState<boolean>(false);

  const current = EXAMPLES[levelIndex];
  const active = current.items.find((item) => item.id === selectedId) ?? current.items[0];

  const selectLevel = (idx: number) => {
    setLevelIndex(idx);
    setSelectedId('subj');
    setShowPopup(true);
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      setPlaying(false);
    }
  };

  const openInfo = (id: string) => {
    setSelectedId(id);
    setShowPopup(true);
  };

  const handlePlay = () => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(current.spoken);
    utter.lang = 'en-US';
    setPlaying(true);
    utter.onend = () => setPlaying(false);
    utter.onerror = () => setPlaying(false);
    window.speechSynthesis.speak(utter);
  };

  const handleNext = () => {
    if (levelIndex < EXAMPLES.length - 1) {
      selectLevel(levelIndex + 1);
      return;
    }
    onNext?.();
  };

  return (
    <div className="w-full max-w-2xl mx-auto space-y-4 pb-24">
      <section className="bg-white rounded-2xl border border-stone-200 p-4 sm:p-5 space-y-4 shadow-sm">
        {/* ส่วนบน: โครงสร้าง S+V+O เด่น ๆ + 5 ชิปสี (แยก Det กับ Adj) */}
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

        {/* ส่วนล่างในเซกชันเดียวกัน: ปุ่มเลือก Level 1-5 + ประโยคตัวอย่าง + คำแปล + คำอธิบาย */}
        <div className="border-t border-stone-200 pt-3.5 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-stone-500">
            <div className="flex flex-wrap items-center gap-1.5">
              {EXAMPLES.map((ex, idx) => (
                <button
                  key={ex.level}
                  type="button"
                  onClick={() => selectLevel(idx)}
                  className={`px-2 py-0.5 rounded-lg font-semibold border transition ${
                    idx === levelIndex
                      ? 'bg-stone-900 text-white border-stone-900'
                      : 'bg-stone-50 text-stone-600 border-stone-200 hover:bg-stone-100'
                  }`}
                >
                  Lv.{ex.level}
                </button>
              ))}
              <span className="text-[11px] text-stone-400 ml-1">{current.title}</span>
            </div>

            <button
              type="button"
              onClick={() => setShowPopup((prev) => !prev)}
              className="font-semibold text-amber-800 underline"
            >
              {showPopup ? 'ซ่อนคำอธิบาย' : 'แสดงคำอธิบาย'}
            </button>
          </div>

          <p className="text-base sm:text-lg font-medium text-stone-800 flex flex-wrap items-center gap-1.5">
            {/* Subject ก้อนประธาน */}
            <span
              role="button"
              tabIndex={0}
              onClick={() => openInfo('subj')}
              onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && openInfo('subj')}
              className="inline-flex items-center gap-1 bg-blue-50 border border-blue-200 border-b-2 border-b-blue-500 px-2 py-0.5 rounded-md cursor-pointer"
            >
              {current.subject.det && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    openInfo('subjDet');
                  }}
                  className="text-[11px] font-semibold text-indigo-700 bg-indigo-100 border border-indigo-200 px-1.5 rounded hover:bg-indigo-200"
                >
                  {current.subject.det}
                </button>
              )}
              {current.subject.adj && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    openInfo('subjAdj');
                  }}
                  className="text-[11px] font-semibold text-fuchsia-700 bg-fuchsia-100 border border-fuchsia-200 px-1.5 rounded hover:bg-fuchsia-200"
                >
                  {current.subject.adj}
                </button>
              )}
              <span className="text-blue-800">{current.subject.head}</span>
            </span>

            {/* Verb กริยา */}
            <button
              type="button"
              onClick={() => openInfo('verb')}
              className="px-2 py-0.5 rounded-md bg-stone-100 border-b-2 border-stone-400 text-stone-700 hover:bg-stone-200"
            >
              {current.verb}
            </button>

            {/* Object ก้อนกรรม */}
            <span
              role="button"
              tabIndex={0}
              onClick={() => openInfo('obj')}
              onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && openInfo('obj')}
              className="inline-flex items-center gap-1 bg-emerald-50 border border-emerald-200 border-b-2 border-b-emerald-500 px-2 py-0.5 rounded-md cursor-pointer"
            >
              {current.object.det && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    openInfo('objDet');
                  }}
                  className="text-[11px] font-semibold text-indigo-700 bg-indigo-100 border border-indigo-200 px-1.5 rounded hover:bg-indigo-200"
                >
                  {current.object.det}
                </button>
              )}
              {current.object.adj && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    openInfo('objAdj');
                  }}
                  className="text-[11px] font-semibold text-fuchsia-700 bg-fuchsia-100 border border-fuchsia-200 px-1.5 rounded hover:bg-fuchsia-200"
                >
                  {current.object.adj}
                </button>
              )}
              <span className="text-emerald-800">{current.object.head}</span>
            </span>

            {/* Preposition (ถ้ามี) */}
            {current.prep && (
              <>
                <span className="text-stone-600">{current.prep.word}</span>
                <button
                  type="button"
                  onClick={() => openInfo('prep')}
                  className="px-2 py-0.5 rounded-md bg-amber-50 border-b-2 border-amber-500 text-amber-800 hover:bg-amber-100"
                >
                  {current.prep.det ? `${current.prep.det} ${current.prep.head}` : current.prep.head}
                </button>
              </>
            )}

            <span>.</span>
          </p>

          <p className="text-xs text-stone-500">คำแปล: {current.translation}</p>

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
            onClick={handleNext}
            className="px-6 py-2.5 rounded-xl bg-amber-800 hover:bg-amber-900 text-white text-sm font-semibold"
          >
            {levelIndex < EXAMPLES.length - 1 ? `Next Level (${levelIndex + 2}/5) →` : 'Next →'}
          </button>
        </div>
      </div>
    </div>
  );
}
