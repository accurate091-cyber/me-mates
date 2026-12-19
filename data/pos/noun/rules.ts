export type NounRuleTopicId = 'quantifiers' | 'possessive-nouns';

export interface NounRuleExample {
  en: string;
  th: string;
  note?: string;
}

export interface NounRuleSection {
  id: string;
  label: string;
  detail: string;
  tokens?: string[];
  examples: NounRuleExample[];
}

export interface NounTrapCallout {
  title: string;
  items: {
    rule: string;
    example: string;
    th: string;
  }[];
}

export interface NounRuleCardData {
  id: NounRuleTopicId;
  en: string;
  th: string;
  summary: string;
  toeicHighFreq?: boolean;
  badgeClass: string;
  layout: 'quantifiers-3col' | 'possessive-4rules';
  sections: NounRuleSection[];
  trapCallout?: NounTrapCallout;
}

export const NOUN_RULE_CARDS: NounRuleCardData[] = [
  {
    id: 'quantifiers',
    en: 'Quantifiers',
    th: 'คำบอกปริมาณคู่คำนาม',
    summary:
      'เลือกคำบอกปริมาณให้ตรงกับชนิดคำนามตามหลัง: นับได้พหูพจน์, นับไม่ได้ หรือใช้ได้ทั้ง 2 กลุ่ม',
    toeicHighFreq: true,
    badgeClass: 'bg-amber-50 text-amber-800 border-amber-200',
    layout: 'quantifiers-3col',
    sections: [
      {
        id: 'countable-plural',
        label: 'นามนับได้พหูพจน์เท่านั้น',
        detail: 'few (เชิงลบ = แทบไม่มี) · a few (เชิงบวก = มีอยู่บ้าง)',
        tokens: ['many', 'several', 'a number of', 'few', 'a few'],
        examples: [
          {
            en: 'We received many applications for the position.',
            th: 'เราได้รับใบสมัครจำนวนมากสำหรับตำแหน่งนี้',
          },
          {
            en: 'Several clients requested a revised invoice.',
            th: 'ลูกค้าหลายรายขอใบแจ้งหนี้ฉบับแก้ไข',
          },
          {
            en: 'A number of proposals were submitted on time.',
            th: 'ข้อเสนอจำนวนมากถูกส่งตรงเวลา',
          },
          {
            en: 'There are few options left in the budget.',
            th: 'แทบไม่เหลือตัวเลือกในงบประมาณแล้ว',
            note: 'เชิงลบ',
          },
          {
            en: 'We still have a few minutes before the meeting starts.',
            th: 'เรายังพอมีเวลาอีกเล็กน้อยก่อนเริ่มประชุม',
            note: 'เชิงบวก',
          },
        ],
      },
      {
        id: 'uncountable',
        label: 'นามนับไม่ได้เท่านั้น',
        detail: 'little (เชิงลบ = แทบไม่มี) · a little (เชิงบวก = มีอยู่บ้าง)',
        tokens: ['much', 'a great deal of', 'a large amount of', 'little', 'a little'],
        examples: [
          {
            en: "There isn't much time left to finalize the contract.",
            th: 'เหลือเวลาไม่มากแล้วในการสรุปสัญญา',
          },
          {
            en: 'The company invested a large amount of capital.',
            th: 'บริษัทลงทุนด้วยเงินทุนจำนวนมาก',
          },
          {
            en: 'They showed little interest in the new policy.',
            th: 'พวกเขาแทบไม่แสดงความสนใจนโยบายใหม่เลย',
            note: 'เชิงลบ',
          },
          {
            en: 'We need a little information to complete the file.',
            th: 'เราต้องการข้อมูลอีกเล็กน้อยเพื่อให้แฟ้มสมบูรณ์',
            note: 'เชิงบวก',
          },
        ],
      },
      {
        id: 'both-types',
        label: 'ใช้ได้ทั้ง 2 ประเภท',
        detail: 'ตามด้วยนามนับได้พหูพจน์หรือนามนับไม่ได้ก็ได้',
        tokens: ['some', 'any', 'a lot of', 'lots of', 'plenty of', 'most', 'all'],
        examples: [
          {
            en: 'Most departments met their targets.',
            th: 'แผนกส่วนใหญ่ทำได้ตามเป้า',
            note: 'นับได้พหูพจน์',
          },
          {
            en: 'Most of the funding is already allocated.',
            th: 'เงินทุนส่วนใหญ่ถูกจัดสรรไว้แล้ว',
            note: 'นับไม่ได้',
          },
          {
            en: 'Do you have any questions about the draft?',
            th: 'มีคำถามเกี่ยวกับร่างนี้ไหม',
          },
        ],
      },
    ],
    trapCallout: {
      title: 'จุดระวังในข้อสอบ (TOEIC Traps)',
      items: [
        {
          rule: 'A number of + นามพหูพจน์ = จำนวนมาก → กริยาพหูพจน์',
          example: 'A number of staff are attending.',
          th: 'พนักงานจำนวนมากกำลังเข้าร่วม',
        },
        {
          rule: 'The number of + นามพหูพจน์ = จำนวนของ... → กริยาเอกพจน์',
          example: 'The number of attendees is increasing.',
          th: 'จำนวนผู้เข้าร่วมกำลังเพิ่มขึ้น',
        },
      ],
    },
  },
  {
    id: 'possessive-nouns',
    en: 'Possessive Nouns',
    th: 'คำนามแสดงความเป็นเจ้าของ',
    summary:
      "กฎการใช้อพอสโทรฟี (') 4 ข้อหลัก สำหรับแสดงความเป็นเจ้าของและระยะเวลาในบริบทข้อสอบ",
    toeicHighFreq: true,
    badgeClass: 'bg-emerald-50 text-emerald-800 border-emerald-200',
    layout: 'possessive-4rules',
    sections: [
      {
        id: 'singular-general',
        label: "1. เอกพจน์ทั่วไป → เติม 's",
        detail: 'ใช้กับคำนามเอกพจน์ทั่วไป รวมถึงชื่อเฉพาะ',
        tokens: ["noun's"],
        examples: [
          { en: "the company's policy", th: 'นโยบายของบริษัท' },
          { en: "Mr. Jones's schedule", th: 'ตารางงานของคุณโจนส์' },
        ],
      },
      {
        id: 'plural-s',
        label: "2. พหูพจน์ที่ลงท้าย -s → เติม ' ตัวเดียว",
        detail: 'ออกสอบบ่อยมาก โดยเฉพาะคำบอกระยะเวลา',
        tokens: ["nouns'"],
        examples: [
          { en: "employees' benefits", th: 'สวัสดิการของพนักงานหลายคน' },
          {
            en: "two weeks' notice",
            th: 'การแจ้งล่วงหน้า 2 สัปดาห์',
            note: 'ออกสอบบ่อย',
          },
        ],
      },
      {
        id: 'irregular-plural',
        label: "3. พหูพจน์เปลี่ยนรูป → เติม 's",
        detail: 'คำที่ไม่ได้ลงท้ายด้วย -s อยู่แล้วให้เติมเหมือนเอกพจน์',
        tokens: ["irregular plural's"],
        examples: [
          { en: "men's apparel", th: 'เสื้อผ้าผู้ชาย' },
          { en: "children's section", th: 'แผนกเด็ก' },
          { en: "people's opinions", th: 'ความคิดเห็นของผู้คน' },
        ],
      },
      {
        id: 'joint-vs-separate',
        label: '4. เจ้าของร่วมกัน vs. แยกกันเป็นเจ้าของ',
        detail: "ร่วมกันเติม 's ที่ชื่อหลัง · แยกกันเติม 's ที่ชื่อทุกคน",
        tokens: ["A and B's", "A's and B's"],
        examples: [
          {
            en: "Sarah and Mark's project",
            th: 'โปรเจกต์ที่ทำร่วมกัน',
            note: 'สิ่งเดียวกัน',
          },
          {
            en: "Sarah's and Mark's laptops",
            th: 'โน้ตบุ๊กของซาร่าและของมาร์ค',
            note: 'คนละเครื่อง',
          },
        ],
      },
    ],
  },
];
