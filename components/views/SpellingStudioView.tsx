import React, { useState } from 'react';
import type { ThemeConfig } from '../../themes';
import { useSpellingEngine } from '../../hooks/useSpellingEngine';
import type { BaseWord } from '../spelling/DeckBuilderModal';
import { DeckBuilderModal } from '../spelling/DeckBuilderModal';
import { ModeSelector } from '../spelling/ModeSelector';
import type { PlaybackMode } from '../../hooks/useSpellingEngine';

interface SpellingStudioViewProps {
  words: BaseWord[];
  isDarkMode: boolean;
  theme: ThemeConfig;
}

export function SpellingStudioView({
  words,
  isDarkMode,
  theme,
}: SpellingStudioViewProps) {
  const darkMode = isDarkMode;
  const [selectedWordIds, setSelectedWordIds] = useState<string[]>(() =>
    words.map((w) => w.id)
  );
  const [playbackMode, setPlaybackMode] = useState<PlaybackMode>('auto');
  const [isDeckBuilderOpen, setIsDeckBuilderOpen] = useState(false);

  // กรองคำศัพท์ตามที่เลือก
  const activeWords = React.useMemo(() => {
    return words.filter((w) => selectedWordIds.includes(w.id));
  }, [words, selectedWordIds]);

  // คุมจังหวะและเสียงด้วย Hook
  const {
    currentIndex,
    currentStep,
    currentLetterIdx,
    isPlaying,
    currentItem,
    start,
    pause,
    resume,
    nextWord,
    prevWord,
    jumpTo,
  } = useSpellingEngine({
    words: activeWords,
    playbackMode,
    autoNextDelayMs: 1000,
  });

  // จัดการเลือก/ยกเลิกคำ
  const handleSelectWord = (wordId: string) => {
    setSelectedWordIds((prev) =>
      prev.includes(wordId)
        ? prev.filter((id) => id !== wordId)
        : [...prev, wordId]
    );
  };

  const handleToggleAll = (all: boolean) => {
    if (all) {
      setSelectedWordIds(words.map((w) => w.id));
    } else {
      setSelectedWordIds([]);
    }
  };

  const surface = darkMode
    ? 'bg-[#FBF7EE] border-[#E3D7BE] text-[#2D2A24]'
    : 'bg-white border-gray-200 text-[#2D3142]';

  const spotlightBox = darkMode
    ? 'bg-[#FFFDF7] border-2 border-[#C89D54]/60 shadow-inner'
    : `bg-amber-50/60 border-2 ${theme.cardBorder} shadow-inner`;

  const playButtonColor = darkMode ? 'bg-[#3D362B]' : 'bg-[#2D3142]';

  return (
    <div className="px-6 max-w-2xl mx-auto space-y-6 pb-12">
      {/* Header และปุ่มเปิด Deck Builder */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className={`text-xl sm:text-2xl font-black ${theme.accentText}`}>
            Spelling Studio
          </h1>
          <p className="text-xs text-gray-500">
            ฝึกสะกดและฟังเสียงคำศัพท์แบบต่อเนื่อง
          </p>
        </div>

        <button
          type="button"
          onClick={() => setIsDeckBuilderOpen(true)}
          className={`px-4 py-2 rounded-2xl border text-xs font-bold transition-colors ${
            darkMode
              ? 'bg-[#F4EDE0] border-[#DFD2B7] text-[#2D2A24]'
              : 'bg-gray-100 border-gray-200 text-[#2D3142] hover:bg-gray-200'
          }`}
        >
          จัดการคำศัพท์ ({selectedWordIds.length}/{words.length})
        </button>
      </div>

      {/* ตัวเลือกโหมด Manual / Auto */}
      <ModeSelector
        currentMode={playbackMode}
        onSelectMode={setPlaybackMode}
        isDarkMode={darkMode}
        theme={theme}
      />

      {/* จอแสดงคำศัพท์ปัจจุบัน (Spotlight Screen) */}
      <section
        className={`border rounded-3xl p-6 shadow-sm space-y-6 ${surface}`}
      >
        {currentItem ? (
          <>
            {/* แสดงสถานะปัจจุบัน และตัวนับคำ */}
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold px-2.5 py-1 rounded-full bg-black/5 text-gray-600">
                คำที่ {currentIndex + 1} จาก {activeWords.length}
              </span>
              <span className="font-mono text-gray-400 uppercase">
                {currentStep}
              </span>
            </div>

            {/* พาแนลแสดงคำศัพท์และตัวสะกด */}
            <div className={`rounded-3xl p-6 sm:p-8 text-center space-y-4 ${spotlightBox}`}>
              {currentItem.partOfSpeech && (
                <span className="inline-block px-2.5 py-0.5 rounded-full text-xs font-bold bg-black/5 text-gray-600">
                  {currentItem.partOfSpeech}
                </span>
              )}

              {/* แสดงตัวอักษรทีละตัว พร้อมไฮไลต์ */}
              <div className="flex items-center justify-center gap-1 sm:gap-2 flex-wrap min-h-[3rem]">
                {currentItem.word.split('').map((char, idx) => {
                  const isCurrentLetter =
                    currentStep === 'spell-word' && currentLetterIdx === idx;
                  return (
                    <span
                      key={idx}
                      className={`text-3xl sm:text-5xl font-black transition-all duration-150 px-1 ${
                        isCurrentLetter
                          ? `${theme.accentBg} ${theme.accentText} scale-125 rounded-xl shadow-md`
                          : char === ' '
                          ? 'w-3'
                          : 'text-[#2D3142]'
                      }`}
                    >
                      {char}
                    </span>
                  );
                })}
              </div>

              {currentItem.ipa && (
                <p className="font-mono text-xs text-gray-400">
                  {currentItem.ipa}
                </p>
              )}

              {/* แสดงคำแปล (โชว์ตอนสเต็ป show-meaning หรือ wait-next) */}
              <div className="pt-2 border-t border-black/5 min-h-[2.5rem] flex items-center justify-center">
                {(currentStep === 'show-meaning' ||
                  currentStep === 'wait-next' ||
                  playbackMode === 'manual') && (
                  <p className="text-sm sm:text-base font-bold text-[#2D3142] animate-fade-in">
                    {currentItem.meaning}
                  </p>
                )}
              </div>
            </div>

            {/* แถบควบคุม Media Player (Play/Pause, Next, Prev) */}
            <div className="flex items-center justify-center gap-3">
              <button
                type="button"
                onClick={prevWord}
                disabled={currentIndex === 0}
                className={`w-11 h-11 rounded-2xl border flex items-center justify-center transition-colors ${
                  currentIndex === 0
                    ? 'opacity-30 cursor-not-allowed border-gray-200'
                    : darkMode
                    ? 'border-[#E3D7BE] hover:bg-[#F2E8D5]'
                    : 'border-gray-200 hover:bg-gray-100'
                }`}
                title="คำก่อนหน้า"
              >
                ⏮️
              </button>

              <button
                type="button"
                onClick={isPlaying ? pause : start}
                className={`w-14 h-14 rounded-2xl font-bold flex items-center justify-center text-white text-lg shadow-md transition-opacity hover:opacity-90 ${playButtonColor}`}
              >
                {isPlaying ? '⏸️' : '▶️'}
              </button>

              <button
                type="button"
                onClick={nextWord}
                disabled={currentIndex + 1 >= activeWords.length}
                className={`w-11 h-11 rounded-2xl border flex items-center justify-center transition-colors ${
                  currentIndex + 1 >= activeWords.length
                    ? 'opacity-30 cursor-not-allowed border-gray-200'
                    : darkMode
                    ? 'border-[#E3D7BE] hover:bg-[#F2E8D5]'
                    : 'border-gray-200 hover:bg-gray-100'
                }`}
                title="คำถัดไป"
              >
                ⏭️
              </button>
            </div>
          </>
        ) : (
          <p className="text-center py-12 text-sm text-gray-400">
            ยังไม่มีคำศัพท์ใน Deck กรุณากดปุ่ม จัดการคำศัพท์
          </p>
        )}
      </section>

      {/* พาแนลเลือกข้ามคำด่วน (Quick Jump Bar) */}
      {activeWords.length > 1 && (
        <div className={`p-4 rounded-2xl border space-y-2 ${surface}`}>
          <p className="text-xs font-bold text-gray-400">เลือกคำข้ามไปฟัง:</p>
          <div className="flex flex-wrap gap-1.5 max-h-32 overflow-y-auto">
            {activeWords.map((w, idx) => {
              const isCurrent = idx === currentIndex;
              return (
                <button
                  key={w.id}
                  type="button"
                  onClick={() => jumpTo(idx)}
                  className={`px-3 py-1 rounded-xl text-xs font-semibold transition-all ${
                    isCurrent
                      ? `${playButtonColor} text-white shadow-sm`
                      : darkMode
                      ? 'bg-[#F4EDE0] hover:bg-[#E3D7BE]'
                      : 'bg-gray-100 hover:bg-gray-200'
                  }`}
                >
                  {w.word}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* หน้าต่าง Modal จัดการคำศัพท์ (Deck Builder) */}
      <DeckBuilderModal
        isOpen={isDeckBuilderOpen}
        onClose={() => setIsDeckBuilderOpen(false)}
        availableWords={words}
        selectedWordIds={selectedWordIds}
        onSelectWord={handleSelectWord}
        onToggleAll={handleToggleAll}
        darkMode={darkMode}
        theme={theme}
      />
    </div>
  );
}
