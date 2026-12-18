// components/FlashcardView.tsx
import React, { useState } from 'react';
import { type Word } from '../services/vocabService';
import { audioService } from '../services/audioService';

interface FlashcardViewProps {
  words: Word[];
  onMarkMastered: (id: string) => void;
  onMarkLearning: (id: string) => void;
}

interface ParsedFamilyItem {
  word: string;
  partOfSpeech?: string;
  meaning?: string;
}

function parseFamilyItem(entry: unknown): ParsedFamilyItem {
  if (typeof entry === 'string') {
    const trimmed = entry.trim();
    const match = trimmed.match(/^(.+?)\s*\(([^)]+)\)\s*$/);
    if (match) {
      return {
        word: match[1].trim(),
        partOfSpeech: match[2].trim(),
      };
    }
    return { word: trimmed };
  }

  if (entry && typeof entry === 'object') {
    const obj = entry as {
      word?: string;
      partOfSpeech?: string;
      meaning?: string;
    };
    return {
      word: obj.word || '',
      partOfSpeech: obj.partOfSpeech,
      meaning: obj.meaning,
    };
  }

  return { word: '' };
}
function renderHighlightedExample(example: string, targetWord: string) {
  const clean = targetWord.trim();
  if (!clean) return example;
  const escaped = clean.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const regex = new RegExp(`(\\b${escaped}\\w*\\b)`, 'gi');
  const parts = example.split(regex);

  return parts.map((part, idx) =>
    idx % 2 === 1 ? (
      <strong key={idx} className="font-extrabold text-[#2D3142] not-italic">
        {part}
      </strong>
    ) : (
      <React.Fragment key={idx}>{part}</React.Fragment>
    )
  );
}
export function FlashcardView({
  words,
  onMarkMastered,
  onMarkLearning,
}: FlashcardViewProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [showFamily, setShowFamily] = useState(true);

  if (!words || words.length === 0) {
    return (
      <div className="px-6 max-w-2xl mx-auto text-center py-12 text-gray-500">
        ยังไม่มีคำศัพท์ในคลังครับ
      </div>
    );
  }

  const safeIndex = currentIndex % words.length;
  const currentWord = words[safeIndex];

  const familyItems: ParsedFamilyItem[] = Array.isArray(currentWord.wordFamily)
    ? currentWord.wordFamily
        .map(parseFamilyItem)
        .filter((item) => item.word.length > 0)
    : [];

  const handleNext = () => {
    setIsFlipped(false);
    setCurrentIndex((prev) => (prev + 1) % words.length);
  };

  const handleMastered = () => {
    onMarkMastered(currentWord.id);
    handleNext();
  };

  const statusLabel =
    currentWord.status === 'mastered'
      ? 'Mastered'
      : currentWord.status === 'learning'
        ? 'Learning'
        : 'New';

  return (
    <div className="px-6 max-w-2xl mx-auto space-y-5">
      {/* แถบตัวนับด้านบน */}
      <div className="flex items-center justify-between text-sm text-gray-500">
        <span>
          คำที่ {safeIndex + 1} / {words.length}
        </span>
        <span className="font-medium">{statusLabel}</span>
      </div>

      {/* การ์ดคำศัพท์ */}
      <div
        onClick={() => {
          setIsFlipped((prev) => !prev);
          if (currentWord.status === 'new') {
            onMarkLearning(currentWord.id);
          }
        }}
        className="bg-white border border-gray-100 rounded-3xl shadow-sm p-8 min-h-[240px] flex flex-col items-center justify-center text-center cursor-pointer transition-all hover:shadow-md select-none"
      >
        {!isFlipped ? (
          <div className="space-y-3">
            <span className="inline-block px-3 py-0.5 rounded-full bg-gray-100 text-xs text-gray-500 font-medium">
              {currentWord.partOfSpeech}
            </span>
            <h2 className="text-4xl font-extrabold text-[#2D3142]">
              {currentWord.word}
            </h2>
            {currentWord.ipa && (
              <p className="text-sm font-mono text-gray-500">
                {currentWord.ipa}
              </p>
            )}
            <p className="text-xs text-gray-400 pt-2">
              แตะการ์ดเพื่อดูความหมาย
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            <h3 className="text-2xl font-bold text-[#2D3142]">
              {currentWord.meaning}
            </h3>
            {currentWord.example && (
              <p className="text-sm text-gray-500 italic">
                “{renderHighlightedExample(currentWord.example, currentWord.word)}”
              </p>
            )}
            <p className="text-xs text-gray-400 pt-2">
              แตะอีกครั้งเพื่อกลับด้านหน้า
            </p>
          </div>
        )}
      </div>

      {/* ปุ่มฟังเสียง */}
      <div className="flex items-center justify-center gap-3">
        <button
          onClick={() => audioService.speakWord(currentWord.word, 1.0)}
          className="px-4 py-2 rounded-xl bg-white border border-gray-200 shadow-sm text-sm font-medium text-[#2D3142] hover:bg-gray-50"
        >
          🔊 ฟังเสียงปกติ
        </button>
        <button
          onClick={() => audioService.speakWord(currentWord.word, 0.6)}
          className="px-4 py-2 rounded-xl bg-white border border-gray-200 shadow-sm text-sm font-medium text-[#2D3142] hover:bg-gray-50"
        >
          🐢 ฟังช้า (0.6x)
        </button>
      </div>

      {/* กล่อง Word Family */}
      {familyItems.length > 0 && (
        <div className="bg-white border border-gray-100 rounded-2xl shadow-sm overflow-hidden">
          <button
            type="button"
            onClick={() => setShowFamily((prev) => !prev)}
            className="w-full px-4 py-3 flex items-center justify-between text-sm font-semibold text-[#2D3142] hover:bg-gray-50"
          >
            <span>Word Family ({familyItems.length})</span>
            <span className="text-xs text-gray-500">
              {showFamily ? 'ซ่อน' : 'แสดง'}
            </span>
          </button>

          {showFamily && (
            <div className="divide-y divide-gray-100 border-t border-gray-100">
              {familyItems.map((fam, idx) => (
                <div
                  key={`${fam.word}-${idx}`}
                  className="px-4 py-2.5 flex items-center justify-between gap-2"
                >
                  <div className="min-w-0">
                    <span className="text-sm font-semibold text-[#2D3142]">
                      {fam.word}
                    </span>
                    {fam.partOfSpeech && (
                      <span className="text-xs text-gray-400 ml-1.5">
                        ({fam.partOfSpeech})
                      </span>
                    )}
                    {fam.meaning && (
                      <p className="text-xs text-gray-500">{fam.meaning}</p>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => audioService.speakWord(fam.word, 1.0)}
                    className="px-3 py-1 rounded-xl border border-gray-200 bg-gray-50 hover:bg-gray-100 text-xs font-medium text-[#2D3142] shrink-0"
                  >
                    ฟัง
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* ปุ่มจำได้แล้ว / คำถัดไป */}
      <div className="grid grid-cols-2 gap-3">
        <button
          onClick={handleMastered}
          className="py-3 rounded-2xl bg-[#DDFBE8] hover:bg-[#CBEFD8] text-[#1E7A45] font-bold text-sm transition-colors"
        >
          จำได้แล้ว
        </button>
        <button
          onClick={handleNext}
          className="py-3 rounded-2xl bg-[#2D3142] hover:opacity-90 text-white font-bold text-sm transition-opacity"
        >
          คำถัดไป
        </button>
      </div>
    </div>
  );
}
