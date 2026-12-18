// types/game.ts
import type { HomeWordItem } from '../components/home/WordOfDayCard';

export type AngelGameId =
  | 'halo-cloze'
  | 'seraph-pick'
  | 'wing-morph'
  | 'chime-decode'
  | 'feather-link'
  | 'glyph-forge';

export interface AngelGameMeta {
  id: AngelGameId;
  title: string;
  tagline: string;
  modeLabel: string;
}

export const ANGEL_GAMES: AngelGameMeta[] = [
  { id: 'halo-cloze', title: 'Halo Cloze', tagline: 'เติมคำให้ครบวงแสง', modeLabel: 'Choice เติมคำ' },
  { id: 'seraph-pick', title: 'Seraph Pick', tagline: 'เลือกคำให้ตรงความหมาย', modeLabel: 'Choice 4 ตัวเลือก' },
  { id: 'wing-morph', title: 'Wing Morph', tagline: 'แปลงร่างคำให้ถูกชนิด', modeLabel: 'ชนิดคำ' },
  { id: 'chime-decode', title: 'Chime Decode', tagline: 'ถอดเสียงระฆัง & IPA', modeLabel: 'ฟัง & IPA' },
  { id: 'feather-link', title: 'Feather Link', tagline: 'เชื่อมคู่คำให้ลงตัว', modeLabel: 'จับคู่' },
  { id: 'glyph-forge', title: 'Glyph Forge', tagline: 'สลักตัวอักษรให้เป๊ะ', modeLabel: 'สะกดคำ' },
];

export interface QuizQuestionItem {
  id: string;
  word: string;
  meaning: string;
  partOfSpeech?: string;
  ipa?: string;
  example?: string;
  wordFamily?: string[];
  options?: string[];
  answer: string;
  sourceStatus?: HomeWordItem['status'];
}

export interface GameRoundResult {
  gameId: AngelGameId;
  correctCount: number;
  totalCount: number;
  missedWords: HomeWordItem[];
}
