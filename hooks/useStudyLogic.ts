// hooks/useStudyLogic.ts
import { useState, useMemo, useEffect } from 'react';
import { vocabService, type Word } from '../services/vocabService';

const STATUS_KEY = 'me-mates-word-status';
const CUSTOM_WORDS_KEY = 'me-mates-custom-words';

type StatusMap = Record<string, Word['status']>;

function loadSavedStatus(): StatusMap {
  try {
    const raw = localStorage.getItem(STATUS_KEY);
    return raw ? (JSON.parse(raw) as StatusMap) : {};
  } catch {
    return {};
  }
}

function loadCustomWords(): Word[] {
  try {
    const raw = localStorage.getItem(CUSTOM_WORDS_KEY);
    return raw ? (JSON.parse(raw) as Word[]) : [];
  } catch {
    return {};
  }
}

export function useStudyLogic() {
  const [statusMap, setStatusMap] = useState<StatusMap>(() => loadSavedStatus());
  const [customWords, setCustomWords] = useState<Word[]>(() => {
    const loaded = loadCustomWords();
    return Array.isArray(loaded) ? loaded : [];
  });

  useEffect(() => {
    try {
      localStorage.setItem(STATUS_KEY, JSON.stringify(statusMap));
    } catch {
      // ข้ามหากบันทึกไม่ได้
    }
  }, [statusMap]);

  useEffect(() => {
    try {
      localStorage.setItem(CUSTOM_WORDS_KEY, JSON.stringify(customWords));
    } catch {
      // ข้ามหากบันทึกไม่ได้
    }
  }, [customWords]);

  const words = useMemo<Word[]>(() => {
    const merged = [...customWords, ...vocabService.getWords()];
    return merged.map((w) => ({
      ...w,
      status: statusMap[w.id] ?? w.status,
    }));
  }, [customWords, statusMap]);

  const updateWordStatus = (id: string, status: Word['status']) => {
    setStatusMap((prev) => ({
      ...prev,
      [id]: status,
    }));
  };

  const markMastered = (id: string) => updateWordStatus(id, 'mastered');
  const markLearning = (id: string) => updateWordStatus(id, 'learning');

  const addCustomWord = (newWord: Omit<Word, 'id' | 'status'>) => {
    const wordObj: Word = {
      ...newWord,
      id: `custom-${Date.now()}`,
      status: 'new',
    };
    setCustomWords((prev) => [wordObj, ...prev]);
  };

  const deleteCustomWord = (id: string) => {
    setCustomWords((prev) => prev.filter((w) => w.id !== id));
  };

  const resetProgress = () => setStatusMap({});

  const quizDeck = useMemo(() => vocabService.getQuizDeck(words), [words.length]);

  return {
    words,
    quizDeck,
    markMastered,
    markLearning,
    addCustomWord,
    deleteCustomWord,
    resetProgress,
  };
}
