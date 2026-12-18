// services/vocabService.ts
export interface WordFamilyItem {
  word: string;
  partOfSpeech: string;
  meaning: string;
}

export interface Word {
  id: string;
  word: string;
  ipa: string;
  partOfSpeech: string;
  meaning: string;
  example?: string;
  wordFamily?: WordFamilyItem[];
  status?: 'new' | 'learning' | 'mastered';
}

// ตัวอย่างคลังคำเริ่มต้น (สามารถเพิ่มให้ครบ 50 คำหรือเชื่อม Supabase ต่อได้เลย)
export const INITIAL_WORDS: Word[] = [
  {
    id: '1',
    word: 'accommodate',
    ipa: '/əˈkɒm.ə.deɪt/',
    partOfSpeech: 'v.',
    meaning: 'รองรับ, จัดหาที่พักให้, ปรับให้เข้ากับ',
    example: 'The hotel can accommodate up to 300 guests.',
    wordFamily: [
      { word: 'accommodation', partOfSpeech: 'n.', meaning: 'ที่พัก' },
      { word: 'accommodating', partOfSpeech: 'adj.', meaning: 'เอื้อเฟื้อ, ยืดหยุ่น' },
    ],
    status: 'new',
  },
  {
    id: '2',
    word: 'efficient',
    ipa: '/ɪˈfɪʃ.ənt/',
    partOfSpeech: 'adj.',
    meaning: 'มีประสิทธิภาพ',
    example: 'This workflow is much more efficient than the old one.',
    wordFamily: [
      { word: 'efficiency', partOfSpeech: 'n.', meaning: 'ประสิทธิภาพ' },
      { word: 'efficiently', partOfSpeech: 'adv.', meaning: 'อย่างมีประสิทธิภาพ' },
    ],
    status: 'new',
  },
  {
    id: '3',
    word: 'negotiate',
    ipa: '/nɪˈɡəʊ.ʃi.eɪt/',
    partOfSpeech: 'v.',
    meaning: 'เจรจาต่อรอง',
    example: 'We need to negotiate the contract terms before signing.',
    wordFamily: [
      { word: 'negotiation', partOfSpeech: 'n.', meaning: 'การเจรจา' },
      { word: 'negotiable', partOfSpeech: 'adj.', meaning: 'ต่อรองได้' },
    ],
    status: 'new',
  },
];

// Fisher-Yates Shuffle สำหรับสุ่มลำดับคำถามจริง
export function shuffleArray<T>(items: T[]): T[] {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

export const vocabService = {
  getWords(): Word[] {
    return INITIAL_WORDS;
  },
  getQuizDeck(words: Word[]): Word[] {
    return shuffleArray(words);
  },
};
