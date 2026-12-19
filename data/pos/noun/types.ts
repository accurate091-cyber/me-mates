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

export const NOUN_TYPE_CARDS: NounTypeCard[] = [
  {
    id: 'common',
    en: 'Common Noun',
    th: 'นามทั่วไป (รวม Agent Noun)',
    summary:
      'เรียกคน สัตว์ สิ่งของ หรือสถานที่แบบไม่เจาะจง รวมคำนามผู้กระทำ (Agent Noun) ที่มักลงท้ายด้วย -er, -or, -ist, -ant',
    examples: ['manager', 'employee', 'developer', 'applicant', 'director', 'company', 'office', 'contract', 'document', 'city'],
    badgeClass: 'bg-blue-50 text-blue-800 border-blue-200',
  },
  {
    id: 'proper',
    en: 'Proper Noun',
    th: 'นามเฉพาะ',
    summary: 'ชื่อเฉพาะของคน องค์กร แบรนด์ เมือง ประเทศ วัน หรือเดือน — ขึ้นต้นด้วยตัวพิมพ์ใหญ่เสมอ',
    examples: ['Bangkok', 'Google', 'Monday', 'December', 'Sarah', 'Japan', 'English', 'Laos'],
    badgeClass: 'bg-indigo-50 text-indigo-800 border-indigo-200',
  },
  {
    id: 'countable',
    en: 'Countable Noun',
    th: 'นามนับได้ (รวม Collective Noun)',
    summary: 'นับแยกเป็นชิ้น/คนได้ มีทั้งเอกพจน์ (a/an) และพหูพจน์ (-s/-es) รวมถึงนามรวมหมู่ที่มองทั้งกลุ่มเป็น 1 หน่วย',
    examples: ['budget', 'report', 'project', 'meeting', 'invoice', 'employee', 'team', 'committee', 'department', 'board'],
    badgeClass: 'bg-emerald-50 text-emerald-800 border-emerald-200',
    tipLabel: 'ข้อควรระวัง (Collective)',
    tipTitle: 'Collective Noun · นับได้ แต่มองเป็น 1 หน่วย',
    tipPoints: [
      'ถ้าพูดถึงหลายกลุ่ม สามารถเติม -s ได้ เช่น two teams, three departments',
      'เมื่อมองทั้งกลุ่มเป็นก้อนเดียวในข้อสอบ TOEIC มักใช้กริยาเอกพจน์ เช่น "The committee has approved the plan."',
      'คำว่า staff มักใช้เป็นนามรวมหมู่ได้ทั้งเอกพจน์และพหูพจน์ตามบริบท (ควรระวังการใช้ร่วมกับ a/an)',
    ],
  },
  {
    id: 'uncountable',
    en: 'Uncountable Noun',
    th: 'นามนับไม่ได้ (รวม Abstract Noun)',
    summary: 'นับแยกชิ้นไม่ได้ ห้ามใส่ a/an และห้ามเติม -s ใช้กริยาเอกพจน์เสมอ (รวมนามธรรมที่เป็นภาพรวม/สภาวะ)',
    examples: ['information', 'advice', 'equipment', 'furniture', 'feedback', 'luggage', 'news', 'progress', 'growth', 'satisfaction'],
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
    summary: 'คำนาม 2 คำขึ้นไปมาต่อกันเป็นความหมายใหม่ โดยความหมายและรูปพหูพจน์จะยึดตาม "คำหลักด้านหลังสุด"',
    examples: ['deadline', 'database', 'workshop', 'feedback', 'check-in', 'follow-up', 'office hours', 'customer service', 'sales report', 'meeting room'],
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
