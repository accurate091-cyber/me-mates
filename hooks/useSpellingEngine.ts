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

type AudioServiceWithControls = typeof audioService & {
  stop?: () => void;
  speak?: (text: string, options?: { lang?: string; rate?: number }) => Promise<boolean>;
};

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
  const synthRef = useRef<SpeechSynthesis | null>(
    typeof window !== 'undefined' ? window.speechSynthesis : null
  );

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

      const svc = audioService as AudioServiceWithControls;
      svc.stop?.();

      if (synthRef.current) {
        synthRef.current.cancel();
      }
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
      if (!text.trim() || runIdRef.current !== runId) return false;

      const rate = options.rate ?? 0.9;
      const svc = audioService as AudioServiceWithControls;

      // พยายามใช้ audioService (Azure TTS) ก่อน ถ้าไม่มีหรือคืน false ค่อย fallback เป็น speechSynthesis
      if (typeof svc.speak === 'function') {
        try {
          const playedByService = await svc.speak(text, {
            lang: options.lang,
            rate,
          });
          if (runIdRef.current !== runId) return false;
          if (playedByService) return true;
        } catch {
          if (runIdRef.current !== runId) return false;
        }
      }

      if (!synthRef.current || typeof SpeechSynthesisUtterance === 'undefined') {
        return false;
      }

      synthRef.current.cancel();

      return new Promise<boolean>((resolve) => {
        if (runIdRef.current !== runId) {
          resolve(false);
          return;
        }

        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = options.lang;
        utterance.rate = rate;

        let settled = false;
        const finish = () => {
          if (settled) return;
          settled = true;
          resolve(runIdRef.current === runId);
        };

        utterance.onend = finish;
        utterance.onerror = finish;

        try {
          synthRef.current?.speak(utterance);
        } catch {
          finish();
        }
      });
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
          const ok = await speakText(char, runId, { lang, rate: 0.85 });
          if (!ok || runIdRef.current !== runId) return false;
          const stillActive = await waitMs(150, runId);
          if (!stillActive) return false;
        }
      }
      setCurrentLetterIdx(-1);
      return runIdRef.current === runId;
    },
    [speakText, waitMs]
  );

  // ตัดรอบเก่าทันทีเมื่อเปลี่ยนโหมดระหว่างเล่น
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
    const voice = audioService.getVoice();
    const englishLang = voice?.locale || 'en-US';

    let disposed = false;

    const runSequence = async () => {
      setCurrentStep('speak-word');
      if (!(await speakText(currentItem.word, runId, { lang: englishLang, rate: 0.9 }))) return;
      if (disposed || runIdRef.current !== runId) return;

      setCurrentStep('spell-word');
      if (!(await spellWordCharByChar(currentItem.word, englishLang, runId))) return;
      if (disposed || runIdRef.current !== runId) return;

      setCurrentStep('repeat-word');
      if (!(await speakText(currentItem.word, runId, { lang: englishLang, rate: 0.95 }))) return;
      if (disposed || runIdRef.current !== runId) return;

      setCurrentStep('show-meaning');
      if (currentItem.meaning) {
        if (!(await speakText(currentItem.meaning, runId, { lang: 'th-TH', rate: 0.95 }))) return;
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

  // หยุดทุกอย่างเมื่อออกจากหน้า Spelling Studio แน่ๆ
  useEffect(() => {
    return () => {
      stopAllSpeech(true);
    };
  }, [stopAllSpeech]);

  const start = useCallback(() => {
    stopAllSpeech(true);
    setCurrentIndex(0);
    setIsPlaying(true);
  }, [stopAllSpeech]);

  const pause = useCallback(() => {
    stopAllSpeech(true);
    setIsPlaying(false);
  }, [stopAllSpeech]);

  const resume = useCallback(() => {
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
