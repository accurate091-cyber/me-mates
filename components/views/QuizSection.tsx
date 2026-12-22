import React from 'react';
import { QuizView } from '../QuizView';

export type QuizSectionMode = 'mastered' | 'diagnostic';

export interface DiagnosticScoreSummary {
  grammar: number;
  listening: number;
  total: number;
}

interface QuizSectionProps {
  questions: any[];
  onGoFlashcard: () => void;
  darkMode?: boolean;
  mode?: QuizSectionMode;
  preferHumanAudio?: boolean;
  onCompleteDiagnostic?: (summary: DiagnosticScoreSummary) => void;
}

export function QuizSection({
  questions,
  onGoFlashcard,
  darkMode = false,
  mode = 'mastered',
  preferHumanAudio = true,
  onCompleteDiagnostic,
}: QuizSectionProps) {
  if (questions.length === 0) {
    const isDiagnostic = mode === 'diagnostic';

    return (
      <div className="mx-auto max-w-2xl space-y-3 px-6 py-12 text-center">
        <p
          className={`text-base font-bold ${
            darkMode ? 'text-white' : 'text-[#2D3142]'
          }`}
        >
          {isDiagnostic
            ? 'ยังไม่มีชุดแบบทดสอบ TOEIC เบื้องต้น'
            : 'ยังไม่มีคำศัพท์ที่จำได้แล้ว'}
        </p>
        <p
          className={`text-sm ${
            darkMode ? 'text-slate-300' : 'text-gray-500'
          }`}
        >
          {isDiagnostic
            ? 'ตรวจสอบชุดคำถาม TOEIC (Grammar 10 + Listening 10) หรือกลับไปทวนคำศัพท์ในหน้าแฟลชการ์ดก่อนนะครับ'
            : 'ลองไปฝึกในหน้าแฟลชการ์ดแล้วกด “จำได้แล้ว” ก่อนนะครับ แล้วคำเหล่านั้นจะมาออกในแบบทดสอบนี้'}
        </p>
        <button
          type="button"
          onClick={onGoFlashcard}
          className="cursor-pointer rounded-xl bg-[#2D3142] px-4 py-2 text-sm font-bold text-white hover:opacity-90"
        >
          ไปหน้าแฟลชการ์ด
        </button>
      </div>
    );
  }

  return (
    <QuizView
      questions={questions}
      onGoFlashcard={onGoFlashcard}
      darkMode={darkMode}
      mode={mode}
      preferHumanAudio={preferHumanAudio}
      onCompleteDiagnostic={onCompleteDiagnostic}
    />
  );
}
