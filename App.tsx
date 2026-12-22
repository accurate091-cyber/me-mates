import React, { useEffect, useMemo, useState } from 'react';
import { audioService, type VoiceId } from './services/audioService';
import type {
  DiagnosticScoreSummary,
  QuizSectionMode,
} from './views/QuizSection';

interface VocabQuizItem {
  id?: string;
  word: string;
  meaning: string;
  ipa?: string;
  partOfSpeech?: string;
  example?: string;
}

interface ToeicQuestion {
  id: string;
  section: 'grammar' | 'listening';
  prompt: string;
  audioText?: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanationTh: string;
}

interface QuizViewProps {
  questions: VocabQuizItem[];
  onGoFlashcard: () => void;
  darkMode?: boolean;
  mode?: QuizSectionMode;
  preferHumanAudio?: boolean;
  onCompleteDiagnostic?: (summary: DiagnosticScoreSummary) => void;
}

const TOEIC_DIAGNOSTIC_QUESTIONS: ToeicQuestion[] = [
  // Grammar (10)
  {
    id: 'g-1',
    section: 'grammar',
    prompt: 'The quarterly sales report ____ to the regional director every Friday.',
    options: ['submit', 'is submitted', 'submitting', 'have submitted'],
    correctIndex: 1,
    explanationTh: 'รายงานถูกส่งเป็นประจำทุกวันศุกร์ ใช้ Present Simple Passive: is submitted',
  },
  {
    id: 'g-2',
    section: 'grammar',
    prompt: 'Please send the revised invoice ____ noon so accounting can process it.',
    options: ['until', 'by', 'since', 'during'],
    correctIndex: 1,
    explanationTh: 'by + เวลา ใช้บอกเส้นตาย “ภายใน/ก่อนเวลาที่กำหนด”',
  },
  {
    id: 'g-3',
    section: 'grammar',
    prompt: 'Ms. Lin has worked in quality assurance ____ 2022.',
    options: ['for', 'ago', 'since', 'during'],
    correctIndex: 2,
    explanationTh: 'since ใช้คู่กับจุดเริ่มต้นของเวลา (2022) ใน Present Perfect',
  },
  {
    id: 'g-4',
    section: 'grammar',
    prompt: 'All suppliers must comply ____ the updated safety regulations.',
    options: ['with', 'to', 'at', 'for'],
    correctIndex: 0,
    explanationTh: 'สำนวนธุรกิจใช้ comply with + กฎระเบียบ/มาตรฐาน',
  },
  {
    id: 'g-5',
    section: 'grammar',
    prompt: 'If the shipment ____ delayed, notify the client immediately.',
    options: ['is', 'will be', 'was', 'has'],
    correctIndex: 0,
    explanationTh: 'ในอนุประโยคเงื่อนไข/คำสั่งใช้ Present Simple (is)',
  },
  {
    id: 'g-6',
    section: 'grammar',
    prompt: 'Our ____ priority this quarter is reducing production defects.',
    options: ['primary', 'primarily', 'primacy', 'prioritize'],
    correctIndex: 0,
    explanationTh: 'หน้าคำนาม priority ต้องใช้ adjective: primary (หลัก/สำคัญที่สุด)',
  },
  {
    id: 'g-7',
    section: 'grammar',
    prompt: 'Neither the manager nor the technicians ____ available for the 2 p.m. call.',
    options: ['is', 'are', 'was', 'be'],
    correctIndex: 1,
    explanationTh: 'Neither... nor... ผันกริยาตามประธานที่อยู่ใกล้ที่สุด (technicians พหูพจน์ → are)',
  },
  {
    id: 'g-8',
    section: 'grammar',
    prompt: 'The conference room has been booked ____ 9:00 a.m. to 11:30 a.m.',
    options: ['from', 'between', 'at', 'on'],
    correctIndex: 0,
    explanationTh: 'คู่คำบอกช่วงเวลาคือ from ... to ...',
  },
  {
    id: 'g-9',
    section: 'grammar',
    prompt: 'We appreciate your ____ response to our request for a quotation.',
    options: ['prompt', 'promptly', 'promptness', 'prompting'],
    correctIndex: 0,
    explanationTh: 'หน้าคำนาม response ใช้ adjective: prompt (ฉับไว/ทันท่วงที)',
  },
  {
    id: 'g-10',
    section: 'grammar',
    prompt: 'Before ____ the contract, please review Section 4 carefully.',
    options: ['sign', 'signed', 'signing', 'to sign'],
    correctIndex: 2,
    explanationTh: 'หลังคำบุพบท before ใช้ V.ing (gerund): signing',
  },
  // Listening (10)
  {
    id: 'l-1',
    section: 'listening',
    prompt: 'Where will the department meeting be held this afternoon?',
    audioText: 'Please note that this afternoon’s operations meeting has been moved from Room B to the main training hall.',
    options: ['Room B', 'The main training hall', 'The reception desk', 'The warehouse'],
    correctIndex: 1,
    explanationTh: 'ผู้พูดแจ้งว่าย้ายจาก Room B ไปที่ main training hall',
  },
  {
    id: 'l-2',
    section: 'listening',
    prompt: 'Why is the delivery delayed?',
    audioText: 'The courier called to say the raw materials are delayed due to heavy highway construction.',
    options: ['Out of stock', 'Customs inspection', 'Highway construction', 'Billing error'],
    correctIndex: 2,
    explanationTh: 'สาเหตุคือ due to heavy highway construction',
  },
  {
    id: 'l-3',
    section: 'listening',
    prompt: 'What does the speaker ask Kenji to do?',
    audioText: 'Kenji, could you attach the signed purchase order before I forward this email to finance?',
    options: ['Cancel the order', 'Attach the signed PO', 'Call the vendor', 'Update the price list'],
    correctIndex: 1,
    explanationTh: 'ขอให้แนบใบสั่งซื้อที่เซ็นแล้ว (attach the signed purchase order)',
  },
  {
    id: 'l-4',
    section: 'listening',
    prompt: 'When does the IT maintenance window start?',
    audioText: 'Our email server will undergo scheduled maintenance tonight starting at 11 p.m.',
    options: ['At 9 a.m.', 'At noon', 'At 11 p.m.', 'Tomorrow morning'],
    correctIndex: 2,
    explanationTh: 'เริ่มปรับปรุงระบบเวลา 11 p.m.',
  },
  {
    id: 'l-5',
    section: 'listening',
    prompt: 'What is the main topic of the voicemail?',
    audioText: 'I’m calling to confirm your hotel reservation for next week’s trade expo in Bangkok.',
    options: ['Flight cancellation', 'Hotel confirmation', 'Refund request', 'Booth rental'],
    correctIndex: 1,
    explanationTh: 'โทรมาเพื่อยืนยันการจองโรงแรม',
  },
  {
    id: 'l-6',
    section: 'listening',
    prompt: 'How much is the discount for bulk orders?',
    audioText: 'Orders of fifty units or more qualify for a fifteen percent discount.',
    options: ['5%', '10%', '15%', '25%'],
    correctIndex: 2,
    explanationTh: 'ส่วนลดคือ fifteen percent (15%)',
  },
  {
    id: 'l-7',
    section: 'listening',
    prompt: 'Who should visitors check in with?',
    audioText: 'All guests must register at the front desk and collect a visitor badge.',
    options: ['The security guard', 'The front desk', 'The HR office', 'The lab supervisor'],
    correctIndex: 1,
    explanationTh: 'ลงทะเบียนที่เคาน์เตอร์ด้านหน้า (front desk)',
  },
  {
    id: 'l-8',
    section: 'listening',
    prompt: 'What problem did the customer report?',
    audioText: 'The customer mentioned that two cartons arrived with damaged outer packaging.',
    options: ['Wrong invoice total', 'Damaged outer packaging', 'Missing receipt', 'Late payment'],
    correctIndex: 1,
    explanationTh: 'กล่องด้านนอกเสียหาย (damaged outer packaging)',
  },
  {
    id: 'l-9',
    section: 'listening',
    prompt: 'What will happen next Friday?',
    audioText: 'A complimentary shuttle bus will run to the convention center next Friday.',
    options: ['Office closure', 'Shuttle service to expo', 'Annual audit', 'Software training'],
    correctIndex: 1,
    explanationTh: 'มีรถรับ-ส่งฟรีไปศูนย์ประชุม',
  },
  {
    id: 'l-10',
    section: 'listening',
    prompt: 'Why did the speaker reschedule the webinar?',
    audioText: 'We had to reschedule the webinar because our keynote speaker’s flight was postponed.',
    options: ['Low registration', 'Speaker’s flight postponed', 'Audio equipment failure', 'Holiday conflict'],
    correctIndex: 1,
    explanationTh: 'เที่ยวบินของวิทยากรหลักถูกเลื่อน',
  },
];

