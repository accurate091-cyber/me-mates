export type RoleKey =
  | 'subject'
  | 'verb'
  | 'object'
  | 'prep'
  | 'det'
  | 'adj'
  | 'prefix'
  | 'suffix';

export interface NounItem {
  id: string;
  label: string;
  role: string;
  roleTh: string;
  rule: string;
  color: RoleKey;
}

export interface PhrasePart {
  det?: string;
  adj?: string;
  head: string;
}

export interface NounTypeCard {
  id: string;
  en: string;
  th: string;
  summary: string;
  examples: string[];
  badgeClass: string;
  tipLabel?: string;
  tipTitle?: string;
  tipPoints?: string[];
}

export interface ExampleLevel {
  level: number;
  title: string;
  spoken: string;
  translation: string;
  subject: PhrasePart;
  verb: string;
  object: PhrasePart;
  prep?: { word: string; det?: string; adj?: string; head: string };
  items: NounItem[];
  nounTypes: { word: string; type: string; typeTh: string; note: string }[];
  affixes: {
    token: string;
    kind: 'prefix' | 'suffix';
    baseWord: string;
    meaning: string;
    example: string;
  }[];
}

export const ROLES: {
  key: RoleKey;
  en: string;
  th: string;
  badge: string;
  dot: string;
}[] = [
  {
    key: 'subject',
    en: 'Subject',
    th: 'ประธาน',
    badge: 'bg-blue-50 border-blue-200 text-blue-800',
    dot: 'bg-blue-500',
  },
  {
    key: 'object',
    en: 'Object',
    th: 'กรรม',
    badge: 'bg-emerald-50 border-emerald-200 text-emerald-800',
    dot: 'bg-emerald-500',
  },
  {
    key: 'prep',
    en: 'Preposition',
    th: 'หลังบุพบท',
    badge: 'bg-amber-50 border-amber-200 text-amber-800',
    dot: 'bg-amber-500',
  },
  {
    key: 'det',
    en: 'Det',
    th: 'คำนำหน้า',
    badge: 'bg-indigo-50 border-indigo-200 text-indigo-800',
    dot: 'bg-indigo-500',
  },
  {
    key: 'adj',
    en: 'Adj',
    th: 'คำขยาย',
    badge: 'bg-fuchsia-50 border-fuchsia-200 text-fuchsia-800',
    dot: 'bg-fuchsia-500',
  },
  {
    key: 'prefix',
    en: 'Prefix',
    th: 'คำนำหน้าคำ',
    badge: 'bg-cyan-50 border-cyan-200 text-cyan-800',
    dot: 'bg-cyan-500',
  },
  {
    key: 'suffix',
    en: 'Suffix',
    th: 'คำลงท้ายคำ',
    badge: 'bg-rose-50 border-rose-200 text-rose-800',
    dot: 'bg-rose-500',
  },
];

export const POPUP_BADGE: Record<RoleKey, string> = {
  subject: 'bg-blue-100 text-blue-800',
  verb: 'bg-stone-200 text-stone-800',
  object: 'bg-emerald-100 text-emerald-800',
  prep: 'bg-amber-100 text-amber-800',
  det: 'bg-indigo-100 text-indigo-800',
  adj: 'bg-fuchsia-100 text-fuchsia-800',
  prefix: 'bg-cyan-100 text-cyan-800',
  suffix: 'bg-rose-100 text-rose-800',
};

export const NOUN_SUFFIX_CHEATSHEET = [
  { suf: '-tion / -sion', ex: 'action, decision' },
  { suf: '-ment', ex: 'deployment' },
  { suf: '-er / -or', ex: 'developer, engineer' },
  { suf: '-ness', ex: 'readiness' },
  { suf: '-ity / -ty', ex: 'quality' },
];

