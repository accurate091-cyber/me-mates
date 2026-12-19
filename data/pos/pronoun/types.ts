export type PronounCategoryId =
  | 'personal'
  | 'possessive'
  | 'reflexive'
  | 'indefinite'
  | 'demonstrative'
  | 'relative'
  | 'interrogative'
  | 'reciprocal'
  | 'distributive';

export interface PronounTipCard {
  label: string;
  detail: string;
  examples?: [string, string][]; // [ตัวอย่างอังกฤษ, คำแปลไทย]
}

export interface PronounTypeCard {
  id: PronounCategoryId;
  en: string;
  th: string;
  summary: string;
  examples: [string, string][]; // [คำศัพท์, บทบาท / คำแปลไทย]
  badgeClass: string;
  toeicHighFreq?: boolean;
  tipLabel?: string;
  tipTitle?: string;
  tipCards?: PronounTipCard[];
}

export const PRONOUN_TYPE_CARDS: PronounTypeCard[] = [
  {
    id: 'personal',
    en: 'Personal Pronouns',
    th: 'บุรุษสรรพนาม',
    summary:
      'ใช้แทนคน สัตว์ สิ่งของ แยกตามหน้าที่ประธาน (I, you, we, they, he, she, it) และกรรม (me, you, us, them, him, her, it) — ระวัง its เป็น Possessive Adj ไม่ใช่รูปกรรม',
    toeicHighFreq: true,
    examples: [
      ['I / me', 'ฉัน (ประธาน / กรรม)'],
      ['you', 'คุณ (ประธาน / กรรม)'],
      ['we / us', 'พวกเรา (ประธาน / กรรม)'],
      ['they / them', 'พวกเขา / สิ่งเหล่านั้น'],
      ['he / him', 'เขา (ประธาน / กรรม)'],
      ['she / her', 'เธอ (ประธาน / กรรม)'],
      ['it / its', 'มัน / ของมัน (Adj)'],
    ],
    badgeClass: 'bg-blue-50 text-blue-800 border-blue-200',
    tipLabel: 'จุดหลอก Subject vs Object',
    tipTitle: 'เช็กตำแหน่งก่อนผันรูป',
    tipCards: [
      {
        label: 'หน้ากริยาแท้ (Subject)',
        detail: 'ใช้ I, we, they, he, she, it, you',
        examples: [['She approved the budget.', 'เธออนุมัติงบประมาณ']],
      },
      {
        label: 'หลังกริยา / บุพบท (Object)',
        detail: 'ใช้ me, us, them, him, her, it, you',
        examples: [['Please send it to them.', 'กรุณาส่งให้พวกเขา']],
      },
    ],
  },
  {
    id: 'possessive',
    en: 'Possessive Pronouns & Adj.',
    th: 'แสดงความเป็นเจ้าของ',
    summary:
      'แยก 2 รูป: Possessive Adj. ต้องวางหน้าคำนาม (my, your, our, their, his, her, its) ส่วน Possessive Pronoun ยืนเดี่ยวแทนคำนามได้เลย (mine, yours, ours, theirs, his, hers)',
    toeicHighFreq: true,
    examples: [
      ['my / mine', 'ของฉัน (Adj / Pronoun)'],
      ['your / yours', 'ของคุณ (Adj / Pronoun)'],
      ['our / ours', 'ของเรา (Adj / Pronoun)'],
      ['their / theirs', 'ของพวกเขา (Adj / Pronoun)'],
      ['his / his', 'ของเขา (Adj / Pronoun)'],
      ['her / hers', 'ของเธอ (Adj / Pronoun)'],
      ['its', 'ของมัน (Adj เท่านั้น)'],
    ],
    badgeClass: 'bg-indigo-50 text-indigo-800 border-indigo-200',
    tipLabel: 'เทียบ Adj vs Pronoun',
    tipTitle: 'มีนามตาม vs ตัดนามทิ้ง',
    tipCards: [
      {
        label: 'Possessive Adj. + Noun',
        detail: 'ต้องมีคำนามตามเสมอ (รวม its)',
        examples: [['my report', 'รายงานของฉัน']],
      },
      {
        label: 'Possessive Pronoun',
        detail: 'ยืนเดี่ยว ห้ามมีคำนามตาม',
        examples: [['This draft is mine.', 'ฉบับร่างนี้เป็นของฉัน']],
      },
    ],
  },
  {
    id: 'reflexive',
    en: 'Reflexive & Intensive Pronouns',
    th: 'สะท้อนตนเองและเน้นย้ำ',
    summary:
      'ลงท้ายด้วย -self / -selves ใช้เมื่อประธานกับกรรมเป็นคนเดียวกัน หรือใช้เน้นย้ำว่าทำด้วยตัวเอง',
    toeicHighFreq: true,
    examples: [
      ['myself', 'ตัวฉันเอง'],
      ['yourself / yourselves', 'ตัวคุณเอง'],
      ['ourselves', 'พวกเราเอง'],
      ['themselves', 'พวกเขาเอง'],
      ['himself', 'ตัวเขาเอง'],
      ['herself', 'ตัวเธอเอง'],
      ['itself', 'ตัวมันเอง'],
    ],
    badgeClass: 'bg-violet-50 text-violet-800 border-violet-200',
    tipLabel: 'by + Reflexive',
    tipTitle: 'สำนวนออก TOEIC บ่อย',
    tipCards: [
      {
        label: 'by oneself',
        detail: 'ด้วยตัวเอง / ตามลำพัง',
        examples: [['She built it by herself.', 'เธอสร้างมันด้วยตัวเอง']],
      },
      {
        label: 'Intensive (เน้นย้ำ)',
        detail: 'วางหลังประธานหรือท้ายประโยค',
        examples: [['The CEO herself signed.', 'ซีอีโอลงนามด้วยตนเอง']],
      },
    ],
  },
 {
    id: 'indefinite',
    en: 'Indefinite Pronouns',
    th: 'ไม่ชี้เฉพาะ',
    summary:
      'เกิดจากการผสมคำหน้า (every / some / any / no) + คำท้าย (one / thing / body) รวมทั้งหมด 12 คำ — ใช้กริยาเอกพจน์เสมอ',
    toeicHighFreq: true,
    examples: [
      ['everyone', 'ทุกคน'],
      ['everybody', 'ทุกคน'],
      ['everything', 'ทุกอย่าง'],
      ['someone', 'บางคน'],
      ['somebody', 'บางคน'],
      ['something', 'บางอย่าง'],
      ['anyone', 'ใครก็ตาม'],
      ['anybody', 'ใครก็ตาม'],
      ['anything', 'อะไรก็ตาม'],
      ['no one', 'ไม่มีใคร'],
      ['nobody', 'ไม่มีใคร'],
      ['nothing', 'ไม่มีอะไร'],
    ],
    badgeClass: 'bg-emerald-50 text-emerald-800 border-emerald-200',
    tipLabel: 'สูตรผสม 12 คำ & กริยาเอกพจน์',
    tipTitle: 'คำหน้า × คำท้าย (4 × 3 = 12 คำ)',
    tipCards: [
      {
        label: 'กฎกริยา',
        detail:
          'ทั้ง 12 คำถือเป็นเอกพจน์ ใช้กริยาเอกพจน์เสมอ (no one เขียนแยกสองคำ)',
        examples: [
          ['Everyone is ready.', 'ทุกคนพร้อมแล้ว'],
          ['Someone has left a key on the desk.', 'มีบางคนลืมกุญแจไว้บนโต๊ะ'],
          ['Is anyone available for a quick call?', 'มีใครว่างคุยสายสั้น ๆ ไหม'],
          ['Nothing changes without approval.', 'ไม่มีอะไรเปลี่ยนแปลงหากไม่ได้รับอนุมัติ'],
        ],
      },
    ],
  },
  {
    id: 'demonstrative',
    en: 'Demonstrative Pronouns',
    th: 'ชี้เฉพาะ',
    summary:
      'ใช้ชี้ระยะใกล้-ไกล: this / that (เอกพจน์) และรูปพหูพจน์ these / those — ใน TOEIC มักเจอ that of / those of แทนคำนามซ้ำ',
    toeicHighFreq: true,
    examples: [
      ['this / that', 'นี่ (ใกล้) / นั่น (ไกล) · เอกพจน์'],
      ['these / those', 'เหล่านี้ / เหล่านั้น · พหูพจน์'],
      ['that of', 'ของ... (แทนเอกพจน์/นับไม่ได้)'],
      ['those of', 'ของ... (แทนพหูพจน์)'],
    ],
    badgeClass: 'bg-amber-50 text-amber-800 border-amber-200',
    tipLabel: 'that of / those of',
    tipTitle: 'เทคนิคตัดคำซ้ำ',
    tipCards: [
      {
        label: 'that of',
        detail: 'แทนคำนามเอกพจน์หรือนับไม่ได้',
        examples: [['Our cost is lower than that of rivals.', 'ต้นทุนเราต่ำกว่าคู่แข่ง']],
      },
      {
        label: 'those of',
        detail: 'แทนคำนามพหูพจน์',
        examples: [['Sales beat those of last year.', 'ยอดขายชนะปีที่แล้ว']],
      },
    ],
  },
  {
    id: 'relative',
    en: 'Relative Pronouns',
    th: 'ประพันธสรรพนามตัวเชื่อม',
    summary:
      'เชื่อมอนุกรมขยายคำนามด้านหน้า เลือกตามหน้าที่ในประโยคย่อย (who, whom, which, that, whose)',
    toeicHighFreq: true,
    examples: [
      ['who', 'ผู้ซึ่ง (ประธาน)'],
      ['whom', 'ผู้ซึ่ง (กรรม / หลังบุพบท)'],
      ['which', 'ซึ่ง (สิ่งของ / สัตว์)'],
      ['that', 'ซึ่ง (คน / สิ่งของ)'],
      ['whose', 'ซึ่ง...ของ (แสดงเจ้าของ)'],
    ],
    badgeClass: 'bg-cyan-50 text-cyan-800 border-cyan-200',
    tipLabel: 'เช็กหลังช่องว่าง',
    tipTitle: 'who vs whom vs whose',
    tipCards: [
      {
        label: 'ตามด้วยกริยา',
        detail: 'เลือก who / that',
        examples: [['the engineer who leads QC', 'วิศวกรผู้คุม QC']],
      },
      {
        label: 'ตามด้วยนามที่ถูกครอบครอง',
        detail: 'เลือก whose',
        examples: [['a client whose contract ends', 'ลูกค้าที่สัญญาจะหมด']],
      },
    ],
  },
  {
    id: 'interrogative',
    en: 'Interrogative Pronouns',
    th: 'คำถาม',
    summary: 'ใช้ขึ้นต้นประโยคคำถามเพื่อถามหาคน สิ่งของ ตัวเลือก หรือความเป็นเจ้าของ',
    examples: [
      ['Who', 'ใคร (ประธาน)'],
      ['Whom', 'ใคร (กรรม)'],
      ['Whose', 'ของใคร'],
      ['What', 'อะไร / สิ่งใด'],
      ['Which', 'อันไหน (จากตัวเลือกที่มีอยู่)'],
    ],
    badgeClass: 'bg-rose-50 text-rose-800 border-rose-200',
  },
  {
    id: 'reciprocal',
    en: 'Reciprocal Pronouns',
    th: 'ต่างตอบแทน',
    summary: 'แสดงการกระทำที่สลับไปมาระหว่างกัน — มักตามหลังกริยาหรือบุพบท',
    examples: [
      ['each other', 'ซึ่งกันและกัน (ทั่วไป)'],
      ['one another', 'ซึ่งกันและกัน (ทางการ / กลุ่มใหญ่)'],
    ],
    badgeClass: 'bg-teal-50 text-teal-800 border-teal-200',
    tipLabel: 'รูปแสดงเจ้าของ',
    tipTitle: 'เติม apostrophe ให้ถูกที่',
    tipCards: [
      {
        label: 'Possessive',
        detail: 'each other’s / one another’s',
        examples: [['They check each other’s drafts.', 'พวกเขาสลับตรวจร่างกัน']],
      },
    ],
  },
  {
    id: 'distributive',
    en: 'Distributive Pronouns',
    th: 'แบ่งแยก',
    summary: 'แยกอ้างถึงสมาชิกทีละหน่วยจากกลุ่ม — ใน TOEIC มักเจอคู่กับ of + นามพหูพจน์',
    toeicHighFreq: true,
    examples: [
      ['each', 'แต่ละอัน/แต่ละคน'],
      ['either', 'อันใดอันหนึ่ง (ใน 2 สิ่ง)'],
      ['neither', 'ไม่ทั้งสอง (ใน 2 สิ่ง)'],
    ],
    badgeClass: 'bg-orange-50 text-orange-800 border-orange-200',
    tipLabel: '2 สิ่ง vs กลุ่ม',
    tipTitle: 'กฎของ each / either / neither',
    tipCards: [
      {
        label: 'either / neither',
        detail: 'ใช้กับ 2 สิ่ง และกริยาเอกพจน์',
        examples: [['Neither option works.', 'ไม่เข้าท่าทั้งสองตัวเลือก']],
      },
      {
        label: 'each of + plural',
        detail: 'นามพหูพจน์ แต่กริยามักเอกพจน์',
        examples: [['Each of the boxes is sealed.', 'แต่ละกล่องถูกปิดผนึกแล้ว']],
      },
    ],
  },
];
