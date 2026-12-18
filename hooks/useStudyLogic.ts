// hooks/useStudyLogic.ts
import { useState, useMemo, useEffect } from 'react';
import { vocabService, type Word } from '../services/vocabService';

const STORAGE_KEY = 'me-mates-word-status';

type StatusMap = Record<string, Word['status']>;

function loadSavedStatus(): StatusMap {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as StatusMap) : {};
  } catch {
    return {};
  }
}

export function useStudyLogic() {
  const [statusMap, setStatusMap] = useState<StatusMap>(() => loadSavedStatus());

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(statusMap));
    } catch {
      // ข้ามหากเบราว์เซอร์ปิดการใช้ localStorage
    }
  }, [statusMap]);

  const words = useMemo<Word[]>(() => {
    return vocabService.getWords().map((w) => ({
      ...w,
      status: statusMap[w.id] ?? w.status,
    }));
  }, [statusMap]);

  const updateWordStatus = (id: string, status: Word['status']) => {
    setStatusMap((prev) => ({
      ...prev,
      [id]: status,
    }));
  };

  const markMastered = (id: string) => updateWordStatus(id, 'mastered');
  const markLearning = (id: string) => updateWordStatus(id, 'learning');

  const resetProgress = () => setStatusMap({});

  const quizDeck = useMemo(() => vocabService.getQuizDeck(words), [words.length]);

  return {
    words,
    quizDeck,
    markMastered,
    markLearning,
    resetProgress,
  };
}
