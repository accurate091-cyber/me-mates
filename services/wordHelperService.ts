// services/wordHelperService.ts
export interface AutoFillResult {
  partOfSpeech: string;
  ipa: string;
  meaning: string;
  example: string;
  wordFamily: string[];
}

function mapPartOfSpeech(pos?: string): string {
  const map: Record<string, string> = {
    noun: 'n.',
    verb: 'v.',
    adjective: 'adj.',
    adverb: 'adv.',
    preposition: 'prep.',
    conjunction: 'conj.',
    pronoun: 'pron.',
  };
  return map[(pos || '').toLowerCase()] || 'n.';
}

async function translateToThai(text: string): Promise<string> {
  const clean = text.trim();
  if (!clean) return '';

  // 1. ตัวแปลหลัก (เร็วและแปลภาษาไทยได้แม่นกว่า)
  try {
    const res = await fetch(
      `https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=th&dt=t&q=${encodeURIComponent(clean)}`
    );
    if (res.ok) {
      const data = await res.json();
      const translated = Array.isArray(data?.[0])
        ? data[0].map((part: [string]) => part?.[0] || '').join('').trim()
        : '';
      if (translated && translated.toLowerCase() !== clean.toLowerCase()) {
        return translated;
      }
    }
  } catch {
    // ข้ามไปใช้ตัวสำรอง
  }

  // 2. ตัวแปลสำรอง (MyMemory)
  try {
    const trRes = await fetch(
      `https://api.mymemory.translated.net/get?q=${encodeURIComponent(clean)}&langpair=en|th`
    );
    if (trRes.ok) {
      const trData = await trRes.json();
      const translated = trData?.responseData?.translatedText?.trim() || '';
      if (translated && translated.toLowerCase() !== clean.toLowerCase()) {
        return translated;
      }
    }
  } catch {
    // ข้ามหากแปลไม่ได้
  }

  return '';
}

function guessWordFamily(rawWord: string, pos: string): string[] {
  const w = rawWord.trim().toLowerCase();
  if (!w || w.includes(' ')) return [];

  // ตัวอย่างคำที่เจอบ่อย
  const commonFamilies: Record<string, string[]> = {
    love: ['lovely (adj.)', 'lover (n.)', 'loving (adj.)'],
    happy: ['happiness (n.)', 'happily (adv.)', 'unhappy (adj.)'],
    work: ['worker (n.)', 'working (adj.)'],
    help: ['helpful (adj.)', 'helpless (adj.)', 'helper (n.)'],
    care: ['careful (adj.)', 'careless (adj.)', 'caring (adj.)'],
    use: ['useful (adj.)', 'useless (adj.)', 'user (n.)'],
    hope: ['hopeful (adj.)', 'hopeless (adj.)'],
    success: ['succeed (v.)', 'successful (adj.)', 'successfully (adv.)'],
    beauty: ['beautiful (adj.)', 'beautifully (adv.)'],
    friend: ['friendly (adj.)', 'friendship (n.)'],
  };

  if (commonFamilies[w]) return commonFamilies[w];

  const results = new Set<string>();
  if (w.endsWith('ate')) {
    results.add(`${w.slice(0, -1)}ion (n.)`);
    results.add(`${w}d (adj.)`);
  } else if (w.endsWith('ize') || w.endsWith('ise')) {
    results.add(`${w.slice(0, -1)}ation (n.)`);
  } else if (w.endsWith('fy')) {
    results.add(`${w.slice(0, -1)}ication (n.)`);
  } else if (w.endsWith('tion') || w.endsWith('sion')) {
    results.add(`${w}al (adj.)`);
  } else if (w.endsWith('ment')) {
    results.add(`${w.slice(0, -4)} (v.)`);
  } else if (w.endsWith('ent') || w.endsWith('ant')) {
    results.add(`${w.slice(0, -1)}ce (n.)`);
    results.add(`${w}ly (adv.)`);
  } else if (w.endsWith('able') || w.endsWith('ible')) {
    results.add(`${w.slice(0, -2)}ility (n.)`);
    results.add(`${w.slice(0, -1)}y (adv.)`);
  } else if (pos === 'v.') {
    results.add(`${w}er (n.)`);
    results.add(`${w}ment (n.)`);
  } else if (pos === 'adj.') {
    results.add(`${w}ly (adv.)`);
    results.add(`${w}ness (n.)`);
  }

  return Array.from(results).slice(0, 3);
}

export const wordHelperService = {
  async autoFill(word: string): Promise<AutoFillResult> {
    const cleanWord = word.trim().toLowerCase();
    let partOfSpeech = 'n.';
    let ipa = '';
    let example = '';
    let englishDef = '';

    // 1. ดึงข้อมูล IPA, ประเภทคำ และตัวอย่างประโยค
    try {
      const res = await fetch(
        `https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(cleanWord)}`
      );
      if (res.ok) {
        const data = await res.json();
        const entry = data?.[0];
        if (entry) {
          ipa =
            entry.phonetic ||
            entry.phonetics?.find((p: { text?: string }) => p.text)?.text ||
            '';

          const meanings = Array.isArray(entry.meanings) ? entry.meanings : [];
          if (meanings.length > 0) {
            partOfSpeech = mapPartOfSpeech(meanings[0]?.partOfSpeech);
            englishDef = meanings[0]?.definitions?.[0]?.definition || '';

            // หาตัวอย่างประโยคจากทุกหมวดความหมาย
            for (const m of meanings) {
              const foundEx = m?.definitions?.find(
                (d: { example?: string }) => d?.example
              )?.example;
              if (foundEx) {
                example = foundEx;
                break;
              }
            }
          }
        }
      }
    } catch {
      // ข้ามหากเชื่อมต่อ Dictionary API ไม่ได้
    }

    // 2. แปลเป็นภาษาไทย
    const thaiMeaning = await translateToThai(cleanWord);
    const meaning = thaiMeaning || englishDef;

    // 3. หากไม่มีตัวอย่างประโยคจาก API ให้สร้างประโยคสั้น ๆ อัตโนมัติ
    if (!example) {
      if (partOfSpeech === 'v.') {
        example = `I try to ${cleanWord} every day.`;
      } else if (partOfSpeech === 'adj.') {
        example = `This idea is very ${cleanWord}.`;
      } else {
        example = `We learned the word "${cleanWord}" today.`;
      }
    }

    return {
      partOfSpeech,
      ipa,
      meaning,
      example,
      wordFamily: guessWordFamily(cleanWord, partOfSpeech),
    };
  },
};
