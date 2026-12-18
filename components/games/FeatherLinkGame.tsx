// components/games/FeatherLinkGame.tsx
import React, { useEffect, useMemo, useState } from 'react';
import type { QuizQuestionItem } from '../../types/game';
import { audioService } from '../../services/audioService';

interface FeatherLinkGameProps {
  questions: QuizQuestionItem[];
  onGoFlashcard?: () => void;
  onBackHub: () => void;
}

interface PairCard {
  pairId: string;
  word: string;
  meaning: string;
  partOfSpeech?: string;
}

function shuffle<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function FeatherLinkGame({
  questions,
  onGoFlashcard,
  onBackHub,
}: FeatherLinkGameProps) {
  const [batchIndex, setBatchIndex] = useState(0);
  const [selectedWordId, setSelectedWordId] = useState<string | null>(null);
  const [selectedMeaningId, setSelectedMeaningId] = useState<string | null>(null);
  const [matchedIds, setMatchedIds] = useState<string[]>([]);
  const [wrongPair, setWrongPair] = useState<{ wordId: string; meaningId: string } | null>(null);
  const [mistakes, setMistakes] = useState(0);
  const [totalPairsPlayed, setTotalPairsPlayed] = useState(0);
  const [completedSets, setCompletedSets] = useState(0);

  const pairs = useMemo<PairCard[]>(() => {
    const unique: PairCard[] = [];
    const seenWord = new Set<string>();
    const seenMeaning = new Set<string>();

    for (const q of questions) {
      const wKey = q.word.trim().toLowerCase();
      const mKey = q.meaning.trim().toLowerCase();
      if (!wKey || !mKey || seenWord.has(wKey) || seenMeaning.has(mKey)) continue;
      seenWord.add(wKey);
      seenMeaning.add(mKey);
      unique.push({
        pairId: q.id,
        word: q.word.trim(),
        meaning: q.meaning.trim(),
        partOfSpeech: q.partOfSpeech,
      });
    }

    const rotated =
      unique.length > 0
        ? [...unique.slice((batchIndex * 5) % unique.length), ...unique.slice(0, (batchIndex * 5) % unique.length)]
        : [];
    return rotated.slice(0, 5);
  }, [questions, batchIndex]);

  const rightColumn = useMemo(() => shuffle(pairs), [pairs]);

  const resetRoundState = () => {
    setSelectedWordId(null);
    setSelectedMeaningId(null);
    setMatchedIds([]);
    setWrongPair(null);
  };

  const evaluatePair = (wordId: string, meaningId: string) => {
    if (wordId === meaningId) {
      setMatchedIds((prev) => (prev.includes(wordId) ? prev : [...prev, wordId]));
      setTotalPairsPlayed((prev) => prev + 1);
      setSelectedWordId(null);
      setSelectedMeaningId(null);
      return;
    }

    setMistakes((prev) => prev + 1);
    setWrongPair({ wordId, meaningId });
    window.setTimeout(() => {
      setWrongPair(null);
      setSelectedWordId(null);
      setSelectedMeaningId(null);
    }, 450);
  };

  const handlePickWord = (pairId: string) => {
    if (matchedIds.includes(pairId) || wrongPair) return;
    const target = pairs.find((p) => p.pairId === pairId);
    if (target) {
      audioService.speakWord(target.word, 1.0);
    }
    if (selectedMeaningId) {
      evaluatePair(pairId, selectedMeaningId);
    } else {
      setSelectedWordId((prev) => (prev === pairId ? null : pairId));
    }
  };

  const handlePickMeaning = (pairId: string) => {
    if (matchedIds.includes(pairId) || wrongPair) return;
    if (selectedWordId) {
      evaluatePair(selectedWordId, pairId);
    } else {
      setSelectedMeaningId((prev) => (prev === pairId ? null : pairId));
    }
  };

  const isSetCleared = pairs.length > 0 && matchedIds.length === pairs.length;

  useEffect(() => {
    if (isSetCleared) {
      setCompletedSets((prev) => prev + 1);
    }
  }, [isSetCleared]);

  const handleNextSet = () => {
    resetRoundState();
    setBatchIndex((prev) => prev + 1);
  };

  const handleRestartAll = () => {
    resetRoundState();
    setBatchIndex(0);
    setMistakes(0);
    setTotalPairsPlayed(0);
    setCompletedSets(0);
  };

  if (pairs.length < 2) {
    return (
      <div className="bg-white/95 border border-purple-100 rounded-2xl p-6 text-center space-y-3 shadow-sm">
        <h3 className="text-lg font-extrabold text-[#2D3142]">
          คำศัพท์สำหรับ Feather Link ยังไม่พอ
        </h3>
        <p className="text-xs text-gray-600">
          ต้องมีคำศัพท์อย่างน้อย 2 คู่เพื่อจับคู่ในรอบนี้
        </p>
        <div className="flex items-center justify-center gap-2 pt-1">
          <button
            type="button"
            onClick={onBackHub}
            className="px-4 py-2 rounded-xl bg-[#2D3142] text-white text-xs font-bold"
          >
            กลับไปเลือกเกมอื่น
          </button>
          {onGoFlashcard && (
            <button
              type="button"
              onClick={onGoFlashcard}
              className="px-4 py-2 rounded-xl border border-gray-200 bg-white text-xs font-bold text-[#2D3142]"
            >
              ไปหน้าแฟลชการ์ด
            </button>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 bg-white/95 border border-purple-100 rounded-2xl px-4 py-3 shadow-sm">
        <div className="text-xs font-bold text-purple-700">
          Feather Link · ชุดที่ {batchIndex + 1} · จับคู่แล้ว {matchedIds.length}/{pairs.length}
        </div>
        <div className="text-xs text-gray-500">
          พลาด {mistakes} ครั้ง · รวม {totalPairsPlayed} คู่
        </div>
      </div>

      {isSetCleared ? (
        <div className="bg-white/95 border border-purple-100 rounded-2xl p-6 text-center space-y-3 shadow-sm">
          <h3 className="text-xl font-extrabold text-[#2D3142]">
            เชื่อมครบชุดที่ {batchIndex + 1} แล้ว
          </h3>
          <p className="text-sm text-gray-600">
            จับคู่สำเร็จ {pairs.length} คู่ · พลาดสะสม {mistakes} ครั้ง · เคลียร์แล้ว {completedSets} ชุด
          </p>
          <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
            <button
              type="button"
              onClick={handleNextSet}
              className="px-4 py-2 rounded-xl bg-[#2D3142] text-white text-xs font-bold"
            >
              ชุดถัดไป →
            </button>
            <button
              type="button"
              onClick={handleRestartAll}
              className="px-4 py-2 rounded-xl border border-gray-200 bg-white text-xs font-bold text-[#2D3142]"
            >
              เริ่มใหม่ตั้งแต่ชุด 1
            </button>
            {onGoFlashcard && (
              <button
                type="button"
                onClick={onGoFlashcard}
                className="px-4 py-2 rounded-xl border border-gray-200 bg-white text-xs font-bold text-[#2D3142]"
              >
                กลับไปทวนแฟลชการ์ด
              </button>
            )}
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="bg-white/95 border border-purple-100 rounded-2xl p-3.5 space-y-2 shadow-sm">
            <p className="text-[11px] font-bold text-gray-400 px-1">คำศัพท์ (แตะเพื่อฟังเสียง)</p>
            {pairs.map((item) => {
              const isMatched = matchedIds.includes(item.pairId);
              const isSelected = selectedWordId === item.pairId;
              const isWrong = wrongPair?.wordId === item.pairId;

              let cls = 'border-gray-200 bg-white hover:border-purple-300 text-[#2D3142]';
              if (isMatched) {
                cls = 'border-emerald-300 bg-emerald-50 text-emerald-700 opacity-65';
              } else if (isWrong) {
                cls = 'border-rose-300 bg-rose-50 text-rose-700';
              } else if (isSelected) {
                cls = 'border-purple-500 bg-purple-50 text-purple-900 font-bold';
              }

              return (
                <button
                  key={item.pairId}
                  type="button"
                  disabled={isMatched}
                  onClick={() => handlePickWord(item.pairId)}
                  className={`w-full text-left px-3.5 py-2.5 rounded-xl border transition-all flex items-center justify-between gap-2 ${cls}`}
                >
                  <span className="text-sm font-bold">{item.word}</span>
                  {item.partOfSpeech && (
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-gray-100 text-gray-600">
                      {item.partOfSpeech}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          <div className="bg-white/95 border border-purple-100 rounded-2xl p-3.5 space-y-2 shadow-sm">
            <p className="text-[11px] font-bold text-gray-400 px-1">ความหมาย</p>
            {rightColumn.map((item) => {
              const isMatched = matchedIds.includes(item.pairId);
              const isSelected = selectedMeaningId === item.pairId;
              const isWrong = wrongPair?.meaningId === item.pairId;

              let cls = 'border-gray-200 bg-white hover:border-purple-300 text-[#2D3142]';
              if (isMatched) {
                cls = 'border-emerald-300 bg-emerald-50 text-emerald-700 opacity-65';
              } else if (isWrong) {
                cls = 'border-rose-300 bg-rose-50 text-rose-700';
              } else if (isSelected) {
                cls = 'border-purple-500 bg-purple-50 text-purple-900 font-bold';
              }

              return (
                <button
                  key={item.pairId}
                  type="button"
                  disabled={isMatched}
                  onClick={() => handlePickMeaning(item.pairId)}
                  className={`w-full text-left px-3.5 py-2.5 rounded-xl border text-sm transition-all ${cls}`}
                >
                  {item.meaning}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
