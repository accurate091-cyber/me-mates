// services/vocabService.ts
import rawWords from '../data/toeicWords.json';

export interface Word {
  id: string;
  word: string;
  partOfSpeech: string;
  ipa: string;
  meaning: string;
  example?: string;
  wordFamily?: string[];
  status: 'new' | 'learning' | 'mastered';
}

export interface QuizQuestion {
  id: string;
  word: string;
  correctMeaning: string;
  options: string[];
}

const TOEIC_WORDS: Word[] = rawWords.map((item) => ({
  ...item,
  status: 'new',
}));

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export const vocabService = {
  getWords(): Word[] {
    return TOEIC_WORDS;
  },

  getQuizDeck(words: Word[]): QuizQuestion[] {
    return shuffle(words).map((target) => {
      const distractors = shuffle(
        words.filter((w) => w.id !== target.id).map((w) => w.meaning)
      ).slice(0, 3);

      return {
        id: target.id,
        word: target.word,
        correctMeaning: target.meaning,
        options: shuffle([target.meaning, ...distractors]),
      };
    });
  },
};
