import React, { useState } from 'react';
import { NounPositionGuide } from './NounPositionGuide';
import { PronounPositionGuide } from './PronounGuide';

export type PosTopicId =
  | 'noun'
  | 'pronoun'
  | 'verb'
  | 'adjective'
  | 'adverb'
  | 'preposition'
  | 'conjunction'
  | 'interjection'
  | 'article';

interface PosExample {
  phrase: string;
  role: string;
  note: string;
  tone: string;
}

interface PosTopic {
  id: PosTopicId;
  label: string;
  th: string;
  summary: string;
  examples: PosExample[];
}

const POS_TOPICS: PosTopic[] = [
  {
    id: 'noun',
    label: 'Noun',
    th: 'คำนาม',
    summary: 'ใช้เรียกคน สัตว์ สิ่งของ สถานที่ หรือแนวคิด — วางตำแหน่งประธาน กรรม หลังบุพบท และหลังคำนำหน้า/ขยาย',
    examples: [],
  },
  {
    id: 'pronoun',
    label: 'Pronoun',
    th: 'สรรพนาม',
    summary: 'ใช้แทนคำนาม แยกตามตำแหน่งประธาน (Subject), กรรม (Object), แสดงความเป็นเจ้าของ และคำสะท้อน',
    examples: [],
  },
  {
    id: 'verb',
    label: 'Verb',
    th: 'คำกริยา',
    summary: 'บอกการกระทำหรือสภาวะ แบ่งเป็นกริยาแท้ (ผันตามประธาน/Tense) และกริยาช่วย',
    examples: [
      { phrase: 'submits', role: 'Main Verb (Action)', note: 'ผันเติม -s ตามประธานเอกพจน์ใน Present Simple', tone: 'bg-blue-50 border-blue-200 text-blue-800' },
      { phrase: 'is / seem / become', role: 'Linking Verb', note: 'เชื่อมประธานกับคำคุณศัพท์ (Adjective) หรือคำนามที่อธิบายประธาน', tone: 'bg-emerald-50 border-emerald-200 text-emerald-800' },
      { phrase: 'will / can / should', role: 'Modal Verb', note: 'กริยาช่วยที่ตามด้วยกริยารูปตั้งต้น (V.0 / Infinitive) เสมอ', tone: 'bg-purple-50 border-purple-200 text-purple-800' },
    ],
  },
  {
    id: 'adjective',
    label: 'Adjective',
    th: 'คำคุณศัพท์',
    summary: 'ขยายคำนาม มักวางหน้าคำนามหรือหลัง Linking Verb (เช่น be, seem, look, feel)',
    examples: [
      { phrase: 'accurate data', role: 'Before Noun', note: 'วางหน้าคำนามเพื่อบอกลักษณะของคำนามโดยตรง', tone: 'bg-purple-50 border-purple-200 text-purple-800' },
      { phrase: 'looks ready', role: 'After Linking Verb', note: 'วางหลังกริยาเชื่อมเพื่อขยายประธาน', tone: 'bg-emerald-50 border-emerald-200 text-emerald-800' },
      { phrase: 'faster / the best', role: 'Comparative / Superlative', note: 'ใช้เปรียบเทียบขั้นกว่า (-er / more) และขั้นสุด (-est / most)', tone: 'bg-amber-50 border-amber-200 text-amber-800' },
    ],
  },
  {
    id: 'adverb',
    label: 'Adverb',
    th: 'คำกริยาวิเศษณ์',
    summary: 'ขยายกริยา, คุณศัพท์, กริยาวิเศษณ์อื่น หรือทั้งประโยค (มักลงท้ายด้วย -ly)',
    examples: [
      { phrase: 'worked quickly', role: 'Modify Verb', note: 'บอกลักษณะอาการของการกระทำ', tone: 'bg-emerald-50 border-emerald-200 text-emerald-800' },
      { phrase: 'extremely clear', role: 'Modify Adjective', note: 'วางหน้า Adjective เพื่อบอกระดับความเข้มข้น', tone: 'bg-purple-50 border-purple-200 text-purple-800' },
      { phrase: 'always / usually', role: 'Adverb of Frequency', note: 'บอกความถี่ วางหน้ากริยาแท้หรือหลัง V. to be', tone: 'bg-blue-50 border-blue-200 text-blue-800' },
    ],
  },
  {
    id: 'preposition',
    label: 'Preposition',
    th: 'คำบุพบท',
    summary: 'บอกเวลา สถานที่ ทิศทาง หรือความสัมพันธ์ — ต้องตามด้วย Noun / Pronoun / V-ing เสมอ',
    examples: [
      { phrase: 'at 9:00 / on Monday / in June', role: 'Time', note: 'at = เวลาเฉพาะ, on = วัน/วันที่, in = เดือน/ปี/ช่วงเวลา', tone: 'bg-amber-50 border-amber-200 text-amber-800' },
      { phrase: 'in / on / at (Place)', role: 'Place', note: 'in = พื้นที่ปิด/เมือง/ประเทศ, on = พื้นผิว, at = จุดเฉพาะ', tone: 'bg-blue-50 border-blue-200 text-blue-800' },
      { phrase: 'despite + Noun / V-ing', role: 'Preposition of Contrast', note: 'ใช้ตามด้วยคำนามหรือวลี ต่างจาก although ที่ตามด้วยประโยค', tone: 'bg-emerald-50 border-emerald-200 text-emerald-800' },
    ],
  },
  {
    id: 'conjunction',
    label: 'Conjunction',
    th: 'คำสันธาน',
    summary: 'ใช้เชื่อมคำ วลี หรือประโยคเข้าด้วยกัน แบ่งเป็นคำเชื่อมเท่ากันและคำเชื่อมประโยคหลัก-รอง',
    examples: [
      { phrase: 'and / but / or / so', role: 'Coordinating (FANBOYS)', note: 'เชื่อมคำหรือประโยคที่มีระดับเท่ากัน', tone: 'bg-blue-50 border-blue-200 text-blue-800' },
      { phrase: 'because / although / if', role: 'Subordinating', note: 'ตามด้วยอนุประโยค (S + V) เพื่อบอกเหตุผล เงื่อนไข หรือความขัดแย้ง', tone: 'bg-purple-50 border-purple-200 text-purple-800' },
      { phrase: 'both...and / either...or', role: 'Correlative', note: 'ใช้เป็นคู่เสมอ และโครงสร้างหน้า-หลังต้องขนานกัน', tone: 'bg-amber-50 border-amber-200 text-amber-800' },
    ],
  },
  {
    id: 'interjection',
    label: 'Interjection',
    th: 'คำอุทาน',
    summary: 'คำแสดงอารมณ์ ความรู้สึก หรือการตอบรับสั้น ๆ มักแยกออกจากประโยคด้วยเครื่องหมาย ! หรือ ,',
    examples: [
      { phrase: 'Wow! / Oh!', role: 'Surprise', note: 'แสดงความประหลาดใจหรือตื่นเต้น', tone: 'bg-amber-50 border-amber-200 text-amber-800' },
      { phrase: 'Oops! / Ouch!', role: 'Mistake / Pain', note: 'แสดงความตกใจเมื่อทำพลาดหรือรู้สึกเจ็บ', tone: 'bg-rose-50 border-rose-200 text-rose-800' },
      { phrase: 'Well, / Actually,', role: 'Conversational', note: 'ใช้เกริ่นหรือเชื่อมจังหวะในบทสนทนา', tone: 'bg-emerald-50 border-emerald-200 text-emerald-800' },
    ],
  },
  {
    id: 'article',
    label: 'Article / Det.',
    th: 'คำนำหน้านาม',
    summary: 'วางหน้าคำนามเพื่อระบุจำนวนหรือชี้เฉพาะ: a / an, the, zero article รวมถึง this/that/some/many',
    examples: [
      { phrase: 'a report / an hour', role: 'Indefinite (a / an)', note: 'ใช้นำหน้านามนับได้เอกพจน์ที่พูดถึงครั้งแรก เลือกตามเสียงขึ้นต้น', tone: 'bg-amber-50 border-amber-200 text-amber-800' },
      { phrase: 'the contract', role: 'Definite (the)', note: 'ชี้เฉพาะสิ่งที่ทั้งผู้พูดและผู้ฟังรู้ตรงกัน หรือมีสิ่งเดียว', tone: 'bg-blue-50 border-blue-200 text-blue-800' },
      { phrase: 'go to work / school', role: 'Zero Article', note: 'ไม่ใส่ article ในสำนวนสถานที่/กิจวัตรเฉพาะ เช่น work, home, bed', tone: 'bg-emerald-50 border-emerald-200 text-emerald-800' },
    ],
  },
];

