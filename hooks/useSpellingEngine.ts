import { useState, useEffect, useRef, useCallback } from 'react';
import { audioService } from '../services/audioService';

export interface SpellingWord {
  word: string;
  ipa?: string;
  meaning: string;
  partOfSpeech?: string;
}

export type PlaybackMode = 'manual' | 'auto';
export type SpellingStep =
  | 'idle'
  | 'speak-word'
  | 'spell-word'
  | 'repeat-word'
  | 'show-meaning'
  | 'wait-next';

interface UseSpellingEngineParams {
  words: SpellingWord[];
  playbackMode: PlaybackMode;
  autoNextDelayMs?: number;
  onLoopComplete?: () => void;
}

const SPELL_LETTER_RATE = 1.05;
const SPELL_LETTER_GAP_MS = 70;
const MEANING_TH_RATE = 0.82;

export function useSpellingEngine({
  words,
  playbackMode,
  autoNextDelayMs = 1000,
  onLoopComplete,
}: UseSpellingEngineParams) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [currentStep, setCurrentStep] = useState<SpellingStep>('idle');
  const [currentLetterIdx, setCurrentLetterIdx] = useState<number>(-1);
  const [isPlaying, setIsPlaying] = useState(false);

  const timeoutRef = useRef<number | null>(null);
  const runIdRef = useRef<number>(0);

  const clearTimer = useCallback(() => {
    if (timeoutRef.current !== null) {
      window.clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
  }, []);

  const stopAllSpeech = useCallback(
    (invalidateRun = true) => {
      if (invalidateRun) {
        runIdRef.current += 1;
      }
      clearTimer();
      audioService.stop();
      setCurrentLetterIdx(-1);
    },
    [clearTimer]
  );

  const waitMs = useCallback(
    (ms: number, runId: number): Promise<boolean> =>
      new Promise((resolve) => {
        clearTimer();
        timeoutRef.current = window.setTimeout(() => {
          timeoutRef.current = null;
          resolve(runIdRef.current === runId);
        }, ms);
      }),
    [clearTimer]
  );

  const speakText = useCallback(
    async (
      text: string,
      runId: number,
      options: { lang: string; rate?: number }
    ): Promise<boolean> => {
      const trimmed = text.trim();
      if (!trimmed || runIdRef.current !== runId) return false;

      try {
        await audioService.speakWord(trimmed, {
          lang: options.lang,
          rate: options.rate ?? 0.9,
        });
        return runIdRef.current === runId;
      } catch {
        return false;
      }
    },
    []
  );

  const spellWordCharByChar = useCallback(
    async (word: string, lang: string, runId: number): Promise<boolean> => {
      const cleanWord = word.trim().toLowerCase();
      for (let i = 0; i < cleanWord.length; i++) {
        if (runIdRef.current !== runId) return false;
        const char = cleanWord[i];
        if (/[a-z0-9]/.test(char)) {
          setCurrentLetterIdx(i);
          const ok = await speakText(char, runId, { lang, rate: SPELL_LETTER_RATE });
          if (!ok || runIdRef.current !== runId) return false;
          const stillActive = await waitMs(SPELL_LETTER_GAP_MS, runId);
          if (!stillActive) return false;
        }
      }
      setCurrentLetterIdx(-1);
      return runIdRef.current === runId;
    },
    [speakText, waitMs]
  );

  // ตัดรอบเก่าทันทีเมื่อสลับโหมดระหว่างเล่น
  useEffect(() => {
    stopAllSpeech(true);
    if (isPlaying && playbackMode === 'manual') {
      setIsPlaying(false);
      setCurrentStep('wait-next');
    }
  }, [playbackMode]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (!isPlaying) return;
    if (!words || words.length === 0) return;
    if (currentIndex < 0 || currentIndex >= words.length) return;

    const runId = ++runIdRef.current;
    const currentItem = words[currentIndex];
    const voiceOption = audioService.getVoiceOption();
    const englishLang = voiceOption.locale || 'en-GB';

    let disposed = false;

    const runSequence = async () => {
      setCurrentStep('speak-word');
      if (!(await speakText(currentItem.word, runId, { lang: englishLang, rate: 0.95 }))) return;
      if (disposed || runIdRef.current !== runId) return;

      setCurrentStep('spell-word');
      if (!(await spellWordCharByChar(currentItem.word, englishLang, runId))) return;
      if (disposed || runIdRef.current !== runId) return;

      setCurrentStep('repeat-word');
      if (!(await speakText(currentItem.word, runId, { lang: englishLang, rate: 1.0 }))) return;
      if (disposed || runIdRef.current !== runId) return;

      setCurrentStep('show-meaning');
      if (currentItem.meaning) {
        if (!(await speakText(currentItem.meaning, runId, { lang: 'th-TH', rate: MEANING_TH_RATE }))) return;
        if (disposed || runIdRef.current !== runId) return;
      }

      setCurrentStep('wait-next');

      if (playbackMode === 'auto') {
        const stillActive = await waitMs(autoNextDelayMs, runId);
        if (!stillActive || disposed || runIdRef.current !== runId) return;

        if (currentIndex + 1 < words.length) {
          setCurrentIndex((prev) => prev + 1);
        } else {
          setIsPlaying(false);
          setCurrentStep('idle');
          onLoopComplete?.();
        }
      } else {
        setIsPlaying(false);
      }
    };

    runSequence();

    return () => {
      disposed = true;
      stopAllSpeech(true);
    };
  }, [
    isPlaying,
    currentIndex,
    playbackMode,
    words,
    autoNextDelayMs,
    onLoopComplete,
    speakText,
    spellWordCharByChar,
    waitMs,
    stopAllSpeech,
  ]);

  // หยุดเสียงทันทีเมื่อออกจากหน้า
  useEffect(() => {
    return () => {
      stopAllSpeech(true);
    };
  }, [stopAllSpeech]);

  const start = useCallback(() => {
    audioService.unlock();
    stopAllSpeech(true);
    setCurrentIndex(0);
    setIsPlaying(true);
  }, [stopAllSpeech]);

  const pause = useCallback(() => {
    stopAllSpeech(true);
    setIsPlaying(false);
  }, [stopAllSpeech]);

  const resume = useCallback(() => {
    audioService.unlock();
    stopAllSpeech(true);
    setIsPlaying(true);
  }, [stopAllSpeech]);

  const nextWord = useCallback(() => {
    stopAllSpeech(true);
    if (currentIndex + 1 < words.length) {
      setCurrentIndex((prev) => prev + 1);
      if (playbackMode === 'auto') {
        setIsPlaying(true);
      } else {
        setIsPlaying(false);
        setCurrentStep('wait-next');
      }
    } else {
      setIsPlaying(false);
      setCurrentStep('idle');
      onLoopComplete?.();
    }
  }, [currentIndex, words.length, playbackMode, onLoopComplete, stopAllSpeech]);

  const prevWord = useCallback(() => {
    stopAllSpeech(true);
    if (currentIndex > 0) {
      setCurrentIndex((prev) => prev - 1);
      if (playbackMode === 'auto') {
        setIsPlaying(true);
      } else {
        setIsPlaying(false);
        setCurrentStep('wait-next');
      }
    }
  }, [currentIndex, playbackMode, stopAllSpeech]);

  const jumpTo = useCallback(
    (index: number) => {
      stopAllSpeech(true);
      if (index >= 0 && index < words.length) {
        setCurrentIndex(index);
        if (playbackMode === 'auto') {
          setIsPlaying(true);
        } else {
          setIsPlaying(false);
          setCurrentStep('wait-next');
        }
      }
    },
    [words.length, playbackMode, stopAllSpeech]
  );

  return {
    currentIndex,
    currentStep,
    currentLetterIdx,
    isPlaying,
    currentItem: words[currentIndex] || null,
    start,
    pause,
    resume,
    nextWord,
    prevWord,
    jumpTo,
  };
}
