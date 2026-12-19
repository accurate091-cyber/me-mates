export type PronounRoleId =
  | 'subj'
  | 'obj'
  | 'prep'
  | 'possAdj'
  | 'possPron'
  | 'reflex';

export interface PronounLegendItem {
  id: PronounRoleId;
  en: string;
  th: string;
  dotClass: string;
  pillClass: string;
}

export interface PronounPopupInfo {
  id: string;
  word: string;
  badge: string;
  badgeClass: string;
  title: string;
  summary: string;
  formula: string;
  examples: [string, string][];
}

export interface PronounToken {
  text: string;
  role?: PronounRoleId;
  popupId?: string;
}

export interface PronounExampleLevel {
  level: number;
  label: string;
  focus: string;
  tokens: PronounToken[];
  thai: string;
  items: PronounPopupInfo[];
}

export interface PronounFormRow {
  person: string;
  subject: string;
  object: string;
  possAdj: string;
  possPron: string;
  reflexive: string;
}

// 1. แถบสี Legend (อิงโทนสีเดียวกับหน้า Noun)
export const PRONOUN_LEGEND: PronounLegendItem[] = [
  {
    id: 'subj',
    en: 'Subject',
    th: 'ประธาน',
    dotClass: 'bg-blue-500',
    pillClass: 'bg-blue-50 text-blue-800 border-blue-200',
  },
  {
    id: 'obj',
    en: 'Object',
    th: 'กรรม',
    dotClass: 'bg-emerald-500',
    pillClass: 'bg-emerald-50 text-emerald-800 border-emerald-200',
  },
  {
    id: 'prep',
    en: 'Preposition',
    th: 'หลังบุพบท',
    dotClass: 'bg-amber-500',
    pillClass: 'bg-amber-50 text-amber-800 border-amber-200',
  },
  {
    id: 'possAdj',
    en: 'Possessive Adj',
    th: 'หน้าคำนาม',
    dotClass: 'bg-indigo-500',
    pillClass: 'bg-indigo-50 text-indigo-800 border-indigo-200',
  },
  {
    id: 'possPron',
    en: 'Possessive Pron',
    th: 'ยืนเดี่ยวแทนคำนาม',
    dotClass: 'bg-fuchsia-500',
    pillClass: 'bg-fuchsia-50 text-fuchsia-800 border-fuchsia-200',
  },
  {
    id: 'reflex',
    en: 'Reflexive / Intensive',
    th: 'สะท้อน / เน้นย้ำ',
    dotClass: 'bg-cyan-500',
    pillClass: 'bg-cyan-50 text-cyan-800 border-cyan-200',
  },
];

// 2. ตารางผัน 5 รูปหลัก (เทียบแถวเดียวจบ — สลับสี 2 โทนใน UI)
export const PRONOUN_FORM_TABLE: PronounFormRow[] = [
  { person: 'ฉัน', subject: 'I', object: 'me', possAdj: 'my', possPron: 'mine', reflexive: 'myself' },
  { person: 'คุณ', subject: 'you', object: 'you', possAdj: 'your', possPron: 'yours', reflexive: 'yourself / yourselves' },
  { person: 'พวกเรา', subject: 'we', object: 'us', possAdj: 'our', possPron: 'ours', reflexive: 'ourselves' },
  { person: 'พวกเขา/สิ่งเหล่านั้น', subject: 'they', object: 'them', possAdj: 'their', possPron: 'theirs', reflexive: 'themselves' },
  { person: 'เขา (ชาย)', subject: 'he', object: 'him', possAdj: 'his', possPron: 'his', reflexive: 'himself' },
  { person: 'เธอ (หญิง)', subject: 'she', object: 'her', possAdj: 'her', possPron: 'hers', reflexive: 'herself' },
  { person: 'มัน', subject: 'it', object: 'it', possAdj: 'its', possPron: '—', reflexive: 'itself' },
];

