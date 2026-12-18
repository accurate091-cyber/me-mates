// components/FlashcardView.tsx
import React, { useState } from 'react';
import { audioService } from '../services/audioService';
import type { Word } from '../services/vocabService';

interface Props {
  words: Word[];
  onMarkMastered: (id: string) => void;
  onMarkLearning: (id: string) => void;
}

export const FlashcardView: React.FC<Props> = ({
  words,
  onMarkMastered,
  onMarkLearning,
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [showFamily, setShowFamily] = useState(false);

  const currentWord = words[currentIndex];

  if (!currentWord) {
    return (
      <div className="p-8 text-center text-[#2D3142]">
        ยังไม่มีคำศัพท์ในคลังครับ
      </div>
    );
  }

  const goNext = () => {
    setIsFlipped(false);
    setShowFamily(false);
    setCurrentIndex((prev) => (prev + 1 < words.length ? prev + 1 : 0));
  };

  const handleMastered = () => {
    onMarkMastered(currentWord.id);
    goNext();
  };

  const handleNext = () => {
    onMarkLearning(currentWord.id);
    goNext();
  };

  return (
    <div className="p-6 max-w-xl mx-auto space-y-5 text-[#2D3142]">
      <div className="flex justify-between text-sm text-gray-500">
        <span>
          คำที่ {currentIndex + 1} / {words.length}
        </span>
        <span className="capitalize">{currentWord.status ?? 'new'}</span>
      </div>

      {/* ตัวการ์ด (แตะเพื่อพลิก) */}
      <div
        onClick={() => setIsFlipped((prev) => !prev)}
        className="min-h-[260px] bg-white border border-gray-200 rounded-2xl shadow-sm p-8 flex flex-col items-center justify-center text-center cursor-pointer select-none transition-all hover:shadow-md"
      >
        {!isFlipped ? (
          <div className="space-y-3">
            <span className="inline-block px-3 py-1 text-xs rounded-full bg-[#FAF8F5] text-gray-600 border border-gray-200">
              {currentWord.partOfSpeech}
            </span>
            <h2 className="text-4xl font-bold tracking-tight">
              {currentWord.word}
            </h2>
            <p className="text-gray-500 font-mono text-sm">{currentWord.ipa}</p>
            <p className="text-xs text-gray-400 pt-4">แตะการ์ดเพื่อดูความหมาย</p>
          </div>
        ) : (
          <div className="space-y-3">
            <p className="text-2xl font-semibold">{currentWord.meaning}</p>
            {currentWord.example && (
              <p className="text-sm text-gray-600 italic pt-2">
                "{currentWord.example}"
              </p>
            )}
            <p className="text-xs text-gray-400 pt-4">แตะอีกครั้งเพื่อกลับด้านหน้า</p>
          </div>
        )}
      </div>

      {/* ปุ่มฟังเสียง */}
      <div className="flex justify-center gap-3">
        <button
          onClick={() => audioService.speakWord(currentWord.word, 1.0)}
          className="px-4 py-2 rounded-xl bg-white border border-gray-200 text-sm font-medium hover:bg-gray-50"
        >
          🔊 ฟังเสียงปกติ
        </button>
        <button
          onClick={() => audioService.speakWord(currentWord.word, 0.6)}
          className="px-4 py-2 rounded-xl bg-white border border-gray-200 text-sm font-medium hover:bg-gray-50"
        >
          🐢 ฟังช้า (0.6x)
        </button>
      </div>

      {/* แถบตระกูลคำ (Word Family) */}
      {currentWord.wordFamily && currentWord.wordFamily.length > 0 && (
        <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden">
          <button
            onClick={() => setShowFamily((prev) => !prev)}
            className="w-full px-4 py-3 flex justify-between items-center text-sm font-medium hover:bg-gray-50"
          >
            <span>Word Family ({currentWord.wordFamily.length})</span>
            <span>{showFamily ? 'ซ่อน' : 'ดูเพิ่ม'}</span>
          </button>
          {showFamily && (
            <div className="divide-y divide-gray-100 border-t border-gray-100">
              {currentWord.wordFamily.map((item, idx) => (
                <div
                  key={idx}
                  className="px-4 py-3 flex items-center justify-between text-sm"
                >
                  <div>
                    <span className="font-semibold">{item.word}</span>{' '}
                    <span className="text-xs text-gray-400">
                      ({item.partOfSpeech})
                    </span>
                    <p className="text-gray-600 text-xs">{item.meaning}</p>
                  </div>
                  <button
                    onClick={() => audioService.speakWord(item.word, 1.0)}
                    className="px-3 py-1.5 rounded-lg bg-[#FAF8F5] border border-gray-200 text-xs hover:bg-gray-100"
                  >
                    ฟัง
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* ปุ่มจัดการสถานะ */}
      <div className="grid grid-cols-2 gap-3 pt-2">
        <button
          onClick={handleMastered}
          className="py-3 rounded-xl bg-emerald-100 text-emerald-800 border border-emerald-200 font-semibold hover:bg-emerald-200/70"
        >
          จำได้แล้ว
        </button>
        <button
          onClick={handleNext}
          className="py-3 rounded-xl bg-[#2D3142] text-white font-semibold hover:opacity-90"
        >
          คำถัดไป
        </button>
      </div>
    </div>
  );
};