export const NOUN_TYPE_CARDS: NounTypeCard[] = [
  {
    id: 'common',
    en: 'Common Noun',
    th: 'นามทั่วไป (รวม Agent Noun)',
    summary:
      'เรียกคน สัตว์ สิ่งของ หรือสถานที่แบบไม่เจาะจง รวมคำนามผู้กระทำ (Agent Noun) ที่มักลงท้ายด้วย -er, -or, -ist, -ant',
    examples: [
      'manager',
      'employee',
      'developer',
      'applicant',
      'director',
      'company',
      'office',
      'contract',
      'document',
      'city',
    ],
    badgeClass: 'bg-blue-50 text-blue-800 border-blue-200',
  },
  {
    id: 'proper',
    en: 'Proper Noun',
    th: 'นามเฉพาะ',
    summary:
      'ชื่อเฉพาะของคน องค์กร แบรนด์ เมือง ประเทศ วัน หรือเดือน — ขึ้นต้นด้วยตัวพิมพ์ใหญ่เสมอ',
    examples: [
      'Bangkok',
      'Google',
      'Monday',
      'December',
      'Sarah',
      'Japan',
      'English',
      'Laos',
    ],
    badgeClass: 'bg-indigo-50 text-indigo-800 border-indigo-200',
  },
  {
    id: 'countable',
    en: 'Countable Noun',
    th: 'นามนับได้ (รวม Collective Noun)',
    summary:
      'นับแยกเป็นชิ้น/คนได้ มีทั้งเอกพจน์ (a/an) และพหูพจน์ (-s/-es) รวมถึงนามรวมหมู่ที่มองทั้งกลุ่มเป็น 1 หน่วย',
    examples: [
      'budget',
      'report',
      'project',
      'meeting',
      'invoice',
      'employee',
      'team',
      'committee',
      'department',
      'board',
    ],
    badgeClass: 'bg-emerald-50 text-emerald-800 border-emerald-200',
    tipLabel: 'ข้อควรระวัง (Collective)',
    tipTitle: 'Collective Noun · นับได้ แต่มองเป็น 1 หน่วย',
    tipPoints: [
      'ถ้าพูดถึงหลายกลุ่ม สามารถเติม -s ได้ เช่น two teams, three departments',
      'เมื่อมองทั้งกลุ่มเป็นก้อนเดียวในข้อสอบ TOEIC มักใช้กริยาเอกพจน์ เช่น "The committee has approved the plan."',
      'คำว่า staff มักใช้เป็นนามรวมหมู่ได้ทั้งเอกพจน์และพหูพจน์ตามบริบท (แนะนำให้ระวังการใช้ร่วมกับ a/an)',
    ],
  },
  {
    id: 'uncountable',
    en: 'Uncountable Noun',
    th: 'นามนับไม่ได้ (รวม Abstract Noun)',
    summary:
      'นับแยกชิ้นไม่ได้ ห้ามใส่ a/an และห้ามเติม -s ใช้กริยาเอกพจน์เสมอ (รวมนามธรรมที่เป็นภาพรวม/สภาวะ)',
    examples: [
      'information',
      'advice',
      'equipment',
      'furniture',
      'feedback',
      'luggage',
      'news',
      'progress',
      'growth',
      'satisfaction',
    ],
    badgeClass: 'bg-amber-50 text-amber-800 border-amber-200',
    tipLabel: 'ข้อควรระวัง (Abstract)',
    tipTitle: 'Abstract Noun · นับได้ vs นับไม่ได้',
    tipPoints: [
      'ถ้ามองเป็น "ภาพรวม / สภาวะ / ความรู้สึก" จะนับไม่ได้ เช่น growth, progress, happiness, advice, information',
      'ถ้าแยกนับเป็น "ครั้ง / ชิ้น / เหตุการณ์" ได้ จะกลายเป็นนามนับได้ เช่น a problem, an idea, an agreement, a meeting, two solutions',
      'คำยอดฮิตที่ห้ามเติม -s ใน TOEIC: information, advice, equipment, furniture, feedback, luggage',
    ],
  },
  {
    id: 'compound',
    en: 'Compound Noun',
    th: 'นามประสม',
    summary:
      'คำนาม 2 คำขึ้นไปมาต่อกันเป็นความหมายใหม่ โดยความหมายและรูปพหูพจน์จะยึดตาม "คำหลักด้านหลังสุด"',
    examples: [
      'deadline',
      'database',
      'workshop',
      'feedback',
      'check-in',
      'follow-up',
      'office hours',
      'customer service',
      'sales report',
      'meeting room',
    ],
    badgeClass: 'bg-rose-50 text-rose-800 border-rose-200',
    tipLabel: 'อ่านเพิ่มเติม',
    tipTitle: 'รูปแบบและกฎการเติม -s ของ Compound Noun',
    tipPoints: [
      '3 รูปแบบการเขียน: ติดกัน (deadline, database) · มีขีดกลาง (check-in, follow-up) · เว้นวรรค (sales report, office hours)',
      'นับได้หรือไม่ได้ ให้ดูที่ "คำหลังสุด" เช่น sales report → sales reports (นับได้) แต่ customer feedback ห้ามเติม -s ที่ feedback',
      'คำข้างหน้าทำหน้าที่คล้าย Adjective ขยายคำหลัง จึงห้ามเติม -s เช่น a shoe store (ไม่ใช่ shoes store), a 5-day trip (ไม่ใช่ 5-days trip)',
    ],
  },
];

