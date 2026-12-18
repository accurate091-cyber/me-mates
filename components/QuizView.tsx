// components/QuizView.tsx
import React, { useMemo, useState } from 'react';
import { ANGEL_GAMES, type AngelGameId, type QuizQuestionItem } from '../types/game';
import { audioService } from '../services/audioService';
import { FeatherLinkGame } from './games/FeatherLinkGame';
import { GlyphForgeGame } from './games/GlyphForgeGame';

interface QuizViewProps {
  questions?: QuizQuestionItem[];
  onGoFlashcard?: () => void;
}

const READY_GAMES: AngelGameId[] = ['seraph-pick', 'feather-link', 'glyph-forge'];

function shuffleArray<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function normalizeQuestions(questions?: QuizQuestionItem[]): QuizQuestionItem[] {
  return (questions ?? [])
    .map((q, idx) => {
      const anyQ = q as unknown as Record<string, unknown>;
      const resolvedMeaning =
        q.meaning ||
        (typeof anyQ.correctMeaning === 'string' ? anyQ.correctMeaning : '') ||
        (typeof anyQ.thai === 'string' ? anyQ.thai : '') ||
        (typeof anyQ.definition === 'string' ? anyQ.definition : '') ||
        (typeof anyQ.translation === 'string' ? anyQ.translation : '') ||
        q.answer ||
        '';

      const resolvedWord =
        q.word ||
        (typeof anyQ.term === 'string' ? anyQ.term : '') ||
        '';

      const rawOptions = Array.isArray(q.options)
        ? q.options.filter(
            (opt): opt is string => typeof opt === 'string' && opt.trim().length > 0
          )
        : [];

      return {
        ...q,
        id: q.id || `q-${idx}`,
        word: resolvedWord.trim(),
        meaning: resolvedMeaning.trim(),
        answer: (q.answer || resolvedMeaning).trim(),
        options: rawOptions.length > 0 ? rawOptions : undefined,
      };
    })
    .filter((q) => q.word.length > 0 && q.meaning.length > 0);
}

