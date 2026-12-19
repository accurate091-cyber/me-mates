export type PronounTrapTabId =
  | 'its-vs-its'
  | 'that-those-of'
  | 'who-whom-whose'
  | 'each-every';

export interface PronounTrapExample {
  en: string;
  th: string;
  note?: string;
}

export interface PronounTrapSide {
  label: string;
  tag: string;
  rule: string;
  examples: PronounTrapExample[];
}

export interface PronounTrapItem {
  id: PronounTrapTabId;
  tabLabel: string;
  title: string;
  subtitle: string;
  toeicTip: string;
  left: PronounTrapSide;
  right: PronounTrapSide;
  extraNote?: {
    title: string;
    points: [string, string][]; // [หัวข้อสั้น, คำอธิบายสั้น]
  };
}

export const PRONOUN_TRAP_ITEMS: PronounTrapItem[] = [
  {
    id: 'its-vs-its',
    tabLabel: "its vs it's",
    title: "its vs it's — ระวัง apostrophe หลอก",
    subtitle: 'ในข้อสอบ TOEIC มักหลอกด้วยรูปย่อของ it is / it has',
    toeicTip: 'ลองแทนคำในใจ: ถ้าขยายเป็น "it is" ได้ให้เลือก it\'s ถ้าไม่ใช่ให้เลือก its',
    left: {
      label: 'its',
      tag: 'Possessive Adj (ไม่มี apostrophe)',
      rule: 'แปลว่า "ของมัน" วางหน้าคำนามเสมอ',
      examples: [
        {
          en: 'The server lost its connection.',
          th: 'เซิร์ฟเวอร์ขาดการเชื่อมต่อ',
          note: 'its + noun',
        },
        {
          en: 'Each formula has its own QC standard.',
          th: 'แต่ละสูตรมีมาตรฐาน QC ของตัวเอง',
        },
      ],
    },
    right: {
      label: "it's",
      tag: 'Contraction (มี apostrophe)',
      rule: 'ย่อมาจาก it is หรือ it has เท่านั้น (ไม่ใช่รูปแสดงความเป็นเจ้าของ)',
      examples: [
        {
          en: "It's ready for deployment.",
          th: 'มันพร้อมสำหรับการนำไปใช้งานแล้ว',
          note: 'It is ready',
        },
        {
          en: "It's been approved by HQ.",
          th: 'มันได้รับการอนุมัติจากสำนักงานใหญ่แล้ว',
          note: 'It has been',
        },
      ],
    },
  },
  {
    id: 'that-those-of',
    tabLabel: 'that of vs those of',
    title: 'that of vs those of — ตัดคำนามซ้ำในประโยคเปรียบเทียบ',
    subtitle: 'ใช้แทนคำนามที่กล่าวถึงไปแล้วเพื่อไม่ให้เขียนซ้ำ',
    toeicTip: 'ดูคำนามหลักที่ถูกเปรียบเทียบ: เอกพจน์/นับไม่ได้ → that of · พหูพจน์ → those of',
    left: {
      label: 'that of',
      tag: 'เอกพจน์ / นับไม่ได้',
      rule: 'แทนคำนามเอกพจน์หรือคำนามนับไม่ได้',
      examples: [
        {
          en: 'Our production cost is lower than that of competitors.',
          th: 'ต้นทุนการผลิตของเราต่ำกว่าของคู่แข่ง',
        },
      ],
    },
    right: {
      label: 'those of',
      tag: 'พหูพจน์',
      rule: 'แทนคำนามพหูพจน์',
      examples: [
        {
          en: 'Q4 sales exceeded those of last year.',
          th: 'ยอดขายไตรมาส 4 สูงกว่าของปีที่แล้ว',
        },
      ],
    },
  },
  {
    id: 'who-whom-whose',
    tabLabel: 'who / whom / whose',
    title: 'who vs whom vs whose — เช็กคำหลังช่องว่าง',
    subtitle: 'ใช้กับคน (หรือเจ้าของที่เกี่ยวกับคน) เลือกตามหน้าที่ในอนุประโยค',
    toeicTip: 'หลังช่องว่างเป็น V → who · เป็น S+V (ขาดกรรม) → whom · เป็น N (ถูกครอบครอง) → whose',
    left: {
      label: 'who / whom',
      tag: 'ประธาน vs กรรม',
      rule: 'who ทำหน้าที่ประธาน (ตามด้วยกริยา) · whom ทำหน้าที่กรรมหรืออยู่หลังบุพบท',
      examples: [
        {
          en: 'The engineer who leads the lab joined in 2022.',
          th: 'วิศวกรผู้คุมแล็บเริ่มงานในปี 2022',
          note: 'who + V',
        },
        {
          en: 'The client to whom we sent the quote replied.',
          th: 'ลูกค้าที่เราส่งใบเสนอราคาให้ตอบกลับแล้ว',
          note: 'prep + whom',
        },
      ],
    },
    right: {
      label: 'whose',
      tag: 'แสดงความเป็นเจ้าของ',
      rule: 'แปลว่า "ซึ่ง...ของ" ตามด้วยคำนามที่ถูกครอบครองเสมอ',
      examples: [
        {
          en: 'We met a supplier whose contract expires soon.',
          th: 'เราพบซัพพลายเออร์ที่สัญญากำลังจะหมดอายุ',
          note: 'whose + N',
        },
      ],
    },
  },
  {
    id: 'each-every',
    tabLabel: 'each / every + Verb',
    title: 'each / every กับกริยา — ระวังรูปพหูพจน์หลอกตา',
    subtitle: 'แม้จะเห็นคำนามพหูพจน์ตามหลัง of แต่หัวใจคือการแยกหน่วย',
    toeicTip: 'each of + plural noun มักใช้กริยาเอกพจน์ใน TOEIC · every ต้องตามด้วยคำนามเสมอ',
    left: {
      label: 'each / either / neither',
      tag: 'ใช้เป็น Pronoun ได้',
      rule: 'ยืนเดี่ยวหรือตามด้วย of + นามพหูพจน์',
      examples: [
        {
          en: 'Each of the samples is tested twice.',
          th: 'ตัวอย่างแต่ละชิ้นถูกทดสอบสองครั้ง',
        },
        {
          en: 'Neither of the drafts is final.',
          th: 'ฉบับร่างทั้งสองยังไม่เป็นฉบับสุดท้าย',
        },
      ],
    },
    right: {
      label: 'every',
      tag: 'ห้ามยืนเดี่ยว (Determiner)',
      rule: 'ต้องมีคำนามเอกพจน์ตามหลังเสมอ (ถ้าจะใช้แทนคน/สิ่งของให้เปลี่ยนเป็น everyone / everything)',
      examples: [
        {
          en: 'Every batch requires a QC log.',
          th: 'ทุกล็อตต้องมีบันทึก QC',
        },
        {
          en: 'Everyone on the team is briefed.',
          th: 'ทุกคนในทีมได้รับแจ้งรายละเอียดแล้ว',
        },
      ],
    },
    extraNote: {
      title: 'จุดจำสั้น ๆ',
      points: [
        ['after plural noun', 'ในบางบริบทไม่เป็นทางการอาจเจอ each ตามหลังประธานพหูพจน์ + V.0 (เช่น They each have...)'],
        ['TOEIC Part 5', 'ถ้าเจอช่องว่างหน้า of + the + N(พหูพจน์) แล้วมี each / either / neither ให้เช็กบริบทกลุ่มก่อน'],
      ],
    },
  },
];
