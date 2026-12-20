import { useState, useEffect, useRef, useCallback } from 'react';
import { audioService } from '../services/audioService';

export interface SpellingWord {
  word: string;
  ipa?: string;
  meaning: string;
  partOfSpeech?: string;
}

export type PlaybackMode = 'manual' | 'auto';
export type SpellingStep = 'idle' | 'speak-word' | 'spell-word' | 'repeat-word' | 'show-meaning' | 'wait-next';

interface UseSpellingEngineParams {
  words: SpellingWord[];
  playbackMode: PlaybackMode;
  autoNextDelayMs?: number;
  onLoopComplete?: () => void;
}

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
  const synthRef = useRef<SpeechSynthesis | null>(
    typeof window !== 'undefined' ? window.speechSynthesis : null
  );

  const clearTimer = () => {
    if (timeoutRef.current !== null) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
  };

  const stopAllSpeech = useCallback(() => {
    clearTimer();
    if (synthRef.current) {
      synthRef.current.cancel();
    }
  }, []);

  const speakText = useCallback(
    (text: string, rate = 0.9): Promise<void> => {
      stopAllSpeech();
      try {
        const voice = audioService.getVoice();
        return new Promise((resolve) => {
          const utterance = new SpeechSynthesisUtterance(text);
          utterance.lang = voice?.locale || 'en-US';
          utterance.rate = rate;

          utterance.onend = () => reconcileResolve(resolve);
          utterance.onerror = () => reconcileResolve(resolve);

          function reconcileResolve(res: () => void) {
            clearTimer();
            res();
          }

          synthRef.current?.speak(utterance);
        });
      } catch {
        return Promise.resolve();
      }
    },
    [stopAllSpeech]
  );

  const spellWordCharByChar = useCallback(
    async (word: string): Promise<void> => {
      const cleanWord = word.trim().toLowerCase();
      for (let i = 0; i < cleanWord.length; i++) {
        const char = cleanWord[i];
        if (/[a-z0-9]/.test(char)) {
          setCurrentLetterIdx(i);
          await speakText(char, 0.85);
          await new Promise((r) => setTimeout(r, 150));
        }
      }
      setCurrentLetterIdx(-1);
    },
    [speakText]
  );

  const runSequence = useCallback(async () => {
    if (!words || words.length === 0) return;
    if (currentIndex < 0 || currentIndex >= words.length) return;

    const currentItem = words[currentIndex];

    // 1. Speak word
    setCurrentStep('speak-word');
    await speakText(currentItem.word, 0.9);

    // 2. Spell word
    setCurrentStep('spell-word');
    await spellWordCharByChar(currentItem.word);

    // 3. Repeat word
    setCurrentStep('repeat-word');
    await speakText(currentItem.word, 0.95);

    // 4. Show meaning
    setCurrentStep('show-meaning');
    if (currentItem.meaning) {
      await speakText(currentItem.meaning, 0.95);
    }

    // 5. Wait or Advance
    setCurrentStep('wait-next');

    if (playbackMode === 'auto') {
      timeoutRef.current = window.setTimeout(() => {
        if (currentIndex + 1 < words.length) {
          setCurrentIndex((prev) => prev + 1);
        } else {
          setIsPlaying(false);
          setCurrentStep('idle');
          onLoopComplete?.();
        }
      }, autoNextDelayMs);
    } else {
      setIsPlaying(false);
    }
  }, [words, currentIndex, playbackMode, speakText, spellWordCharByChar, autoNextDelayMs, onLoopComplete]);

  useEffect(() => {
    if (isPlaying) {
      runSequence();
    }
    return () => {
      stopAllSpeech();
    };
  }, [isPlaying, currentIndex, runSequence, stopAllSpeech]);

  const start = () => {
    setCurrentIndex(0);
    setIsPlaying(true);
  };

  const pause = () => {
    stopAllSpeech();
    setIsPlaying(false);
  };

  const resume = () => {
    setIsPlaying(true);
  };

  const nextWord = () => {
    stopAllSpeech();
    if (currentIndex + 1 < words.length) {
      setCurrentIndex((prev) => prev + 1);
      if (playbackMode === 'auto') {
        setIsPlaying(true);
      } else {
        setCurrentStep('wait-next');
      }
    } else {
      setIsPlaying(false);
      setCurrentStep('idle');
      onLoopComplete?.();
    }
  };

  const prevWord = () => {
    stopAllSpeech();
    if (currentIndex > 0) {
      setCurrentIndex((prev) => prev - 1);
      if (playbackMode === 'auto') {
        setIsPlaying(true);
      } else {
        setCurrentStep('wait-next');
      }
    }
  };

  const jumpTo = (index: number) => {
    stopAllSpeech();
    if (index >= 0 && index < words.length) {
      setCurrentIndex(index);
      if (playbackMode === 'auto') {
        setIsPlaying(true);
      } else {
        setCurrentStep('wait-next');
      }
    }
  };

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
