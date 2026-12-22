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
      <div className="px-6 max-w-2xl mx-auto py-12 text-center space-y-3">
        <p className={`text-base font-bold ${darkMode ? 'text-white' : 'text-[#2D3142]'}`}>
          {isDiagnostic
            ? 'ยังไม่มีชุดคำถามทดสอบเบื้องต้น'
            : 'ยังไม่มีคำศัพท์ที่จำได้แล้ว'}
        </p>
        <p className={`text-sm ${darkMode ? 'text-slate-300' : 'text-gray-500'}`}>
          {isDiagnostic
            ? 'ตรวจสอบชุดคำถาม Grammar 10 + Listening 10 หรือกลับไปทวนคำศัพท์ในหน้าแฟลชการ์ดก่อนนะครับ'
            : 'ลองไปฝึกในหน้าแฟลชการ์ดแล้วกด “จำได้แล้ว” ก่อนนะครับ แล้วคำเหล่านั้นจะมาออกในเกมนี้'}
        </p>
        <button
          type="button"
          onClick={onGoFlashcard}
          className="px-4 py-2 rounded-xl bg-[#2D3142] text-white text-sm font-bold hover:opacity-90 cursor-pointer"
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
