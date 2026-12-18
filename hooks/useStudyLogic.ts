// hooks/useStudyLogic.ts
import { useState, useMemo } from 'react';
import { vocabService, type Word } from '../services/vocabService';

export function useStudyLogic() {
  const [words, setWords] = useState<Word[]>(() => vocabService.getWords());

  const updateWordStatus = (id: string, status: Word['status']) => {
    setWords((prev) =>
      prev.map((w) => (w.id === id ? { ...w, status } : w))
    );
  };

  const markMastered = (id: string) => updateWordStatus(id, 'mastered');
  const markLearning = (id: string) => updateWordStatus(id, 'learning');

  const quizDeck = useMemo(() => vocabService.getQuizDeck(words), [words.length]);

  return {
    words,
    quizDeck,
    markMastered,
    markLearning,
  };
}