function buildMasteredQuestions(words: VocabQuizItem[]): ToeicQuestion[] {
  const pool = words.slice(0, 20);
  return pool.map((item, idx) => {
    const distractors = words
      .filter((w) => w.word !== item.word)
      .slice(0, 3)
      .map((w) => w.meaning);
    while (distractors.length < 3) {
      distractors.push(`ตัวเลือกสำรอง ${distractors.length + 1}`);
    }
    const options: [string, string, string, string] = [
      item.meaning,
      distractors[0],
      distractors[1],
      distractors[2],
    ];
    return {
      id: item.id || `m-${idx}`,
      section: idx % 2 === 0 ? 'grammar' : 'listening',
      prompt: `คำว่า "${item.word}" ${item.ipa ? `(${item.ipa})` : ''} มีความหมายตรงกับข้อใด`,
      audioText: item.example || item.word,
      options,
      correctIndex: 0,
      explanationTh: `${item.word} = ${item.meaning}`,
    };
  });
}

export function QuizView({
  questions,
  onGoFlashcard,
  darkMode = false,
  mode = 'mastered',
  onCompleteDiagnostic,
}: QuizViewProps) {
  const isDiagnostic = mode === 'diagnostic';

  const activeQuestions = useMemo(() => {
    if (isDiagnostic) return TOEIC_DIAGNOSTIC_QUESTIONS;
    return buildMasteredQuestions(questions);
  }, [isDiagnostic, questions]);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [answers, setAnswers] = useState<Record<string, boolean>>({});
  const [completed, setCompleted] = useState(false);

  useEffect(() => {
    setCurrentIndex(0);
    setSelectedIndex(null);
    setAnswers({});
    setCompleted(false);
    audioService.stop();
  }, [mode]);

  useEffect(() => {
    return () => {
      audioService.stop();
    };
  }, []);

  const current = activeQuestions[currentIndex];

  const handlePlayAudio = async (text?: string) => {
    if (!text) return;
    try {
      audioService.stop();
      audioService.unlock();
      await audioService.speakWord(text, {
        lang: 'en-US',
      });
    } catch {
      // ให้ App.tsx แจ้งเตือนผ่าน audioService.setOnError
    }
  };

  const handleSelect = (optionIndex: number) => {
    if (!current || selectedIndex !== null) return;
    setSelectedIndex(optionIndex);
    const isCorrect = optionIndex === current.correctIndex;
    setAnswers((prev) => ({ ...prev, [current.id]: isCorrect }));
  };

  const handleNext = () => {
    audioService.stop();

    if (currentIndex + 1 < activeQuestions.length) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedIndex(null);
      return;
    }

    const grammar = activeQuestions.filter(
      (q) => q.section === 'grammar' && answers[q.id]
    ).length;
    const listening = activeQuestions.filter(
      (q) => q.section === 'listening' && answers[q.id]
    ).length;
    const total = grammar + listening;

    setCompleted(true);
    if (isDiagnostic && onCompleteDiagnostic) {
      onCompleteDiagnostic({ grammar, listening, total });
    }
  };

  const handleRestart = () => {
    audioService.stop();
    setCurrentIndex(0);
    setSelectedIndex(null);
    setAnswers({});
    setCompleted(false);
  };

  if (!current) {
    return null;
  }

  if (completed) {
    const grammarScore = activeQuestions.filter(
      (q) => q.section === 'grammar' && answers[q.id]
    ).length;
    const listeningScore = activeQuestions.filter(
      (q) => q.section === 'listening' && answers[q.id]
    ).length;
    const totalScore = activeQuestions.filter((q) => answers[q.id]).length;

    return (
      <div
        className={`mx-auto max-w-2xl space-y-4 rounded-2xl border p-6 text-center ${
          darkMode
            ? 'border-white/10 bg-white/5 text-white'
            : 'border-black/10 bg-white text-[#2D3142]'
        }`}
      >
        <h2 className="text-xl font-extrabold">สรุปผลแบบทดสอบ</h2>
        {isDiagnostic ? (
          <div className="grid grid-cols-3 gap-3 text-sm">
            <div className="rounded-xl bg-black/5 p-3">
              <div className="text-xs opacity-70">Grammar</div>
              <div className="text-lg font-extrabold">{grammarScore} / 10</div>
            </div>
            <div className="rounded-xl bg-black/5 p-3">
              <div className="text-xs opacity-70">Listening</div>
              <div className="text-lg font-extrabold">{listeningScore} / 10</div>
            </div>
            <div className="rounded-xl bg-black/5 p-3">
              <div className="text-xs opacity-70">รวม</div>
              <div className="text-lg font-extrabold">{totalScore} / 20</div>
            </div>
          </div>
        ) : (
          <p className="text-base font-bold">
            ทำได้ {totalScore} / {activeQuestions.length} ข้อ
          </p>
        )}

        <div className="flex flex-wrap justify-center gap-2 pt-2">
          <button
            type="button"
            onClick={handleRestart}
            className="cursor-pointer rounded-xl bg-[#2D3142] px-4 py-2 text-sm font-bold text-white"
          >
            ทำใหม่อีกครั้ง
          </button>
          <button
            type="button"
            onClick={() => {
              audioService.stop();
              onGoFlashcard();
            }}
            className="cursor-pointer rounded-xl border border-black/15 px-4 py-2 text-sm font-bold"
          >
            กลับไปหน้าแฟลชการ์ด
          </button>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`mx-auto max-w-2xl space-y-4 rounded-2xl border p-5 ${
        darkMode
          ? 'border-white/10 bg-white/5 text-white'
          : 'border-black/10 bg-white text-[#2D3142]'
      }`}
    >
      <div className="flex items-center justify-between text-xs font-semibold opacity-75">
        <span>
          {isDiagnostic
            ? `TOEIC Diagnostic · ${current.section.toUpperCase()}`
            : 'ทบทวนคำศัพท์ที่จำได้แล้ว'}
        </span>
        <span>
          ข้อ {currentIndex + 1} / {activeQuestions.length}
        </span>
      </div>

      {current.section === 'listening' && current.audioText && (
        <div className="flex items-center justify-between rounded-xl bg-black/5 px-4 py-3">
          <span className="text-xs font-semibold">ฟังบทสนทนา / ประกาศ</span>
          <button
            type="button"
            onClick={() => handlePlayAudio(current.audioText)}
            className="cursor-pointer rounded-lg bg-[#2D3142] px-3 py-1.5 text-xs font-bold text-white"
          >
            🔊 ฟังเสียง
          </button>
        </div>
      )}

      <p className="text-base font-bold leading-relaxed">{current.prompt}</p>

      <div className="grid gap-2">
        {current.options.map((opt, idx) => {
          const isPicked = selectedIndex === idx;
          const isRight = idx === current.correctIndex;

          let styleClass = 'border-black/10 hover:bg-black/[0.03]';
          if (selectedIndex !== null) {
            if (isRight) {
              styleClass = 'border-emerald-500 bg-emerald-500/15 font-bold';
            } else if (isPicked) {
              styleClass = 'border-rose-500 bg-rose-500/15';
            }
          }

          return (
            <button
              key={`${current.id}-${idx}`}
              type="button"
              disabled={selectedIndex !== null}
              onClick={() => handleSelect(idx)}
              className={`w-full cursor-pointer rounded-xl border px-4 py-3 text-left text-sm transition-colors ${styleClass}`}
            >
              <span className="mr-2 font-bold">
                {String.fromCharCode(65 + idx)}.
              </span>
              {opt}
            </button>
          );
        })}
      </div>

      {selectedIndex !== null && (
        <div className="space-y-3 rounded-xl bg-black/5 p-3.5 text-sm">
          <p className="font-semibold">{current.explanationTh}</p>
          <button
            type="button"
            onClick={handleNext}
            className="cursor-pointer rounded-xl bg-[#2D3142] px-4 py-2 text-xs font-bold text-white"
          >
            {currentIndex + 1 < activeQuestions.length ? 'ข้อถัดไป →' : 'ดูสรุปคะแนน'}
          </button>
        </div>
      )}
    </div>
  );
}
export default App;
