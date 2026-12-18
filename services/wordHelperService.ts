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

function guessWordFamily(rawWord: string, pos: string): string[] {
  const w = rawWord.trim().toLowerCase();
  if (!w || w.includes(' ')) return [];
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
          const firstMeaning = entry.meanings?.[0];
          if (firstMeaning) {
            partOfSpeech = mapPartOfSpeech(firstMeaning.partOfSpeech);
            const firstDef = firstMeaning.definitions?.[0];
            englishDef = firstDef?.definition || '';
            example =
              firstDef?.example ||
              firstMeaning.definitions?.find((d: { example?: string }) => d.example)
                ?.example ||
              '';
          }
        }
      }
    } catch {
      // หากเชื่อมต่อ Dictionary API ไม่ได้ จะข้ามไปใช้ค่าเริ่มต้น
    }

    // 2. ช่วยแปลความหมายเป็นภาษาไทยเบื้องต้น
    let meaning = englishDef;
    try {
      const trRes = await fetch(
        `https://api.mymemory.translated.net/get?q=${encodeURIComponent(cleanWord)}&langpair=en|th`
      );
      if (trRes.ok) {
        const trData = await trRes.json();
        const translated = trData?.responseData?.translatedText;
        if (translated && translated.toLowerCase() !== cleanWord) {
          meaning = translated;
        }
      }
    } catch {
      // ข้ามหากแปลไม่ได้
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