export const EXAMPLES: ExampleLevel[] = [
  {
    level: 1,
    title: 'พื้นฐาน S + V + O',
    spoken: 'Cats drink milk.',
    translation: 'แมวดื่มนม',
    subject: { head: 'Cats' },
    verb: 'drink',
    object: { head: 'milk' },
    items: [
      {
        id: 'subj',
        label: 'Cats',
        role: 'Subject (S)',
        roleTh: 'ประธาน',
        rule: "อยู่หน้ากริยา 'drink' เป็นผู้กระทำ",
        color: 'subject',
      },
      {
        id: 'verb',
        label: 'drink',
        role: 'Verb (V)',
        roleTh: 'กริยา',
        rule: 'เชื่อมประธานกับกรรม',
        color: 'verb',
      },
      {
        id: 'obj',
        label: 'milk',
        role: 'Object (O)',
        roleTh: 'กรรมตรง',
        rule: "อยู่หลังกริยา 'drink' ไม่มีคำขยาย",
        color: 'object',
      },
    ],
    nounTypes: [
      {
        word: 'Cats',
        type: 'Countable',
        typeTh: 'นามนับได้ (พหูพจน์)',
        note: 'cat / cats',
      },
      {
        word: 'milk',
        type: 'Uncountable',
        typeTh: 'นามนับไม่ได้',
        note: 'ไม่เติม -s ในภาพรวม',
      },
    ],
    affixes: [
      {
        token: '-s',
        kind: 'suffix',
        baseWord: 'cat',
        meaning: 'พหูพจน์',
        example: 'cats, books',
      },
    ],
  },
  {
    level: 2,
    title: 'เติม Det',
    spoken: 'The chef cooked a meal.',
    translation: 'เชฟทำอาหารหนึ่งมื้อ',
    subject: { det: 'The', head: 'chef' },
    verb: 'cooked',
    object: { det: 'a', head: 'meal' },
    items: [
      {
        id: 'subj',
        label: 'The chef',
        role: 'Subject (S)',
        roleTh: 'ประธานทั้งก้อน',
        rule: "ทั้งก้อนเป็นประธาน โดยมี 'chef' เป็นนามหลัก",
        color: 'subject',
      },
      {
        id: 'subjDet',
        label: 'The',
        role: 'Det',
        roleTh: 'คำนำหน้า',
        rule: "ชี้เฉพาะหน้า 'chef'",
        color: 'det',
      },
      {
        id: 'verb',
        label: 'cooked',
        role: 'Verb (V)',
        roleTh: 'กริยา',
        rule: 'กริยาช่อง 2',
        color: 'verb',
      },
      {
        id: 'obj',
        label: 'a meal',
        role: 'Object (O)',
        roleTh: 'กรรมตรงทั้งก้อน',
        rule: "ทั้งก้อนเป็นกรรมตรงของ 'cooked'",
        color: 'object',
      },
      {
        id: 'objDet',
        label: 'a',
        role: 'Det',
        roleTh: 'คำนำหน้า',
        rule: 'บอกจำนวน 1 มื้อ',
        color: 'det',
      },
    ],
    nounTypes: [
      { word: 'chef', type: 'Countable', typeTh: 'นามนับได้', note: 'ระบุอาชีพ/บุคคล' },
      { word: 'meal', type: 'Countable', typeTh: 'นามนับได้', note: 'a meal / meals' },
    ],
    affixes: [
      {
        token: '-ed',
        kind: 'suffix',
        baseWord: 'cook',
        meaning: 'รูปอดีต',
        example: 'cooked, checked',
      },
    ],
  },
  {
    level: 3,
    title: 'Det + Adj',
    spoken: 'The manager approved the final budget.',
    translation: 'ผู้จัดการอนุมัติงบประมาณขั้นสุดท้ายแล้ว',
    subject: { det: 'The', head: 'manager' },
    verb: 'approved',
    object: { det: 'the', adj: 'final', head: 'budget' },
    items: [
      {
        id: 'subj',
        label: 'The manager',
        role: 'Subject (S)',
        roleTh: 'ประธาน',
        rule: "อยู่หน้ากริยา 'approved'",
        color: 'subject',
      },
      {
        id: 'subjDet',
        label: 'The',
        role: 'Det',
        roleTh: 'คำนำหน้า',
        rule: "ชี้เฉพาะหน้า 'manager'",
        color: 'det',
      },
      {
        id: 'verb',
        label: 'approved',
        role: 'Verb (V)',
        roleTh: 'กริยา',
        rule: 'รับกรรมตรง',
        color: 'verb',
      },
      {
        id: 'obj',
        label: 'the final budget',
        role: 'Object (O)',
        roleTh: 'กรรมตรง',
        rule: "ทั้งก้อนเป็นกรรมตรง โดยมี 'budget' เป็นนามหลัก",
        color: 'object',
      },
      {
        id: 'objDet',
        label: 'the',
        role: 'Det',
        roleTh: 'คำนำหน้า',
        rule: 'ชี้เฉพาะหน้าก้อนกรรม',
        color: 'det',
      },
      {
        id: 'objAdj',
        label: 'final',
        role: 'Adj',
        roleTh: 'คำขยาย',
        rule: "ขยาย 'budget'",
        color: 'adj',
      },
    ],
    nounTypes: [
      {
        word: 'manager',
        type: 'Common / Countable',
        typeTh: 'นามทั่วไป (ผู้กระทำ: manage + -er)',
        note: 'a manager / managers',
      },
      {
        word: 'budget',
        type: 'Countable',
        typeTh: 'นามนับได้',
        note: 'a budget / budgets',
      },
    ],
    affixes: [
      {
        token: '-er',
        kind: 'suffix',
        baseWord: 'manage',
        meaning: 'ผู้กระทำ',
        example: 'manager, buyer',
      },
      {
        token: '-al',
        kind: 'suffix',
        baseWord: 'final',
        meaning: 'เปลี่ยนเป็น Adj',
        example: 'final, annual',
      },
    ],
  },
  {
    level: 4,
    title: 'ครบทุกตำแหน่ง',
    spoken: 'The developer deployed a new feature on the server.',
    translation: 'นักพัฒนาได้ปล่อยฟีเจอร์ใหม่บนเซิร์ฟเวอร์',
    subject: { det: 'The', head: 'developer' },
    verb: 'deployed',
    object: { det: 'a', adj: 'new', head: 'feature' },
    prep: { word: 'on', det: 'the', head: 'server' },
    items: [
      {
        id: 'subj',
        label: 'The developer',
        role: 'Subject (S)',
        roleTh: 'ประธาน',
        rule: "อยู่หน้ากริยา 'deployed'",
        color: 'subject',
      },
      {
        id: 'subjDet',
        label: 'The',
        role: 'Det',
        roleTh: 'คำนำหน้า',
        rule: "ชี้เฉพาะหน้า 'developer'",
        color: 'det',
      },
      {
        id: 'verb',
        label: 'deployed',
        role: 'Verb (V)',
        roleTh: 'กริยา',
        rule: 'ปล่อย/ติดตั้งระบบ',
        color: 'verb',
      },
      {
        id: 'obj',
        label: 'a new feature',
        role: 'Object (O)',
        roleTh: 'กรรมตรง',
        rule: "ทั้งก้อนเป็นกรรมตรง โดยมี 'feature' เป็นนามหลัก",
        color: 'object',
      },
      {
        id: 'objDet',
        label: 'a',
        role: 'Det',
        roleTh: 'คำนำหน้า',
        rule: 'บอกจำนวน 1 ฟีเจอร์',
        color: 'det',
      },
      {
        id: 'objAdj',
        label: 'new',
        role: 'Adj',
        roleTh: 'คำขยาย',
        rule: "ขยาย 'feature'",
        color: 'adj',
      },
      {
        id: 'prepDet',
        label: 'the',
        role: 'Det',
        roleTh: 'คำนำหน้า',
        rule: "ชี้เฉพาะหน้า 'server'",
        color: 'det',
      },
      {
        id: 'prep',
        label: 'the server',
        role: 'Object of Prep',
        roleTh: 'กรรมบุพบท',
        rule: "ตามหลัง 'on'",
        color: 'prep',
      },
    ],
    nounTypes: [
      {
        word: 'developer',
        type: 'Common / Countable',
        typeTh: 'นามทั่วไป (ผู้กระทำ: develop + -er)',
        note: 'a developer / developers',
      },
      { word: 'feature', type: 'Countable', typeTh: 'นามนับได้', note: 'ฟีเจอร์เฉพาะ' },
      { word: 'server', type: 'Countable', typeTh: 'นามนับได้', note: 'เครื่องแม่ข่าย' },
    ],
    affixes: [
      {
        token: 'de-',
        kind: 'prefix',
        baseWord: 'ploy',
        meaning: 'แยก/นำออกใช้',
        example: 'deploy, debug',
      },
      {
        token: '-er',
        kind: 'suffix',
        baseWord: 'develop',
        meaning: 'ผู้กระทำ/เครื่อง',
        example: 'developer, server',
      },
    ],
  },
  {
    level: 5,
    title: 'TOEIC ขยายครบคู่',
    spoken: 'The new engineer submitted an important report before the deadline.',
    translation: 'วิศวกรคนใหม่ส่งรายงานสำคัญก่อนกำหนดส่ง',
    subject: { det: 'The', adj: 'new', head: 'engineer' },
    verb: 'submitted',
    object: { det: 'an', adj: 'important', head: 'report' },
    prep: { word: 'before', det: 'the', head: 'deadline' },
    items: [
      {
        id: 'subj',
        label: 'The new engineer',
        role: 'Subject (S)',
        roleTh: 'ประธาน',
        rule: "ทั้งก้อนเป็นประธาน โดยมี 'engineer' เป็นนามหลัก",
        color: 'subject',
      },
      {
        id: 'subjDet',
        label: 'The',
        role: 'Det',
        roleTh: 'คำนำหน้า',
        rule: 'ชี้เฉพาะหน้าประธาน',
        color: 'det',
      },
      {
        id: 'subjAdj',
        label: 'new',
        role: 'Adj',
        roleTh: 'คำขยาย',
        rule: "ขยาย 'engineer'",
        color: 'adj',
      },
      {
        id: 'verb',
        label: 'submitted',
        role: 'Verb (V)',
        roleTh: 'กริยา',
        rule: 'ส่ง/ยื่นเอกสาร',
        color: 'verb',
      },
      {
        id: 'obj',
        label: 'an important report',
        role: 'Object (O)',
        roleTh: 'กรรมตรง',
        rule: "ทั้งก้อนเป็นกรรมตรง โดยมี 'report' เป็นนามหลัก",
        color: 'object',
      },
      {
        id: 'objDet',
        label: 'an',
        role: 'Det',
        roleTh: 'คำนำหน้า',
        rule: "ใช้ 'an' หน้าเสียงสระ",
        color: 'det',
      },
      {
        id: 'objAdj',
        label: 'important',
        role: 'Adj',
        roleTh: 'คำขยาย',
        rule: "ขยาย 'report'",
        color: 'adj',
      },
      {
        id: 'prepDet',
        label: 'the',
        role: 'Det',
        roleTh: 'คำนำหน้า',
        rule: "ชี้เฉพาะหน้า 'deadline'",
        color: 'det',
      },
      {
        id: 'prep',
        label: 'the deadline',
        role: 'Object of Prep',
        roleTh: 'กรรมบุพบท',
        rule: "ตามหลัง 'before'",
        color: 'prep',
      },
    ],
    nounTypes: [
      { word: 'engineer', type: 'Countable', typeTh: 'นามนับได้', note: 'อาชีพวิศวกร' },
      { word: 'report', type: 'Countable', typeTh: 'นามนับได้', note: 'รายงานฉบับหนึ่ง' },
      { word: 'deadline', type: 'Compound', typeTh: 'นามประสม', note: 'dead + line' },
    ],
    affixes: [
      {
        token: 'sub-',
        kind: 'prefix',
        baseWord: 'mit',
        meaning: 'ใต้/ส่งมอบ',
        example: 'submit, subscribe',
      },
      {
        token: '-ant',
        kind: 'suffix',
        baseWord: 'import',
        meaning: 'เปลี่ยนเป็น Adj',
        example: 'important',
      },
    ],
  },
];
