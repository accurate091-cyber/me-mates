// services/vocabService.ts
import { allToeicWords as rawWords } from '../data';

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
  ipa?: string;
  partOfSpeech?: string;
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

// คำนวณความคล้ายกันเพื่อคัด "คำที่ชวนสับสน" มาเป็นตัวลวง
function confuseScore(target: Word, candidate: Word): number {
  let score = 0;
  const a = target.word.toLowerCase();
  const b = candidate.word.toLowerCase();

  // ประเภทคำเดียวกัน (n. / v. / adj.) จะหลอกได้เนียนขึ้น
  if (target.partOfSpeech === candidate.partOfSpeech) score += 3;

  // ตัวอักษรขึ้นต้นเหมือนกัน
  if (a.slice(0, 3) === b.slice(0, 3)) score += 5;
  else if (a.slice(0, 2) === b.slice(0, 2)) score += 3;
  else if (a[0] === b[0]) score += 2;

  // คำลงท้ายเหมือนกัน (เช่น -ate, -tion, -ment, -able)
  if (a.length >= 4 && b.length >= 4 && a.slice(-3) === b.slice(-3)) score += 4;
  else if (a.slice(-2) === b.slice(-2)) score += 2;

  // ความยาวคำใกล้เคียงกัน
  if (Math.abs(a.length - b.length) <= 2) score += 1;

  // เพิ่มความสุ่มเล็กน้อยไม่ให้ซ้ำชุดเดิมทุกครั้ง
  score += Math.random() * 1.5;

  return score;
}

export const vocabService = {
  getWords(): Word[] {
    return TOEIC_WORDS;
  },

  getQuizDeck(words: Word[], distractorPool: Word[] = words): QuizQuestion[] {
    return shuffle(words).map((target) => {
      const candidates = distractorPool.filter(
        (w) => w.id !== target.id && w.meaning !== target.meaning
      );

      // เรียงตามความคล้าย แล้วหยิบ 3 คำที่ชวนสับสนที่สุดมาเป็นตัวลวง
      const distractors = candidates
        .map((c) => ({ meaning: c.meaning, score: confuseScore(target, c) }))
        .sort((x, y) => y.score - x.score)
        .slice(0, 3)
        .map((item) => item.meaning);

      return {
        id: target.id,
        word: target.word,
        ipa: target.ipa,
        partOfSpeech: target.partOfSpeech,
        correctMeaning: target.meaning,
        options: shuffle([target.meaning, ...distractors]),
      };
    });
  },
};