// 3. ตัวอย่างประโยค 5 เลเวล (ปุ่มสั้น Lv.1 - Lv.5 ไม่ระบุระดับความยากง่าย)
export const PRONOUN_EXAMPLES: PronounExampleLevel[] = [
  {
    level: 1,
    label: 'Lv.1',
    focus: 'Subject (หน้ากริยาแท้)',
    tokens: [
      { text: 'She', role: 'subj', popupId: 'lv1-subj' },
      { text: 'approved' },
      { text: 'the budget.' },
    ],
    thai: 'เธออนุมัติงบประมาณแล้ว',
    items: [
      {
        id: 'lv1-subj',
        word: 'She',
        badge: 'Subject (S)',
        badgeClass: 'bg-blue-50 text-blue-800 border-blue-200',
        title: 'วางหน้ากริยาแท้ ใช้รูป Subject',
        summary: 'อยู่หน้ากริยา "approved" ทำหน้าที่ประธาน — ใน TOEIC ถ้าช่องว่างอยู่หน้ากริยาแท้และไม่มีคำนามตาม ให้เลือก I, you, we, they, he, she, it',
        formula: '[Subject Pronoun] + Verb',
        examples: [
          ['He submitted the report.', 'เขาส่งรายงานแล้ว'],
          ['They work on Saturdays.', 'พวกเขาทำงานวันเสาร์'],
        ],
      },
    ],
  },
  {
    level: 2,
    label: 'Lv.2',
    focus: 'Object (หลังกริยา & หลังบุพบท)',
    tokens: [
      { text: 'Please send' },
      { text: 'it', role: 'obj', popupId: 'lv2-obj' },
      { text: 'to' },
      { text: 'them.', role: 'prep', popupId: 'lv2-prep' },
    ],
    thai: 'กรุณาส่งมันให้กับพวกเขา',
    items: [
      {
        id: 'lv2-obj',
        word: 'it',
        badge: 'Object (O)',
        badgeClass: 'bg-emerald-50 text-emerald-800 border-emerald-200',
        title: 'หลังกริยาแท้ ใช้รูป Object',
        summary: 'อยู่หลังกริยา "send" เป็นกรรมที่ถูกกระทำ ให้ผันเป็น me, you, us, them, him, her, it',
        formula: 'Verb + [Object Pronoun]',
        examples: [['We called her yesterday.', 'เราโทรหาเธอเมื่อวาน']],
      },
      {
        id: 'lv2-prep',
        word: 'them',
        badge: 'Preposition',
        badgeClass: 'bg-amber-50 text-amber-800 border-amber-200',
        title: 'หลังบุพบท (to, for, with, by) ใช้รูป Object เสมอ',
        summary: 'อยู่หลัง "to" — เจอ preposition นำหน้าช่องว่าง ให้ตัดรูปประธานทิ้งทันที',
        formula: 'Preposition + [Object Pronoun]',
        examples: [['This gift is for us.', 'ของขวัญนี้สำหรับพวกเรา']],
      },
    ],
  },
  {
    level: 3,
    label: 'Lv.3',
    focus: 'Possessive Adj vs Possessive Pronoun',
    tokens: [
      { text: 'My', role: 'possAdj', popupId: 'lv3-possAdj' },
      { text: 'report is ready, not' },
      { text: 'yours.', role: 'possPron', popupId: 'lv3-possPron' },
    ],
    thai: 'รายงานของฉันพร้อมแล้ว ไม่ใช่ของคุณ',
    items: [
      {
        id: 'lv3-possAdj',
        word: 'My',
        badge: 'Possessive Adj',
        badgeClass: 'bg-indigo-50 text-indigo-800 border-indigo-200',
        title: 'มีคำนามตามหลัง ใช้ Possessive Adj',
        summary: 'วางหน้าคำนาม "report" — ทำหน้าที่เหมือนคำนำหน้านาม (my, your, our, their, his, her, its) ต้องตามด้วย Noun เสมอ',
        formula: '[Possessive Adj] + Noun',
        examples: [['Its battery is full.', 'แบตเตอรี่ของมันเต็มแล้ว']],
      },
      {
        id: 'lv3-possPron',
        word: 'yours',
        badge: 'Possessive Pron',
        badgeClass: 'bg-fuchsia-50 text-fuchsia-800 border-fuchsia-200',
        title: 'ไม่มีคำนามตาม ใช้ Possessive Pronoun',
        summary: 'ยืนเดี่ยวแทน [Possessive Adj + Noun] ในประโยคนี้ yours = your report',
        formula: 'Verb / Prep + [Possessive Pron] (ห้ามมี Noun ตาม)',
        examples: [['The final decision is theirs.', 'การตัดสินใจสุดท้ายเป็นของพวกเขา']],
      },
    ],
  },
  {
    level: 4,
    label: 'Lv.4',
    focus: 'Reflexive & Intensive Pronoun',
    tokens: [
      { text: 'The manager' },
      { text: 'herself', role: 'reflex', popupId: 'lv4-reflex' },
      { text: 'checked' },
      { text: 'it.', role: 'obj', popupId: 'lv4-obj' },
    ],
    thai: 'ผู้จัดการตรวจเช็กมันด้วยตัวเอง',
    items: [
      {
        id: 'lv4-reflex',
        word: 'herself',
        badge: 'Reflexive / Intensive',
        badgeClass: 'bg-cyan-50 text-cyan-800 border-cyan-200',
        title: 'ลงท้าย -self / -selves เพื่อเน้นย้ำ',
        summary: 'วางติดหลังประธานเพื่อเน้นว่า "ทำเองกับมือ" หรือใช้คู่กับ by (by oneself = ด้วยตัวเอง)',
        formula: 'Subject + [Reflexive] + Verb / by + [Reflexive]',
        examples: [['She built the app by herself.', 'เธอสร้างแอปด้วยตัวเอง']],
      },
      {
        id: 'lv4-obj',
        word: 'it',
        badge: 'Object (O)',
        badgeClass: 'bg-emerald-50 text-emerald-800 border-emerald-200',
        title: 'กรรมตรงของประโยค',
        summary: 'วางหลังกริยา "checked" แทนสิ่งของที่ถูกกล่าวถึงมาก่อนหน้า',
        formula: 'Verb + [Object Pronoun]',
        examples: [['Please review it carefully.', 'กรุณาตรวจสอบมันอย่างละเอียด']],
      },
    ],
  },
  {
    level: 5,
    label: 'Lv.5',
    focus: 'Relative + Reciprocal Pronoun',
    tokens: [
      { text: 'The team' },
      { text: 'whose', role: 'possAdj', popupId: 'lv5-whose' },
      { text: 'draft won supported' },
      { text: 'each other.', role: 'obj', popupId: 'lv5-eachother' },
    ],
    thai: 'ทีมที่ฉบับร่างชนะการประกวดคอยสนับสนุนซึ่งกันและกัน',
    items: [
      {
        id: 'lv5-whose',
        word: 'whose',
        badge: 'Relative (แสดงเจ้าของ)',
        badgeClass: 'bg-indigo-50 text-indigo-800 border-indigo-200',
        title: 'whose + Noun เพื่อเชื่อมความเป็นเจ้าของ',
        summary: 'วางหน้าคำนาม "draft" ใช้แทนคำนามด้านหน้าเมื่อช่องว่างตามด้วยคำนามที่ถูกครอบครอง',
        formula: 'Noun + [whose] + Noun + Verb',
        examples: [['a client whose order arrived late', 'ลูกค้าที่ออเดอร์มาถึงช้า']],
      },
      {
        id: 'lv5-eachother',
        word: 'each other',
        badge: 'Reciprocal (ต่างตอบแทน)',
        badgeClass: 'bg-emerald-50 text-emerald-800 border-emerald-200',
        title: 'each other / one another',
        summary: 'ใช้เป็นกรรมเมื่อมีการกระทำสลับไปมาระหว่างสมาชิกในกลุ่ม',
        formula: 'Verb + [each other / one another]',
        examples: [['They help each other every day.', 'พวกเขาช่วยเหลือกันทุกวัน']],
      },
    ],
  },
];