interface PartOfSpeechGuideProps {
  onNextSection?: () => void;
  cardBorder?: string;
  accentBg?: string;
  accentText?: string;
  buttonBg?: string;
}

export function PartOfSpeechGuide({
  onNextSection,
  cardBorder = 'border-stone-200',
  accentBg = 'bg-amber-100',
  accentText = 'text-amber-900',
  buttonBg = 'bg-stone-100',
}: PartOfSpeechGuideProps) {
  const [selectedTopic, setSelectedTopic] = useState<PosTopicId>('noun');
  const [activeExampleIdx, setActiveExampleIdx] = useState<number>(0);

  const currentTopic =
    POS_TOPICS.find((t) => t.id === selectedTopic) ?? POS_TOPICS[0];

  const handleSelectTopic = (id: PosTopicId) => {
    setSelectedTopic(id);
    setActiveExampleIdx(0);
  };

  const currentIndex = POS_TOPICS.findIndex((t) => t.id === selectedTopic);
  const prevTopic = POS_TOPICS[currentIndex - 1];
  const nextTopic = POS_TOPICS[currentIndex + 1];

  return (
    <div className="w-full max-w-2xl mx-auto space-y-4 overflow-x-hidden">
      {/* แถบเลือกหมวดย่อยครบทุกชนิดของคำ */}
      <div
        className={`rounded-2xl border p-3 bg-[#FBF7EE]/95 shadow-sm space-y-2.5 ${cardBorder}`}
      >
        <div className="flex items-center justify-between gap-2">
          <div>
            <p className="text-xs font-bold text-stone-800">
              เลือกหมวด Part of Speech ({currentIndex + 1} / {POS_TOPICS.length})
            </p>
            <p className="text-[11px] text-stone-500">{currentTopic.summary}</p>
          </div>
          <span
            className={`text-[11px] px-2.5 py-1 rounded-full font-semibold shrink-0 ${accentBg} ${accentText}`}
          >
            {currentTopic.label}
          </span>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {POS_TOPICS.map((topic) => {
            const active = topic.id === selectedTopic;
            return (
              <button
                key={topic.id}
                type="button"
                onClick={() => handleSelectTopic(topic.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition shrink-0 border ${
                  active
                    ? 'bg-[#2D3142] text-white border-[#2D3142]'
                    : `${buttonBg} text-stone-700 border-stone-200 hover:bg-stone-200/70`
                }`}
              >
                {topic.label} · {topic.th}
              </button>
            );
          })}
        </div>
      </div>

      {/* บล็อกเนื้อหาของหมวดที่เลือก */}
      {selectedTopic === 'noun' ? (
       <div className="space-y-4">
          <NounPositionGuide onNext={() => handleSelectTopic('pronoun')} />
          <div className="flex items-center justify-between pt-2 border-t border-stone-200">
            <button
              type="button"
              onClick={() => handleSelectTopic('article')}
              className="px-4 py-2 rounded-xl bg-stone-100 text-stone-700 text-xs font-bold"
            >
              ← Article / Det.
            </button>
            <button
              type="button"
              onClick={() => handleSelectTopic('pronoun')}
              className="px-5 py-2 rounded-xl bg-[#2D3142] text-white text-xs font-bold"
            >
              ถัดไป: Pronoun →
            </button>
          </div>
        </div>
      ) : selectedTopic === 'pronoun' ? (
        <div className="space-y-4">
          <PronounPositionGuide />
          <div className="flex items-center justify-between pt-2 border-t border-stone-200">
            <button
              type="button"
              onClick={() => handleSelectTopic('noun')}
              className="px-4 py-2 rounded-xl bg-stone-100 text-stone-700 text-xs font-bold"
            >
              ← Noun
            </button>
            <button
              type="button"
              onClick={() => handleSelectTopic('verb')}
              className="px-5 py-2 rounded-xl bg-[#2D3142] text-white text-xs font-bold"
            >
              ถัดไป: Verb →
            </button>
          </div>
        </div>
      ) : (
        <div
          className={`rounded-2xl border bg-[#FBF7EE]/95 p-5 space-y-4 shadow-sm ${cardBorder}`}
        >
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-lg font-extrabold text-stone-900">
              {currentTopic.label} ({currentTopic.th})
            </h3>
            <span className="text-xs text-stone-500">กดการ์ดเพื่อดูจุดสังเกต</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {currentTopic.examples.map((ex, idx) => {
              const isSelected = idx === activeExampleIdx;
              return (
                <button
                  key={ex.phrase}
                  type="button"
                  onClick={() => setActiveExampleIdx(idx)}
                  className={`text-left rounded-xl border p-3 transition ${ex.tone} ${
                    isSelected ? 'ring-2 ring-[#2D3142]/40' : 'opacity-85 hover:opacity-100'
                  }`}
                >
                  <p className="text-sm font-extrabold">{ex.phrase}</p>
                  <p className="text-[11px] font-semibold mt-0.5">{ex.role}</p>
                </button>
              );
            })}
          </div>

          {currentTopic.examples[activeExampleIdx] && (
            <div className="rounded-xl border border-stone-200 bg-white p-4 space-y-1">
              <p className="text-xs font-bold text-stone-500">
                {currentTopic.examples[activeExampleIdx].role}
              </p>
              <p className="text-sm text-stone-800">
                {currentTopic.examples[activeExampleIdx].note}
              </p>
            </div>
          )}

          <div className="flex items-center justify-between pt-2 border-t border-stone-200">
            <button
              type="button"
              onClick={() => {
                if (prevTopic) handleSelectTopic(prevTopic.id);
              }}
              className="px-4 py-2 rounded-xl bg-stone-100 text-stone-700 text-xs font-bold"
            >
              ← {prevTopic ? prevTopic.label : 'Noun'}
            </button>

            <button
              type="button"
              onClick={() => {
                if (nextTopic) {
                  handleSelectTopic(nextTopic.id);
                } else if (onNextSection) {
                  onNextSection();
                }
              }}
              className="px-5 py-2 rounded-xl bg-[#2D3142] text-white text-xs font-bold"
            >
              {nextTopic ? `ถัดไป: ${nextTopic.label} →` : 'ไปหน้า Tense →'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
