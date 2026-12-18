// services/gameDeckService.ts
import type { HomeWordItem } from '../components/home/WordOfDayCard';
import type { AngelGameId, QuizQuestionItem } from '../types/game';

export interface BuildGameDeckOptions {
  count?: number;
  seed?: number;
}

function createSeededRandom(seed: number): () => number {
  let state = (seed % 2147483647) || 1;
  if (state <= 0) state += 2147483646;
  return () => {
    state = (state * 16807) % 2147483647;
    return (state - 1) / 2147483646;
  };
}

function shuffleWithSeed<T>(items: T[], seed: number): T[] {
  const copy = [...items];
  const rand = createSeededRandom(seed);
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rand() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function normalizePos(pos?: string): string {
  return (pos || '').trim().toLowerCase().replace(/\.$/, '');
}

function prioritizeWords(words: HomeWordItem[], seed: number): HomeWordItem[] {
  const valid = words.filter((w) => w.word.trim() && w.meaning.trim());
  const mastered = shuffleWithSeed(
    valid.filter((w) => w.status === 'mastered'),
    seed + 11
  );
  const learning = shuffleWithSeed(
    valid.filter((w) => w.status === 'learning'),
    seed + 23
  );
  const others = shuffleWithSeed(
    valid.filter((w) => w.status !== 'mastered' && w.status !== 'learning'),
    seed + 37
  );

  return [...mastered, ...learning, ...others];
}

function buildSmartDistractors(
  target: HomeWordItem,
  pool: HomeWordItem[],
  selector: (item: HomeWordItem) => string,
  count: number,
  seed: number
): string[] {
  const targetAnswer = selector(target).trim().toLowerCase();
  const targetPos = normalizePos(target.partOfSpeech);

  const samePos = pool.filter(
    (item) =>
      item.id !== target.id &&
      targetPos &&
      normalizePos(item.partOfSpeech) === targetPos &&
      selector(item).trim().toLowerCase() !== targetAnswer
  );

  const fallback = pool.filter(
    (item) =>
      item.id !== target.id &&
      selector(item).trim().toLowerCase() !== targetAnswer
  );

  const picked = new Set<string>();
  const result: string[] = [];

  for (const candidate of [...shuffleWithSeed(samePos, seed + 5), ...shuffleWithSeed(fallback, seed + 9)]) {
    const value = selector(candidate).trim();
    const key = value.toLowerCase();
    if (!value || key === targetAnswer || picked.has(key)) continue;
    picked.add(key);
    result.push(value);
    if (result.length >= count) break;
  }

  return result;
}

function maskWordInExample(word: string, example?: string): string {
  const cleanWord = word.trim();
  if (!example || !example.trim()) {
    return `Please choose the best word to complete this context: "___" (${cleanWord.length} letters).`;
  }

  const escaped = cleanWord.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const wordRegex = new RegExp(`\\b${escaped}\\b`, 'i');
  if (wordRegex.test(example)) {
    return example.replace(wordRegex, '_____');
  }

  return `${example} — Fill in: _____`;
}

function buildMorphOptions(
  target: HomeWordItem,
  pool: HomeWordItem[],
  seed: number
): { options: string[]; answer: string } {
  const baseWord = target.word.trim();
  const distractors = buildSmartDistractors(
    target,
    pool,
    (item) => item.word,
    3,
    seed + 31
  );

  const options = shuffleWithSeed([baseWord, ...distractors], seed + 41);
  return { options, answer: baseWord };
}

export function buildGameDeck(
  words: HomeWordItem[],
  gameId: AngelGameId,
  options: BuildGameDeckOptions = {}
): QuizQuestionItem[] {
  const count = options.count ?? 10;
  const seed = options.seed ?? 1;

  const prioritized = prioritizeWords(words, seed).slice(0, count);

  return prioritized.map((item, index) => {
    const itemSeed = seed * 101 + index * 17;

    if (gameId === 'seraph-pick') {
      const distractors = buildSmartDistractors(
        item,
        words,
        (w) => w.meaning,
        3,
        itemSeed
      );
      return {
        id: `${gameId}-${item.id}-${index}`,
        word: item.word,
        meaning: item.meaning,
        partOfSpeech: item.partOfSpeech,
        ipa: item.ipa,
        example: item.example,
        options: shuffleWithSeed([item.meaning, ...distractors], itemSeed + 7),
        answer: item.meaning,
        sourceStatus: item.status,
      };
    }

    if (gameId === 'halo-cloze') {
      const distractors = buildSmartDistractors(
        item,
        words,
        (w) => w.word,
        3,
        itemSeed
      );
      return {
        id: `${gameId}-${item.id}-${index}`,
        word: item.word,
        meaning: item.meaning,
        partOfSpeech: item.partOfSpeech,
        ipa: item.ipa,
        example: maskWordInExample(item.word, item.example),
        options: shuffleWithSeed([item.word, ...distractors], itemSeed + 13),
        answer: item.word,
        sourceStatus: item.status,
      };
    }

    if (gameId === 'wing-morph') {
      const morph = buildMorphOptions(item, words, itemSeed);
      return {
        id: `${gameId}-${item.id}-${index}`,
        word: item.word,
        meaning: item.meaning,
        partOfSpeech: item.partOfSpeech,
        ipa: item.ipa,
        example: maskWordInExample(item.word, item.example),
        options: morph.options,
        answer: morph.answer,
        sourceStatus: item.status,
      };
    }

    if (gameId === 'chime-decode') {
      const distractors = buildSmartDistractors(
        item,
        words,
        (w) => w.word,
        3,
        itemSeed
      );
      return {
        id: `${gameId}-${item.id}-${index}`,
        word: item.word,
        meaning: item.meaning,
        partOfSpeech: item.partOfSpeech,
        ipa: item.ipa,
        example: item.example,
        options: shuffleWithSeed([item.word, ...distractors], itemSeed + 19),
        answer: item.word,
        sourceStatus: item.status,
      };
    }

    if (gameId === 'glyph-forge') {
      return {
        id: `${gameId}-${item.id}-${index}`,
        word: item.word,
        meaning: item.meaning,
        partOfSpeech: item.partOfSpeech,
        ipa: item.ipa,
        example: item.example,
        answer: item.word.trim().toLowerCase(),
        sourceStatus: item.status,
      };
    }

    // feather-link: คืนโครงคำถามพื้นฐานไว้ให้ตัวจับคู่ใช้ต่อได้ทันที
    return {
      id: `${gameId}-${item.id}-${index}`,
      word: item.word,
      meaning: item.meaning,
      partOfSpeech: item.partOfSpeech,
      ipa: item.ipa,
      example: item.example,
      answer: item.meaning,
      sourceStatus: item.status,
    };
  });
}

export interface FeatherLinkPair {
  id: string;
  word: string;
  meaning: string;
}

export function buildFeatherLinkPairs(
  words: HomeWordItem[],
  pairCount = 5,
  seed = 1
): FeatherLinkPair[] {
  return prioritizeWords(words, seed)
    .slice(0, pairCount)
    .map((item) => ({
      id: item.id,
      word: item.word,
      meaning: item.meaning,
    }));
}
