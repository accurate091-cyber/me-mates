// components/QuizView.tsx
import React, { useState } from 'react';
import { type QuizQuestion } from '../services/vocabService';
import { audioService } from '../services/audioService';

interface QuizViewProps {
  questions: QuizQuestion[];
}

export function QuizView({ questions }: QuizViewProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  if (!questions || questions.length === 0) {
    return (
      <div className="px-6 max-w-2xl mx-auto text-center py-12 text-gray-500">
        ยังไม่มีคำศัพท์สำหรับทำควิซครับ
      </div>
    );
  }

  const handleRestart = () => {
    setCurrentIndex(0);
    setSelectedOption(null);
    setScore(0);
    setIsFinished(false);
  };

  if (isFinished) {
    return (
      <div className="px-6 max-w-2xl mx-auto">
        <div className="bg-white border border-gray-100 rounded-3xl shadow-sm p-8 text-center space-y-4">
          <p className="text-sm font-semibold text-gray-500">สรุปผลคะแนน</p>
          <h2 className="text-4xl font-extrabold text-[#2D3142]">
            {score} / {questions.length}
          </h2>
          <p className="text-sm text-gray-600">
            ตอบถูก {Math.round((score / questions.length) * 100)}%
          </p>
          <button
            onClick={handleRestart}
            className="mt-2 px-6 py-2.5 rounded-2xl bg-[#2D3142] text-white font-bold text-sm hover:opacity-90"
          >
            ทำควิซใหม่อีกครั้ง
          </button>
        </div>
      </div>
    );
  }

  const current = questions[currentIndex];
  const isAnswered = selectedOption !== null;
  const isCorrect = selectedOption === current.correctMeaning;

  const handleSelect = (option: string) => {
    if (isAnswered) return;
    setSelectedOption(option);
    if (option === current.correctMeaning) {
      setScore((prev) => prev + 1);
    }
  };

  const handleNext = () => {
    if (currentIndex + 1 >= questions.length) {
      setIsFinished(true);
    } else {
      setCurrentIndex((prev) => prev + 1);
      setSelectedOption(null);
    }
  };

  return (
    <div className="px-6 max-w-2xl mx-auto space-y-5">
      {/* แถบความคืบหน้า + คะแนน */}
      <div className="flex items-center justify-between text-sm text-gray-500">
        <span>
          ข้อที่ {currentIndex + 1} / {questions.length}
        </span>
        <span className="font-semibold text-[#2D3142]">คะแนน: {score}</span>
      </div>

      {/* การ์ดคำถาม */}
      <div className="bg-white border border-gray-100 rounded-3xl shadow-sm p-6 text-center space-y-3">
        {current.partOfSpeech && (
          <span className="inline-block px-3 py-0.5 rounded-full bg-gray-100 text-xs text-gray-500 font-medium">
            {current.partOfSpeech}
          </span>
        )}
        <h2 className="text-3xl font-extrabold text-[#2D3142]">
          {current.word}
        </h2>
        {current.ipa && (
          <p className="text-xs font-mono text-gray-500">{current.ipa}</p>
        )}

        <div className="flex items-center justify-center gap-2 pt-1">
          <button
            onClick={() => audioService.speakWord(current.word, 1.0)}
            className="px-4 py-1.5 rounded-xl bg-[#E0F2FE] hover:bg-[#BAE6FD] text-[#1D5FA8] text-xs font-semibold transition-colors"
          >
            🔊 ฟังเสียงคำถาม
          </button>
          <button
            onClick={() => audioService.speakWord(current.word, 0.6)}
            className="px-3 py-1.5 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-600 text-xs font-medium transition-colors"
          >
            0.6x
          </button>
        </div>
      </div>

      {/* ตัวเลือกคำตอบ */}
      <div className="space-y-2.5">
        {current.options.map((option, idx) => {
          const isThisCorrect = option === current.correctMeaning;
          const isThisSelected = option === selectedOption;

          let styleClass =
            'bg-white border-gray-200 text-[#2D3142] hover:bg-gray-50';

          if (isAnswered) {
            if (isThisCorrect) {
              styleClass =
                'bg-[#DDFBE8] border-[#86EFAC] text-[#1E7A45] font-bold';
            } else if (isThisSelected && !isThisCorrect) {
              styleClass = 'bg-red-50 border-red-300 text-red-700';
            } else {
              styleClass = 'bg-white/60 border-gray-100 text-gray-400';
            }
          }

          return (
            <button
              key={`${option}-${idx}`}
              onClick={() => handleSelect(option)}
              disabled={isAnswered}
              className={`w-full text-left px-4 py-3.5 rounded-2xl border text-sm transition-all ${styleClass}`}
            >
              {option}
            </button>
          );
        })}
      </div>

      {/* เฉลยและปุ่มข้อถัดไป */}
      {isAnswered && (
        <div className="flex items-center justify-between gap-3 pt-1">
          <p
            className={`text-sm font-bold ${
              isCorrect ? 'text-[#1E7A45]' : 'text-red-600'
            }`}
          >
            {isCorrect
              ? '✅ ตอบถูกต้อง!'
              : `❌ คำตอบที่ถูกคือ: ${current.correctMeaning}`}
          </p>
          <button
            onClick={handleNext}
            className="px-5 py-2.5 rounded-2xl bg-[#2D3142] text-white font-bold text-sm hover:opacity-90 shrink-0"
          >
            {currentIndex + 1 >= questions.length ? 'ดูคะแนน' : 'ข้อถัดไป'}
          </button>
        </div>
      )}
    </div>
  );
}
