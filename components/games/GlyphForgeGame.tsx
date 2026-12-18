// components/games/GlyphForgeGame.tsx
import React, { useMemo, useState } from 'react';
import type { QuizQuestionItem } from '../../types/game';
import { audioService } from '../../services/audioService';

interface GlyphForgeGameProps {
  questions: QuizQuestionItem[];
  onGoFlashcard?: () => void;
  onBackHub: () => void;
}

interface TileItem {
  tileId: string;
  char: string;
}

function shuffle<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function cleanTargetWord(word: string): string {
  return word.trim().toLowerCase().replace(/[^a-z-]/g, '');
}

export function GlyphForgeGame({
  questions,
  onGoFlashcard,
  onBackHub,
}: GlyphForgeGameProps) {
  const [roundSeed, setRoundSeed] = useState(0);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [pickedTiles, setPickedTiles] = useState<TileItem[]>([]);
  const [hintCount, setHintCount] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const deck = useMemo(() => {
    const filtered = questions
      .map((q) => ({
        ...q,
        cleanWord: cleanTargetWord(q.word),
      }))
      .filter((q) => q.cleanWord.length >= 2 && q.meaning.trim().length > 0);
    return shuffle(filtered).slice(0, 10);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [questions, roundSeed]);

  const currentItem = deck[currentIndex];
  const targetWord = currentItem?.cleanWord ?? '';

  const bankTiles = useMemo<TileItem[]>(() => {
    if (!targetWord) return [];
    const chars = targetWord.split('').map((char, idx) => ({
      tileId: `${currentItem.id}-${roundSeed}-${idx}-${char}`,
      char,
    }));
    const shuffled = shuffle(chars);
    const isAlreadyOrdered = shuffled.map((t) => t.char).join('') === targetWord;
    if (isAlreadyOrdered && shuffled.length > 1) {
      return [shuffled[1], shuffled[0], ...shuffled.slice(2)];
    }
    return shuffled;
  }, [targetWord, currentItem?.id, roundSeed]);

  const usedTileIds = useMemo(
    () => new Set(pickedTiles.map((t) => t.tileId)),
    [pickedTiles]
  );

  const resetQuestionState = () => {
    setPickedTiles([]);
    setHintCount(0);
    setSubmitted(false);
    setIsCorrect(false);
  };

  const restartRound = () => {
    setRoundSeed((prev) => prev + 1);
    setCurrentIndex(0);
    setScore(0);
    setFinished(false);
    resetQuestionState();
  };

  const handlePickTile = (tile: TileItem) => {
    if (submitted || usedTileIds.has(tile.tileId)) return;
    if (pickedTiles.length >= targetWord.length) return;
    setPickedTiles((prev) => [...prev, tile]);
  };

  const handleRemoveLast = () => {
    if (submitted) return;
    setPickedTiles((prev) => prev.slice(0, -1));
  };

  const handleClear = () => {
    if (submitted) return;
    setPickedTiles([]);
  };

  const handleHint = () => {
    if (submitted || hintCount >= targetWord.length) return;
    const nextPos = hintCount;
    const neededChar = targetWord[nextPos];
    const matchingUnused = bankTiles.find(
      (t) => t.char === neededChar && !usedTileIds.has(t.tileId)
    );

    setPickedTiles((prev) => {
      const next = [...prev];
      if (next[nextPos]?.char === neededChar) {
        return next;
      }
      if (matchingUnused) {
        const withoutMatching = next.filter((t) => t.tileId !== matchingUnused.tileId);
        withoutMatching[nextPos] = matchingUnused;
        return withoutMatching.filter(Boolean);
      }
      next[nextPos] = {
        tileId: `hint-${currentItem.id}-${nextPos}-${Date.now()}`,
        char: neededChar,
      };
      return next;
    });
    setHintCount((prev) => prev + 1);
  };

  const handleCheck = () => {
    if (submitted || !currentItem) return;
    const formed = pickedTiles.map((t) => t.char).join('');
    const ok = formed === targetWord;
    setSubmitted(true);
    setIsCorrect(ok);
    if (ok) {
      setScore((prev) => prev + 1);
      audioService.speakWord(currentItem.word, 1.0);
    }
  };

  const handleNext = () => {
    if (currentIndex + 1 >= deck.length) {
      setFinished(true);
    } else {
      setCurrentIndex((prev) => prev + 1);
      resetQuestionState();
    }
  };

  if (deck.length === 0) {
    return (
      <div className="bg-white/95 border border-purple-100 rounded-2xl p-6 text-center space-y-3 shadow-sm">
        <h3 className="text-lg font-extrabold text-[#2D3142]">
          ยังไม่มีคำศัพท์สำหรับ Glyph Forge
        </h3>
        <p className="text-xs text-gray-600">
          ต้องมีคำศัพท์ภาษาอังกฤษอย่างน้อย 2 ตัวอักษรพร้อมคำแปล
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

  if (finished || !currentItem) {
    return (
      <div className="bg-white/95 border border-purple-100 rounded-2xl p-6 text-center space-y-3 shadow-sm">
        <h3 className="text-xl font-extrabold text-[#2D3142]">สลักครบชุดแล้ว</h3>
        <p className="text-sm text-gray-600">
          ทำได้ {score} จาก {deck.length} คำ
        </p>
        <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
          <button
            type="button"
            onClick={restartRound}
            className="px-4 py-2 rounded-xl bg-[#2D3142] text-white text-xs font-bold"
          >
            เล่นอีกรอบ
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
    );
  }

  const formedWord = pickedTiles.map((t) => t.char).join('');

  return (
    <div className="bg-white/95 border border-purple-100 rounded-2xl p-6 shadow-sm space-y-5">
      <div className="flex items-center justify-between text-xs text-gray-500">
        <span>
          ข้อ {currentIndex + 1} / {deck.length} · คะแนน {score}
        </span>
        <span>{currentItem.partOfSpeech || 'vocab'}</span>
      </div>

      <div className="text-center space-y-1.5">
        <p className="text-xl font-extrabold text-[#2D3142]">{currentItem.meaning}</p>
        {currentItem.ipa && (
          <p className="text-xs font-mono text-gray-400">{currentItem.ipa}</p>
        )}
        <p className="text-[11px] text-purple-700 font-semibold">
          ความยาว {targetWord.length} ตัวอักษร
        </p>
      </div>

      {/* ช่องสลักตัวอักษร */}
      <div className="flex flex-wrap items-center justify-center gap-1.5 min-h-[48px]">
        {Array.from({ length: targetWord.length }).map((_, idx) => {
          const tile = pickedTiles[idx];
          const isHinted = idx < hintCount;
          return (
            <span
              key={idx}
              className={`w-9 h-11 rounded-xl border flex items-center justify-center text-base font-black uppercase ${
                tile
                  ? isHinted
                    ? 'border-purple-300 bg-purple-50 text-purple-800'
                    : 'border-[#2D3142] bg-[#2D3142] text-white'
                  : 'border-dashed border-gray-300 bg-gray-50 text-gray-300'
              }`}
            >
              {tile ? tile.char : ''}
            </span>
          );
        })}
      </div>

      {/* แป้นอักษรให้จิ้ม */}
      <div className="flex flex-wrap items-center justify-center gap-2">
        {bankTiles.map((tile) => {
          const used = usedTileIds.has(tile.tileId);
          return (
            <button
              key={tile.tileId}
              type="button"
              disabled={submitted || used}
              onClick={() => handlePickTile(tile)}
              className={`w-10 h-11 rounded-xl border text-base font-extrabold uppercase transition-all ${
                used
                  ? 'border-gray-100 bg-gray-100 text-gray-300 cursor-not-allowed'
                  : 'border-purple-200 bg-purple-50/70 hover:bg-purple-100 text-[#2D3142]'
              }`}
            >
              {tile.char}
            </button>
          );
        })}
      </div>

      {/* ปุ่มตัวช่วยและตรวจคำตอบ */}
      <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            disabled={submitted || pickedTiles.length === 0}
            onClick={handleRemoveLast}
            className="px-3 py-1.5 rounded-xl border border-gray-200 bg-white text-xs font-bold text-gray-700 disabled:opacity-40"
          >
            ลบตัวท้าย
          </button>
          <button
            type="button"
            disabled={submitted || pickedTiles.length === 0}
            onClick={handleClear}
            className="px-3 py-1.5 rounded-xl border border-gray-200 bg-white text-xs font-bold text-gray-700 disabled:opacity-40"
          >
            ล้าง
          </button>
          <button
            type="button"
            disabled={submitted || hintCount >= targetWord.length}
            onClick={handleHint}
            className="px-3 py-1.5 rounded-xl border border-purple-200 bg-purple-50 text-xs font-bold text-purple-700 disabled:opacity-40"
          >
            ใบ้ตัวอักษร
          </button>
        </div>

        {!submitted ? (
          <button
            type="button"
            disabled={pickedTiles.length === 0}
            onClick={handleCheck}
            className="px-4 py-2 rounded-xl bg-[#2D3142] text-white text-xs font-bold disabled:opacity-40"
          >
            ตรวจคำตอบ
          </button>
        ) : (
          <button
            type="button"
            onClick={handleNext}
            className="px-4 py-2 rounded-xl bg-[#2D3142] text-white text-xs font-bold"
          >
            {currentIndex + 1 >= deck.length ? 'ดูสรุปผล' : 'คำถัดไป →'}
          </button>
        )}
      </div>

      {submitted && (
        <div
          className={`rounded-xl p-3.5 border text-sm flex items-center justify-between gap-2 ${
            isCorrect
              ? 'border-emerald-300 bg-emerald-50 text-emerald-800'
              : 'border-rose-300 bg-rose-50 text-rose-800'
          }`}
        >
          <div>
            <p className="font-extrabold">
              {isCorrect ? 'เป๊ะมาก!' : `คำที่ถูกต้องคือ "${currentItem.word}"`}
            </p>
            {!isCorrect && (
              <p className="text-xs opacity-80">ที่สลักไป: {formedWord || '—'}</p>
            )}
          </div>
          <button
            type="button"
            onClick={() => audioService.speakWord(currentItem.word, 1.0)}
            className="px-3 py-1.5 rounded-xl border border-current/20 bg-white/80 text-xs font-bold shrink-0"
          >
            🔊 ฟัง
          </button>
        </div>
      )}
    </div>
  );
}
