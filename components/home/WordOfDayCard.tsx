
// components/home/WordOfDayCard.tsx
import React, { useMemo, useState } from 'react';
import type { ThemeConfig } from '../../themes';

export interface HomeWordItem {
  id: string;
  word: string;
  partOfSpeech?: string;
  ipa?: string;
  meaning: string;
  example?: string;
  status?: 'new' | 'learning' | 'mastered';
}

interface WordOfDayCardProps {
  words: HomeWordItem[];
  darkMode: boolean;
  theme: ThemeConfig;
  onOpenVocab: (word?: string) => void;
}

const FALLBACK_WORDS: HomeWordItem[] = [
  {
    id: 'fallback-accommodate',
    word: 'accommodate',
    partOfSpeech: 'v.',
    ipa: '/əˈkɒm.ə.deɪt/',
    meaning: 'รองรับ, จัดหาที่พักให้, ปรับให้เข้ากับ',
    example: 'The venue can accommodate up to 300 conference guests.',
  },
  {
    id: 'fallback-negotiate',
    word: 'negotiate',
    partOfSpeech: 'v.',
    ipa: '/nɪˈɡəʊ.ʃi.eɪt/',
    meaning: 'เจรจาต่อรอง',
    example: 'Both sides agreed to negotiate the contract terms.',
  },
  {
    id: 'fallback-deadline',
    word: 'deadline',
    partOfSpeech: 'n.',
    ipa: '/ˈded.laɪn/',
    meaning: 'กำหนดส่ง, เส้นตาย',
    example: 'We must submit the proposal before the Friday deadline.',
  },
];

function getDailyIndex(length: number, offset: number): number {
  if (length <= 0) return 0;
  const now = new Date();
  const daySeed =
    now.getFullYear() * 1000 +
    (now.getMonth() + 1) * 37 +
    now.getDate();
  return (daySeed + offset) % length;
}

export function WordOfDayCard({
  words,
  darkMode,
  theme,
  onOpenVocab,
}: WordOfDayCardProps) {
  const [shuffleOffset, setShuffleOffset] = useState(0);

  const pool = words.length > 0 ? words : FALLBACK_WORDS;
  const currentWord = useMemo(
    () => pool[getDailyIndex(pool.length, shuffleOffset)],
    [pool, shuffleOffset]
  );

  const isInDeck = words.some(
    (w) => w.word.toLowerCase() === currentWord.word.toLowerCase()
  );

  const surface = darkMode
    ? 'bg-[#FBF7EE]/95 border-[#E3D7BE] text-[#2D2A24]'
    : `bg-white/95 ${theme.cardBorder}`;
  const innerSurface = darkMode
    ? 'bg-[#F4EDE0]/85 border-[#E3D7BE]'
    : `bg-gray-50/80 ${theme.cardBorder}`;

  return (
    <section className={`border rounded-2xl p-5 shadow-sm space-y-3 ${surface}`}>
      <div className="flex items-center justify-between gap-2 flex-wrap">
        <div className="flex items-center gap-2">
          <span
            className={`text-[11px] px-2.5 py-0.5 rounded-full font-bold ${theme.accentBg} ${theme.accentText}`}
          >
            Word of the Day
          </span>
          <span className="text-[11px] text-gray-500">
            {isInDeck ? 'มีในคลังแล้ว' : 'คำแนะนำสำรอง'}
          </span>
        </div>

        <button
          type="button"
          onClick={() => setShuffleOffset((prev) => prev + 1)}
          className={`text-xs px-2.5 py-1 rounded-lg border font-semibold transition-colors ${theme.buttonBg} ${theme.accentText}`}
        >
          สุ่มคำอื่น
        </button>
      </div>

      <div className={`border rounded-xl p-4 space-y-1.5 ${innerSurface}`}>
        <div className="flex items-baseline justify-between gap-2 flex-wrap">
          <h3 className={`text-2xl font-extrabold tracking-tight ${theme.accentText}`}>
            {currentWord.word}
          </h3>
          <div className="flex items-center gap-2">
            {currentWord.partOfSpeech && (
              <span
                className={`text-[11px] px-2 py-0.5 rounded-full font-semibold ${theme.accentBg} ${theme.accentText}`}
              >
                {currentWord.partOfSpeech}
              </span>
            )}
            {currentWord.ipa && (
              <span className="text-xs font-mono text-gray-500">
                {currentWord.ipa}
              </span>
            )}
          </div>
        </div>

        <p className="text-sm font-semibold text-[#2D3142]">
          {currentWord.meaning}
        </p>

        {currentWord.example && (
          <p className="text-xs text-gray-600 italic leading-relaxed pt-0.5">
            “{currentWord.example}”
          </p>
        )}
      </div>

      <div className="flex items-center justify-end">
        <button
          type="button"
          onClick={() => onOpenVocab(currentWord.word)}
          className={`px-3.5 py-1.5 rounded-xl border text-xs font-bold transition-colors ${theme.buttonBg} ${theme.accentText}`}
        >
          เปิดดูในคลังคำศัพท์ →
        </button>
      </div>
    </section>
  );
}
