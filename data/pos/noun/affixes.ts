export interface NounAffixItem {
  id: string;
  token: string;
  kind: 'prefix' | 'suffix';
  meaning: string;
  examples: [string, string][]; // [คำ, คำอธิบายสั้น]
}

export const NOUN_AFFIX_ITEMS: NounAffixItem[] = [
  {
    id: 'suf-tion',
    token: '-tion / -sion',
    kind: 'suffix',
    meaning: 'การกระทำ ภาวะ หรือผลลัพธ์',
    examples: [
      ['action', 'act + -ion'],
      ['decision', 'decide → decision'],
      ['permission', 'permit → permission'],
      ['presentation', 'present + -ation'],
    ],
  },
  {
    id: 'suf-ment',
    token: '-ment',
    kind: 'suffix',
    meaning: 'ผลลัพธ์ กระบวนการ หรือระบบ',
    examples: [
      ['deployment', 'deploy + -ment'],
      ['agreement', 'agree + -ment'],
      ['development', 'develop + -ment'],
      ['management', 'manage + -ment'],
    ],
  },
  {
    id: 'suf-er-or',
    token: '-er / -or',
    kind: 'suffix',
    meaning: 'ผู้กระทำ อาชีพ หรือเครื่องมือ',
    examples: [
      ['manager', 'manage + -er'],
      ['developer', 'develop + -er'],
      ['director', 'direct + -or'],
      ['server', 'เครื่องแม่ข่าย'],
    ],
  },
  {
    id: 'suf-ness',
    token: '-ness',
    kind: 'suffix',
    meaning: 'สภาวะ คุณสมบัติ (นามธรรม)',
    examples: [
      ['readiness', 'ready + -ness'],
      ['awareness', 'aware + -ness'],
      ['kindness', 'kind + -ness'],
    ],
  },
  {
    id: 'suf-ity',
    token: '-ity / -ty',
    kind: 'suffix',
    meaning: 'คุณภาพหรือสภาวะ',
    examples: [
      ['quality', 'คุณภาพ'],
      ['security', 'secure + -ity'],
      ['productivity', 'productive + -ity'],
    ],
  },
  {
    id: 'pre-co',
    token: 'co-',
    kind: 'prefix',
    meaning: 'ร่วมกัน / คู่กัน',
    examples: [
      ['co-worker', 'เพื่อนร่วมงาน'],
      ['co-founder', 'ผู้ร่วมก่อตั้ง'],
      ['co-author', 'ผู้ร่วมเขียน'],
    ],
  },
  {
    id: 'pre-sub',
    token: 'sub-',
    kind: 'prefix',
    meaning: 'รองลงมา / ภายใต้',
    examples: [
      ['subcommittee', 'คณะอนุกรรมการ'],
      ['subdivision', 'แผนกย่อย'],
      ['subsidiary', 'บริษัทย่อย'],
    ],
  },
];