export function QuizView({ questions, onGoFlashcard }: QuizViewProps) {
  const [selectedGame, setSelectedGame] = useState<AngelGameId | null>(null);
  const [roundSeed, setRoundSeed] = useState(0);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [pickedOption, setPickedOption] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const normalizedPool = useMemo(() => normalizeQuestions(questions), [questions]);

  const deck = useMemo(() => {
    return shuffleArray(normalizedPool).slice(0, 10);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [normalizedPool, roundSeed]);

  const currentQuestion = deck[currentIndex];

  const choices = useMemo(() => {
    if (!currentQuestion) return [];

    if (currentQuestion.options && currentQuestion.options.length >= 2) {
      return shuffleArray(Array.from(new Set(currentQuestion.options)));
    }

    const distractors = shuffleArray(
      normalizedPool
        .filter(
          (q) =>
            q.id !== currentQuestion.id &&
            q.meaning.toLowerCase() !== currentQuestion.meaning.toLowerCase()
        )
        .map((q) => q.meaning)
    ).slice(0, 3);

    return shuffleArray(Array.from(new Set([currentQuestion.meaning, ...distractors])));
  }, [currentQuestion, normalizedPool]);

  const startGame = (gameId: AngelGameId) => {
    if (!READY_GAMES.includes(gameId)) return;
    setSelectedGame(gameId);
    setRoundSeed((prev) => prev + 1);
    setCurrentIndex(0);
    setPickedOption(null);
    setScore(0);
    setFinished(false);
  };

  const handlePick = (option: string) => {
    if (pickedOption || !currentQuestion) return;
    setPickedOption(option);
    if (option === currentQuestion.meaning) {
      setScore((prev) => prev + 1);
    }
  };

  const handleNext = () => {
    if (currentIndex + 1 >= deck.length) {
      setFinished(true);
    } else {
      setCurrentIndex((prev) => prev + 1);
      setPickedOption(null);
    }
  };

  if (selectedGame === null) {
    return (
      <div className="px-6 max-w-2xl mx-auto space-y-4">
        <div className="bg-white/95 border border-purple-100 rounded-2xl p-5 shadow-sm space-y-1">
          <span className="inline-block text-[11px] px-2.5 py-0.5 rounded-full font-bold bg-purple-50 text-purple-700">
            Angel Arcade
          </span>
          <h2 className="text-xl font-extrabold text-[#2D3142]">เลือกโหมดเกม</h2>
          <p className="text-xs text-gray-500">
            เปิดเล่นแล้ว 3 โหมด (Seraph Pick, Feather Link, Glyph Forge) · พร้อมเล่น {normalizedPool.length} คำ
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {ANGEL_GAMES.map((game) => {
            const isReady = READY_GAMES.includes(game.id);
            return (
              <button
                key={game.id}
                type="button"
                disabled={!isReady}
                onClick={() => startGame(game.id)}
                className={`border rounded-2xl p-4 text-left transition-all space-y-1.5 ${
                  isReady
                    ? 'bg-white/95 border-purple-200 hover:border-purple-400 shadow-sm'
                    : 'bg-gray-50/80 border-gray-200 opacity-70 cursor-not-allowed'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-base font-extrabold text-[#2D3142]">
                    {game.title}
                  </span>
                  <span
                    className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${
                      isReady
                        ? 'bg-emerald-50 text-emerald-700'
                        : 'bg-gray-200 text-gray-600'
                    }`}
                  >
                    {isReady ? 'พร้อมเล่น' : 'เร็ว ๆ นี้'}
                  </span>
                </div>
                <p className="text-xs text-gray-600">{game.tagline}</p>
                <p className="text-[11px] text-gray-400">{game.modeLabel}</p>
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <div className="px-6 max-w-2xl mx-auto space-y-4">
      <div className="flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => setSelectedGame(null)}
          className="px-3 py-1.5 rounded-xl border border-gray-200 bg-white text-xs font-bold text-[#2D3142]"
        >
          ← เลือกเกมอื่น
        </button>
        {selectedGame === 'seraph-pick' && (
          <span className="text-xs font-bold text-purple-700">
            Seraph Pick · {score}/{deck.length}
          </span>
        )}
      </div>

      {selectedGame === 'feather-link' ? (
        <FeatherLinkGame
          key={roundSeed}
          questions={normalizedPool}
          onGoFlashcard={onGoFlashcard}
          onBackHub={() => setSelectedGame(null)}
        />
      ) : selectedGame === 'glyph-forge' ? (
        <GlyphForgeGame
          key={roundSeed}
          questions={normalizedPool}
          onGoFlashcard={onGoFlashcard}
          onBackHub={() => setSelectedGame(null)}
        />
      ) : deck.length === 0 ? (
        <div className="bg-white/95 border border-purple-100 rounded-2xl p-6 text-center space-y-3 shadow-sm">
          <h3 className="text-lg font-extrabold text-[#2D3142]">
            ยังไม่มีโจทย์พร้อมเล่นในรอบนี้
          </h3>
          <p className="text-xs text-gray-600">
            ข้อมูล <code>questions</code> ที่ส่งเข้ามาจาก <code>App.tsx</code> ยังว่างหรือไม่มีคำแปลครบ
          </p>
          <div className="flex items-center justify-center gap-2 pt-1">
            <button
              type="button"
              onClick={() => setSelectedGame(null)}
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
      ) : finished || !currentQuestion ? (
        <div className="bg-white/95 border border-purple-100 rounded-2xl p-6 text-center space-y-3 shadow-sm">
          <h3 className="text-xl font-extrabold text-[#2D3142]">จบรอบนี้แล้ว</h3>
          <p className="text-sm text-gray-600">
            ทำได้ {score} จาก {deck.length} ข้อ
          </p>
          <div className="flex items-center justify-center gap-2 pt-1">
            <button
              type="button"
              onClick={() => startGame('seraph-pick')}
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
      ) : (
        <div className="bg-white/95 border border-purple-100 rounded-2xl p-6 shadow-sm space-y-4">
          <div className="flex items-center justify-between text-xs text-gray-500">
            <span>
              ข้อ {currentIndex + 1} / {deck.length}
            </span>
            <span>{currentQuestion.partOfSpeech || 'vocab'}</span>
          </div>

          <div className="text-center space-y-2 py-2">
            <h3 className="text-3xl font-black text-[#2D3142]">{currentQuestion.word}</h3>
            {currentQuestion.ipa && (
              <p className="text-xs font-mono text-gray-500">{currentQuestion.ipa}</p>
            )}
            <button
              type="button"
              onClick={() => audioService.speakWord(currentQuestion.word, 1.0)}
              className="px-3 py-1 rounded-xl border border-purple-100 bg-purple-50 text-xs font-bold text-purple-700"
            >
              🔊 ฟังเสียง
            </button>
          </div>

          <div className="grid grid-cols-1 gap-2.5">
            {choices.map((option) => {
              const isPicked = pickedOption === option;
              const isRight = option === currentQuestion.meaning;
              let style =
                'border-gray-200 bg-white hover:border-purple-300 text-[#2D3142]';
              if (pickedOption) {
                if (isRight) {
                  style =
                    'border-emerald-400 bg-emerald-50 text-emerald-800 font-bold';
                } else if (isPicked) {
                  style = 'border-rose-300 bg-rose-50 text-rose-700';
                }
              }
              return (
                <button
                  key={option}
                  type="button"
                  disabled={Boolean(pickedOption)}
                  onClick={() => handlePick(option)}
                  className={`w-full text-left px-4 py-3 rounded-xl border text-sm transition-all ${style}`}
                >
                  {option}
                </button>
              );
            })}
          </div>

          {pickedOption && (
            <div className="flex justify-end pt-1">
              <button
                type="button"
                onClick={handleNext}
                className="px-4 py-2 rounded-xl bg-[#2D3142] text-white text-xs font-bold"
              >
                {currentIndex + 1 >= deck.length ? 'ดูสรุปผล' : 'ข้อถัดไป →'}
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
