// components/home/WordOfDayCard.tsx
import React, { useMemo, useState } from 'react';
import type { ThemeConfig } from '../../themes';
import { audioService } from '../../services/audioService';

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
  {
    id: 'fallback-feasible',
    word: 'feasible',
    partOfSpeech: 'adj.',
    ipa: '/ˈfiː.zə.bəl/',
    meaning: 'เป็นไปได้ในทางปฏิบัติ',
    example: 'We need to confirm whether the new schedule is feasible.',
  },
  {
    id: 'fallback-compliance',
    word: 'compliance',
    partOfSpeech: 'n.',
    ipa: '/kəmˈplaɪ.əns/',
    meaning: 'การปฏิบัติตามมาตรฐานหรือข้อกำหนด',
    example: 'All batches passed safety and environmental compliance checks.',
  },
];

function getDailyIndex(length: number): number {
  if (length <= 0) return 0;
  const now = new Date();
  const dateKey = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(
    now.getDate()
  ).padStart(2, '0')}`;

  let hash = 0;
  for (let i = 0; i < dateKey.length; i++) {
    hash = (hash * 31 + dateKey.charCodeAt(i)) >>> 0;
  }
  return hash % length;
}

function getStatusBadge(status?: HomeWordItem['status'], inDeck?: boolean): string {
  if (!inDeck) return 'คำแนะนำสำรอง';
  if (status === 'mastered') return 'จำได้แล้ว';
  if (status === 'learning') return 'กำลังฝึก';
  return 'มีในคลังแล้ว';
}

export function WordOfDayCard({
  words,
  darkMode,
  theme,
  onOpenVocab,
}: WordOfDayCardProps) {
  const pool = words.length > 0 ? words : FALLBACK_WORDS;
  const dailyIndex = useMemo(() => getDailyIndex(pool.length), [pool.length]);
  const [manualIndex, setManualIndex] = useState<number | null>(null);
  const [isSpeaking, setIsSpeaking] = useState(false);

  const activeIndex =
    manualIndex !== null && manualIndex < pool.length
      ? manualIndex
      : dailyIndex;

  const currentWord = pool[activeIndex] ?? pool[0];

  const handleRandomWord = () => {
    if (pool.length <= 1) return;
    let next = Math.floor(Math.random() * pool.length);
    while (next === activeIndex) {
      next = Math.floor(Math.random() * pool.length);
    }
    setManualIndex(next);
  };

  const handleSpeak = async (text: string, rate: number = 1.0) => {
    if (!text.trim() || isSpeaking) return;
    setIsSpeaking(true);
    try {
      await audioService.speakWord(text, { rate });
    } finally {
      setIsSpeaking(false);
    }
  };

  const matchedWord = words.find(
    (w) => w.word.toLowerCase() === currentWord.word.toLowerCase()
  );
  const isInDeck = Boolean(matchedWord);
  const statusLabel = getStatusBadge(matchedWord?.status ?? currentWord.status, isInDeck);

  const surface = darkMode
    ? 'bg-[#FBF7EE]/95 border-[#E3D7BE] text-[#2D2A24]'
    : `bg-white/95 ${theme.cardBorder}`;

  const spotlightBox = darkMode
    ? 'bg-[#FFFDF7] border-2 border-[#C89D54]/60 shadow-inner'
    : `bg-amber-50/60 border-2 ${theme.cardBorder} shadow-inner`;

  return (
    <section className={`border rounded-2xl p-5 shadow-sm space-y-3.5 ${surface}`}>
      <div className="flex items-center justify-between gap-2 flex-wrap">
        <div className="flex items-center gap-2">
          <span
            className={`text-[11px] px-2.5 py-0.5 rounded-full font-bold ${theme.accentBg} ${theme.accentText}`}
          >
            Word of the Day
          </span>
          <span className="text-[11px] text-gray-500">{statusLabel}</span>
        </div>

        <button
          type="button"
          onClick={handleRandomWord}
          className={`text-xs px-2.5 py-1 rounded-lg border font-semibold transition-colors ${theme.buttonBg} ${theme.accentText}`}
        >
          สุ่มคำอื่น
        </button>
      </div>

      {/* คำศัพท์อยู่กึ่งกลางพาแนล เด่นด้วยกรอบและสีตัด */}
      <div className={`rounded-2xl px-5 py-6 text-center space-y-2 ${spotlightBox}`}>
        <div className="flex items-center justify-center gap-2 flex-wrap">
          {currentWord.partOfSpeech && (
            <span
              className={`text-[11px] px-2.5 py-0.5 rounded-full font-bold ${theme.accentBg} ${theme.accentText}`}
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

        <h3
          className={`text-3xl sm:text-4xl font-black tracking-tight px-4 py-1.5 rounded-xl inline-block ${theme.accentBg} ${theme.accentText}`}
        >
          {currentWord.word}
        </h3>

        <p className="text-sm sm:text-base font-bold text-[#2D3142] pt-1">
          {currentWord.meaning}
        </p>

        {currentWord.example && (
          <p className="text-xs text-gray-600 italic leading-relaxed max-w-lg mx-auto">
            “{currentWord.example}”
          </p>
        )}

        <div className="pt-2 flex items-center justify-center gap-2 flex-wrap">
          <button
            type="button"
            disabled={isSpeaking}
            onClick={() => handleSpeak(currentWord.word, 1.0)}
            className="px-3 py-1 rounded-xl border border-black/10 bg-white text-xs font-bold text-[#2D3142] disabled:opacity-50"
          >
            {isSpeaking ? 'กำลังเล่น...' : '🔊 ฟังเสียง'}
          </button>
          <button
            type="button"
            disabled={isSpeaking}
            onClick={() => handleSpeak(currentWord.word, 0.6)}
            className="px-3 py-1 rounded-xl border border-black/10 bg-white text-xs font-semibold text-gray-600 disabled:opacity-50"
          >
            🐢 0.6x
          </button>
        </div>
      </div>

      <div className="flex items-center justify-between gap-2 flex-wrap">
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
