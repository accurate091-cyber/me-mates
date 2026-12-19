export type NounCategoryId =
  | 'common'
  | 'proper'
  | 'countable'
  | 'uncountable'
  | 'compound';

export interface NounTypeCard {
  id: NounCategoryId;
  en: string;
  th: string;
  summary: string;
  examples: [string, string][];
  badgeClass: string;
  tipLabel?: string;
  tipTitle?: string;
  tipPoints?: string[];
}

export const NOUN_TYPE_CARDS: NounTypeCard[] = [
  {
    id: 'common',
    en: 'Common Noun',
    th: 'นามทั่วไป',
    summary: 'เรียกคน สัตว์ สิ่งของ หรือสถานที่แบบไม่เจาะจง',
    examples: [
      ['manager', 'ผู้จัดการ'],
      ['employee', 'พนักงาน'],
      ['developer', 'นักพัฒนา'],
      ['applicant', 'ผู้สมัคร'],
      ['director', 'ผู้อำนวยการ'],
      ['company', 'บริษัท'],
      ['office', 'สำนักงาน'],
      ['contract', 'สัญญา'],
      ['document', 'เอกสาร'],
      ['city', 'เมือง'],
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
      ['Bangkok', 'กรุงเทพฯ'],
      ['Google', 'กูเกิล'],
      ['Monday', 'วันจันทร์'],
      ['December', 'เดือนธันวาคม'],
      ['Sarah', 'ซาราห์'],
      ['Japan', 'ญี่ปุ่น'],
      ['English', 'ภาษาอังกฤษ'],
      ['Laos', 'ลาว'],
    ],
    badgeClass: 'bg-indigo-50 text-indigo-800 border-indigo-200',
  },
  {
    id: 'countable',
    en: 'Countable Noun',
    th: 'นามนับได้',
    summary:
      'นับแยกเป็นชิ้น/คนได้ มีทั้งเอกพจน์ (a/an) และพหูพจน์ (-s/-es) รวมถึงนามรวมหมู่ที่มองทั้งกลุ่มเป็น 1 หน่วย',
    examples: [
      ['budget', 'งบประมาณ'],
      ['report', 'รายงาน'],
      ['project', 'โครงการ'],
      ['meeting', 'การประชุม'],
      ['invoice', 'ใบแจ้งหนี้'],
      ['employee', 'พนักงาน'],
      ['team', 'ทีม'],
      ['committee', 'คณะกรรมการ'],
      ['department', 'แผนก'],
      ['board', 'คณะกรรมการบริหาร'],
    ],
    badgeClass: 'bg-emerald-50 text-emerald-800 border-emerald-200',
    tipLabel: 'อ่านเพิ่มเติม',
    tipTitle: 'Countable & Collective Noun · กฎการเติม -s และข้อควรระวัง',
    tipPoints: [
      'เติม -s ปกติ: คำทั่วไป เช่น reports, budgets, projects, employees',
      'เติม -es: คำที่ลงท้ายด้วย -s, -ss, -x, -ch, -sh, -z, -o บางคำ เช่น box → boxes, bus → buses, batch → batches, tomato → tomatoes',
      'เปลี่ยน -y เป็น -ies: พยัญชนะ + y เช่น policy → policies, company → companies (แต่หน้า y เป็นสระ เติม -s ปกติ เช่น keys, days)',
      'เปลี่ยน -f/-fe เป็น -ves: บางคำ เช่น leaf → leaves, knife → knives, shelf → shelves (มีข้อยกเว้นที่เติม -s ได้ เช่น roofs, chiefs)',
      'เปลี่ยนรูปไม่คงที่ (Irregular): man → men, woman → women, child → children, person → people, tooth → teeth, foot → feet',
      'Collective Noun: ถ้าพูดถึงหลายกลุ่มเติม -s ได้ เช่น two teams, three departments; ถ้ามองเป็น 1 หน่วยใน TOEIC มักใช้กริยาเอกพจน์ เช่น "The committee has approved the plan."',
      'คำว่า staff ใช้เป็นนามรวมหมู่ได้ทั้งเอกพจน์และพหูพจน์ตามบริบท (ระวังการใช้ร่วมกับ a/an)',
    ],
  },
  {
    id: 'uncountable',
    en: 'Uncountable Noun',
    th: 'นามนับไม่ได้',
    summary:
      'นับแยกชิ้นไม่ได้ ห้ามใส่ a/an และห้ามเติม -s ใช้กริยาเอกพจน์เสมอ (รวมนามธรรมที่เป็นภาพรวม/สภาวะ)',
    examples: [
      ['information', 'ข้อมูล'],
      ['advice', 'คำแนะนำ'],
      ['equipment', 'อุปกรณ์'],
      ['furniture', 'เฟอร์นิเจอร์'],
      ['feedback', 'ข้อเสนอแนะ'],
      ['luggage', 'สัมภาระ'],
      ['news', 'ข่าวสาร'],
      ['progress', 'ความคืบหน้า'],
      ['growth', 'การเติบโต'],
      ['satisfaction', 'ความพึงพอใจ'],
    ],
    badgeClass: 'bg-amber-50 text-amber-800 border-amber-200',
    tipLabel: 'อ่านเพิ่มเติม',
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
      ['deadline', 'กำหนดส่ง'],
      ['database', 'ฐานข้อมูล'],
      ['workshop', 'เวิร์กชอป / การอบรมเชิงปฏิบัติการ'],
      ['feedback', 'ข้อเสนอแนะ'],
      ['check-in', 'การเช็กอิน / ลงทะเบียนเข้า'],
      ['follow-up', 'การติดตามผล'],
      ['office hours', 'เวลาทำการ'],
      ['customer service', 'บริการลูกค้า'],
      ['sales report', 'รายงานยอดขาย'],
      ['meeting room', 'ห้องประชุม'],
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
