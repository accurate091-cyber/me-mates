import set1 from './toeicWords.json';
import set2 from './toeicWords2.json';
import set3 from './toeicWords3.json';
import set4 from './toeicWords4.json';
import set5 from './toeicWords5.json';
import set6 from './toeicWords6.json';

export interface ToeicWordItem {
  id: string;
  word: string;
  partOfSpeech: string;
  ipa: string;
  meaning: string;
  example?: string;
  wordFamily?: string[];
}

const rawWords: ToeicWordItem[] = [
  ...(set1 as ToeicWordItem[]),
  ...(set2 as ToeicWordItem[]),
  ...(set3 as ToeicWordItem[]),
  ...(set4 as ToeicWordItem[]),
  ...(set5 as ToeicWordItem[]),
  ...(set6 as ToeicWordItem[]),
];

const seenWords = new Set<string>();
const seenIds = new Set<string>();

export const allToeicWords: ToeicWordItem[] = rawWords.filter((item) => {
  const key = String(item.word || '').trim().toLowerCase();
  const id = String(item.id || '').trim();
  if (!key || seenWords.has(key) || (id && seenIds.has(id))) {
    return false;
  }
  seenWords.add(key);
  if (id) seenIds.add(id);
  return true;
});
