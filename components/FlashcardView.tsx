// components/FlashcardView.tsx
import React, { useEffect, useMemo, useState } from 'react';
import { VoiceToggle } from './VoiceToggle';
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

interface DeckState {
  activeIds: string[];
  poolIds: string[];
  masteredIds: string[];
  currentIndex: number;
  loopCount: number;
}

const DECK_SIZE = 25;
const STORAGE_KEY = 'vocab-studio-flashcard-deck-v1';

function shuffleIds(ids: string[]): string[] {
  const copy = [...ids];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function createFreshDeck(words: Word[], loopCount = 1): DeckState {
  const shuffled = shuffleIds(words.map((w) => w.id));
  return {
    activeIds: shuffled.slice(0, DECK_SIZE),
    poolIds: shuffled.slice(DECK_SIZE),
    masteredIds: [],
    currentIndex: 0,
    loopCount,
  };
}

function syncDeckWithWords(saved: DeckState, words: Word[]): DeckState {
  const validSet = new Set(words.map((w) => w.id));

  const activeIds = saved.activeIds.filter((id) => validSet.has(id));
  const poolIds = saved.poolIds.filter((id) => validSet.has(id));
  const masteredIds = saved.masteredIds.filter((id) => validSet.has(id));

  const seenSet = new Set([...activeIds, ...poolIds, ...masteredIds]);
  const newIds = shuffleIds(
    words.map((w) => w.id).filter((id) => !seenSet.has(id))
  );

  const nextPool = [...poolIds, ...newIds];
  const nextActive = [...activeIds];

  // เติมคำเข้าชุดเล่นให้ครบ 25 คำถ้ายังมีในคลังสำรอง
  while (nextActive.length < DECK_SIZE && nextPool.length > 0) {
    const pulled = nextPool.shift();
    if (pulled) nextActive.push(pulled);
  }

  // ถ้าเก็บครบทุกคำแล้ว ให้เริ่มลูปใหม่
  if (nextActive.length === 0 && nextPool.length === 0 && words.length > 0) {
    return createFreshDeck(words, (saved.loopCount || 1) + 1);
  }

  return {
    activeIds: nextActive,
    poolIds: nextPool,
    masteredIds,
    currentIndex:
      nextActive.length > 0 ? Math.min(saved.currentIndex || 0, nextActive.length - 1) : 0,
    loopCount: saved.loopCount || 1,
  };
}

function loadInitialDeck(words: Word[]): DeckState {
  if (!words || words.length === 0) {
    return { activeIds: [], poolIds: [], masteredIds: [], currentIndex: 0, loopCount: 1 };
  }

  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as DeckState;
      if (parsed && Array.isArray(parsed.activeIds) && Array.isArray(parsed.poolIds)) {
        return syncDeckWithWords(parsed, words);
      }
    }
  } catch {
    // ถ้าอ่าน localStorage ไม่ได้ ให้สร้างลูปใหม่
  }

  return createFreshDeck(words, 1);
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
  const [deck, setDeck] = useState<DeckState>(() => loadInitialDeck(words));
  const [isFlipped, setIsFlipped] = useState(false);
  const [showFamily, setShowFamily] = useState(true);

  const wordMap = useMemo(() => {
    const map = new Map<string, Word>();
    words.forEach((w) => map.set(w.id, w));
    return map;
  }, [words]);

  // ซิงค์เมื่อจำนวนคำศัพท์ในคลังเปลี่ยน (เช่น เพิ่มคำในไฟล์ JSON)
  useEffect(() => {
    if (!words || words.length === 0) return;
    setDeck((prev) => syncDeckWithWords(prev, words));
  }, [words]);

  // บันทึกความคืบหน้าลง localStorage ทุกครั้งที่สถานะชุดคำเปลี่ยน
  useEffect(() => {
    if (!words || words.length === 0) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(deck));
    } catch {
      // ข้ามกรณีพื้นที่เก็บข้อมูลเต็ม
    }
  }, [deck, words]);

  if (!words || words.length === 0 || deck.activeIds.length === 0) {
    return (
      <div className="px-6 max-w-2xl mx-auto text-center py-12 text-gray-500">
        ยังไม่มีคำศัพท์ในคลังครับ
      </div>
    );
  }

  const safeIndex = deck.currentIndex % deck.activeIds.length;
  const currentId = deck.activeIds[safeIndex];
  const currentWord = wordMap.get(currentId);

  if (!currentWord) {
    return null;
  }

  const familyItems: ParsedFamilyItem[] = Array.isArray(currentWord.wordFamily)
    ? currentWord.wordFamily
        .map(parseFamilyItem)
        .filter((item) => item.word.length > 0)
    : [];

  const handleNext = () => {
    setIsFlipped(false);
    setDeck((prev) => ({
      ...prev,
      currentIndex: (prev.currentIndex + 1) % prev.activeIds.length,
    }));
  };

  const handleSwap = () => {
    if (deck.poolIds.length === 0) return;
    setIsFlipped(false);
    setDeck((prev) => {
      if (prev.poolIds.length === 0) return prev;
      const idx = prev.currentIndex % prev.activeIds.length;
      const oldId = prev.activeIds[idx];
      const [replacementId, ...restPool] = prev.poolIds;

      const nextActive = [...prev.activeIds];
      nextActive[idx] = replacementId;

      return {
        ...prev,
        activeIds: nextActive,
        poolIds: [...restPool, oldId],
      };
    });
  };

  const handleMastered = () => {
    onMarkMastered(currentWord.id);
    setIsFlipped(false);

    setDeck((prev) => {
      const idx = prev.currentIndex % prev.activeIds.length;
      const masteredId = prev.activeIds[idx];
      const nextMastered = prev.masteredIds.includes(masteredId)
        ? prev.masteredIds
        : [...prev.masteredIds, masteredId];

      const nextActive = [...prev.activeIds];
      let nextPool = [...prev.poolIds];

      if (nextPool.length > 0) {
        const replacementId = nextPool.shift()!;
        nextActive[idx] = replacementId;
        return {
          ...prev,
          activeIds: nextActive,
          poolIds: nextPool,
          masteredIds: nextMastered,
          currentIndex: idx,
        };
      } else {
        // คลังสำรองหมดแล้ว ชุดปัจจุบันจะค่อย ๆ ลดลงจนเหลือ 0
        nextActive.splice(idx, 1);

        // ถ้าครบทุกคำในลูปนี้แล้ว ให้สุ่มเริ่มลูปใหม่ทันที
        if (nextActive.length === 0) {
          return createFreshDeck(words, prev.loopCount + 1);
        }

        return {
          ...prev,
          activeIds: nextActive,
          poolIds: nextPool,
          masteredIds: nextMastered,
          currentIndex: idx % nextActive.length,
        };
      }
    });
  };

  const statusLabel =
    currentWord.status === 'mastered'
      ? 'Mastered'
      : currentWord.status === 'learning'
        ? 'Learning'
        : 'New';

  const canSwap = deck.poolIds.length > 0;

  return (
    <div className="px-6 max-w-2xl mx-auto space-y-5">
      {/* แถบตัวนับด้านบน */}
      <div className="flex items-center justify-between text-sm text-gray-500">
        <span>
          คำที่ {safeIndex + 1} / {deck.activeIds.length}
          <span className="ml-2 text-xs text-gray-400">
            (ลูปที่ {deck.loopCount})
          </span>
        </span>
        <span className="text-xs font-medium text-gray-500">
          จำได้แล้ว {deck.masteredIds.length}/{words.length} · รอในคลัง {deck.poolIds.length}
        </span>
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
            <div className="flex items-center justify-center gap-2">
              <span className="inline-block px-3 py-0.5 rounded-full bg-gray-100 text-xs text-gray-500 font-medium">
                {currentWord.partOfSpeech}
              </span>
              <span className="inline-block px-2.5 py-0.5 rounded-full bg-indigo-50 text-xs text-indigo-500 font-medium">
                {statusLabel}
              </span>
            </div>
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

      {/* ปุ่มฟังเสียง + สลับเสียง */}
      <div className="flex flex-wrap items-center justify-center gap-3">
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
        <VoiceToggle />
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

      {/* ปุ่มจำได้แล้ว / เปลี่ยนคำ / คำถัดไป */}
      <div className="grid grid-cols-3 gap-3">
        <button
          onClick={handleMastered}
          className="py-3 rounded-2xl bg-[#DDFBE8] hover:bg-[#CBEFD8] text-[#1E7A45] font-bold text-sm transition-colors"
        >
          จำได้แล้ว
        </button>
        <button
          onClick={handleSwap}
          disabled={!canSwap}
          className={`py-3 rounded-2xl border font-bold text-sm transition-colors ${
            canSwap
              ? 'bg-white border-gray-200 hover:bg-gray-50 text-[#2D3142]'
              : 'bg-gray-100 border-gray-100 text-gray-400 cursor-not-allowed'
          }`}
        >
          เปลี่ยนคำ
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
