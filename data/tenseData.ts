// data/tenseData.ts
export type TenseGroup = 'present' | 'past' | 'future';

export interface TenseExample {
  en: string;
  th: string;
  note: string;
}
export interface TenseContraction {
  short: string;
  full: string;
  speakText?: string;
}

export interface GrammarPopupTopic {
  id: string;
  title: string;
  points: string[];
  examples: { en: string; th: string }[];
}

export interface TenseItem {
  id: string;
  group: TenseGroup;
  name: string;
  shortLabel: string;
  affirmative: string;
  negative: string;
  question: string;
  summary: string;
  focus: string;
  extraNotes: string[];
  exceptions: string[];
  generalExamples: TenseExample[];
  toeicExamples: TenseExample[];
}

export const TENSE_GROUPS: { id: TenseGroup | 'summary'; label: string }[] = [
  { id: 'present', label: 'ปัจจุบัน' },
  { id: 'past', label: 'อดีต' },
  { id: 'future', label: 'อนาคต' },
  { id: 'summary', label: 'สรุปแพทเทิร์น' },
];

export const TENSE_DATA: TenseItem[] = [
  // ================= PRESENT =================
  {
    id: 'present-simple',
    group: 'present',
    name: 'Present Simple',
    shortLabel: 'S + V.1 (s/es)',
    affirmative: 'S + V.1 (s/es)',
    negative: 'S + do/does + not + V.0',
    question: 'Do/Does + S + V.0?',
    summary: 'ความจริงทั่วไป, กิจวัตร, ตารางเวลา',
    focus: 'เน้นความเป็นจริงหรือทำเป็นประจำ',
    extraNotes: [
      'ประธานเอกพจน์ (He / She / It) กริยาเติม -s/-es',
      'ปฏิเสธและคำถามใช้ do/does แล้วตามด้วย V.0 (ไม่ผัน)',
      'คำบอกเวลาที่เจอบ่อย: always, usually, often, every day, on Mondays',
    ],
    exceptions: [
      'ใช้พูดถึงอนาคตที่เป็นตารางเวลาแน่นอนได้ เช่น เที่ยวบิน รถไฟ ประชุม (The train leaves at 8 AM.)',
      'ถ้าประโยคใช้ is / am / are เป็นกริยาหลัก จะไม่เอา do/does มาช่วย',
    ],
    generalExamples: [
      { en: 'I drink black coffee every morning.', th: 'ฉันดื่มกาแฟดำทุกเช้า', note: 'กิจวัตรประจำวัน ใช้ drink รูป V.1' },
      { en: 'The sun rises in the east.', th: 'พระอาทิตย์ขึ้นทางทิศตะวันออก', note: 'ความจริงตามธรรมชาติ ประธานเอกพจน์ เติม -s' },
      { en: 'She does not like spicy food.', th: 'เธอไม่ชอบอาหารรสเผ็ด', note: 'ปฏิเสธประธานเอกพจน์ ใช้ does not + V.0' },
      { en: 'Do you live near here?', th: 'คุณอาศัยอยู่แถวนี้ไหม', note: 'คำถามประธาน you ใช้ Do + V.0' },
      { en: 'The library opens at 9:00 AM.', th: 'ห้องสมุดเปิดเวลา 9 โมงเช้า', note: 'ตารางเวลาเปิด-ปิดที่แน่นอน' },
    ],
    toeicExamples: [
      { en: 'The shuttle bus departs from Terminal 2 every 30 minutes.', th: 'รถชัตเทิลบัสออกจากอาคารผู้โดยสาร 2 ทุก ๆ 30 นาที', note: 'ตารางเวลาเดินรถ ใช้ Present Simple' },
      { en: 'Our company provides health insurance to all full-time staff.', th: 'บริษัทของเรามอบประกันสุขภาพให้พนักงานประจำทุกคน', note: 'นโยบาย/ข้อเท็จจริงของบริษัท' },
      { en: 'Mr. Tanaka always reviews the budget before meetings.', th: 'คุณทานากะตรวจงบประมาณก่อนประชุมเสมอ', note: 'มี always บอกความสม่ำเสมอ' },
      { en: 'The warranty does not cover accidental damage.', th: 'การรับประกันไม่ครอบคลุมความเสียหายจากอุบัติเหตุ', note: 'เงื่อนไขทั่วไปในเอกสาร TOEIC' },
      { en: 'The workshop begins promptly at 1:00 PM tomorrow.', th: 'เวิร์กชอปจะเริ่มตรงเวลาบ่ายโมงวันพรุ่งนี้', note: 'กับดัก TOEIC: มี tomorrow แต่เป็นตารางเวลาทางการ เลยใช้ Present Simple' },
    ],
  },
  {
    id: 'present-continuous',
    group: 'present',
    name: 'Present Continuous',
    shortLabel: 'S + is/am/are + V.ing',
    affirmative: 'S + is/am/are + V.ing',
    negative: 'S + is/am/are + not + V.ing',
    question: 'Is/Am/Are + S + V.ing?',
    summary: 'เหตุการณ์ที่กำลังเกิดตอนนี้ หรือแผนใกล้ ๆ',
    focus: 'เน้นความกำลังดำเนินอยู่',
    extraNotes: [
      'คำบอกเวลาที่เจอบ่อย: now, right now, at the moment, currently, today',
      'ใช้บอกเรื่องที่กำลังเปลี่ยนแปลงในช่วงนี้ได้ เช่น Prices are rising.',
    ],
    exceptions: [
      'Stative Verbs (กริยาบอกสภาพ/ความรู้สึก/ความคิด) ปกติไม่เติม -ing เช่น know, believe, understand, need, want, own, belong, seem (ให้ใช้ Present Simple แทน)',
    ],
    generalExamples: [
      { en: 'I am reading a book right now.', th: 'ฉันกำลังอ่านหนังสืออยู่ตอนนี้', note: 'กำลังทำ ณ ขณะพูด' },
      { en: 'She is cooking dinner in the kitchen.', th: 'เธอกำลังทำอาหารเย็นอยู่ในครัว', note: 'เห็นภาพกำลังดำเนินอยู่' },
      { en: 'They are not watching TV at the moment.', th: 'พวกเขาไม่ได้กำลังดูทีวีอยู่ในตอนนี้', note: 'รูปปฏิเสธ are not + V.ing' },
      { en: 'Are you waiting for the bus?', th: 'คุณกำลังรอรถเมล์อยู่หรือเปล่า', note: 'รูปคำถาม ย้าย Are ไว้หน้าประธาน' },
      { en: 'We are meeting our friends this Friday.', th: 'พวกเราจะนัดเจอเพื่อนวันศุกร์นี้', note: 'แผนที่นัดหมายไว้แน่นอนแล้วในอนาคตอันใกล้' },
    ],
    toeicExamples: [
      { en: 'The IT team is currently upgrading the office network.', th: 'ทีมไอทีกำลังอัปเกรดเครือข่ายของสำนักงานอยู่ในขณะนี้', note: 'คำใบ้ยอดฮิต: currently' },
      { en: 'We are hiring a new marketing coordinator this month.', th: 'เรากำลังเปิดรับสมัครผู้ประสานงานการตลาดคนใหม่ในเดือนนี้', note: 'โปรเจกต์/กิจกรรมที่ดำเนินอยู่ในช่วงนี้' },
      { en: 'Please keep quiet; the board is holding a meeting.', th: 'กรุณารักษาความสงบ คณะกรรมการกำลังประชุมอยู่', note: 'เหตุการณ์กำลังเกิด ณ ตอนนั้น' },
      { en: 'Ms. Chen is attending a conference in Singapore next week.', th: 'คุณเฉินจะเข้าร่วมงานประชุมที่สิงคโปร์สัปดาห์หน้า', note: 'ตารางนัดหมายที่เตรียมพร้อมแล้ว' },
      { en: 'The hotel is renovating the lobby until Friday.', th: 'โรงแรมกำลังปรับปรุงล็อบบี้ไปจนถึงวันศุกร์', note: 'งานที่กำลังดำเนินการชั่วคราว' },
    ],
  },
  {
    id: 'present-perfect',
    group: 'present',
    name: 'Present Perfect',
    shortLabel: 'S + have/has + V.3',
    affirmative: 'S + have/has + V.3',
    negative: 'S + have/has + not + V.3',
    question: 'Have/Has + S + V.3?',
    summary: 'เพิ่งจบ, ประสบการณ์, ทำมาจนถึงตอนนี้',
    focus: 'เน้นผลลัพธ์ของการกระทำที่มีต่อปัจจุบัน',
    extraNotes: [
      'คำบอกเวลาที่เจอบ่อย: already, yet, just, ever, never, recently, lately, since, for',
      'since + จุดเริ่มต้นเวลา (since 2020, since Monday)',
      'for + ระยะเวลา (for 3 years, for two weeks)',
    ],
    exceptions: [
      'ห้ามใช้กับคำระบุเวลาที่จบไปแล้วในอดีต เช่น yesterday, last week, in 2019, ago (ต้องใช้ Past Simple แทน)',
      'already มักใช้ในบอกเล่า / yet ใช้ในปฏิเสธและคำถาม (วางท้ายประโยค)',
    ],
    generalExamples: [
      { en: 'I have just finished my homework.', th: 'ฉันเพิ่งทำการบ้านเสร็จ', note: 'เพิ่งจบลงและเห็นผลตอนนี้' },
      { en: 'She has never been to Japan.', th: 'เธอไม่เคยไปประเทศญี่ปุ่นเลย', note: 'ประสบการณ์ชีวิต' },
      { en: 'We have lived here for five years.', th: 'พวกเราอาศัยอยู่ที่นี่มา 5 ปีแล้ว', note: 'เริ่มในอดีตและยังอยู่จนตอนนี้' },
      { en: 'Have you eaten lunch yet?', th: 'คุณทานข้าวเที่ยงหรือยัง', note: 'คำถามถึงความเสร็จสมบูรณ์ ใช้ yet' },
      { en: 'He has lost his keys.', th: 'เขาทำกุญแจหาย', note: 'เน้นผลในปัจจุบัน คือตอนนี้ยังหากุญแจไม่เจอ' },
    ],
    toeicExamples: [
      { en: 'The manager has already approved the travel budget.', th: 'ผู้จัดการอนุมัติงบเดินทางไปแล้ว', note: 'มี already บอกว่าเสร็จแล้ว' },
      { en: 'We have not received the signed contract yet.', th: 'เรายังไม่ได้รับสัญญาที่เซ็นแล้วเลย', note: 'ปฏิเสธคู่กับ yet เจอบ่อยมากในอีเมล' },
      { en: 'Sales have increased steadily since January.', th: 'ยอดขายเพิ่มขึ้นอย่างต่อเนื่องตั้งแต่เดือนมกราคม', note: 'มี since + จุดเวลา' },
      { en: 'Our team has worked with this supplier for over a decade.', th: 'ทีมของเราทำงานร่วมกับซัพพลายเออร์รายนี้มามากกว่าสิบปี', note: 'มี for + ระยะเวลา' },
      { en: 'Have you submitted the expense report?', th: 'คุณส่งรายงานค่าใช้จ่ายแล้วหรือยัง', note: 'ถามเช็กสถานะงานว่าเสร็จหรือยัง' },
    ],
  },
  {
    id: 'present-perfect-cont',
    group: 'present',
    name: 'Present Perfect Cont.',
    shortLabel: 'S + have/has + been + V.ing',
    affirmative: 'S + have/has + been + V.ing',
    negative: 'S + have/has + not + been + V.ing',
    question: 'Have/Has + S + been + V.ing?',
    summary: 'สิ่งที่ทำต่อเนื่องจากอดีตจนถึงตอนนี้',
    focus: 'เน้นระยะเวลาและความต่อเนื่องที่ทำอยู่',
    extraNotes: [
      'ต่างจาก Present Perfect ตรงที่ Present Perfect เน้น "เสร็จแล้ว/ผลลัพธ์" ส่วน Continuous เน้น "ทำมายาวนานแค่ไหน / ยังทำต่อเนื่องอยู่"',
      'มักคู่กับคำถาม How long...?',
    ],
    exceptions: [
      'ไม่ใช้กับ Stative Verbs เช่น know, own, like, believe (ต้องใช้ Present Perfect ธรรมดา เช่น I have known him for 5 years.)',
      'ไม่ใช้กับกริยาที่จบในเสี้ยววินาทีอย่าง finish, arrive, stop',
    ],
    generalExamples: [
      { en: 'It has been raining since morning.', th: 'ฝนตกต่อเนื่องมาตั้งแต่เช้าแล้ว', note: 'เน้นความต่อเนื่องยาวนาน' },
      { en: 'I have been waiting for you for an hour.', th: 'ฉันรอคุณมาหนึ่งชั่วโมงแล้ว', note: 'เน้นระยะเวลาที่รอ' },
      { en: 'She has been studying English all day.', th: 'เธออ่านหนังสือภาษาอังกฤษมาทั้งวันเลย', note: 'เน้นการทำไม่หยุดตลอดวัน' },
      { en: 'Have you been running? You look tired.', th: 'คุณเพิ่งไปวิ่งมาใช่ไหม ดูเหนื่อยจัง', note: 'เห็นร่องรอยของกิจกรรมที่ทำต่อเนื่องมา' },
      { en: 'They have not been sleeping well lately.', th: 'ช่วงนี้พวกเขานอนไม่ค่อยหลับเลย', note: 'สภาพที่ดำเนินต่อเนื่องในช่วงหลัง' },
    ],
    toeicExamples: [
      { en: 'The staff have been preparing for the annual conference all week.', th: 'พนักงานเตรียมงานประชุมประจำปีกันมาทั้งสัปดาห์', note: 'เน้นความต่อเนื่องตลอดสัปดาห์' },
      { en: 'We have been experiencing delays in shipping since Monday.', th: 'เราเจอปัญหาความล่าช้าในการจัดส่งต่อเนื่องมาตั้งแต่วันจันทร์', note: 'เน้นปัญหาที่ยังเกิดต่อเนื่อง' },
      { en: 'How long have you been working for this firm?', th: 'คุณทำงานให้บริษัทนี้มานานแค่ไหนแล้ว', note: 'คำถามสัมภาษณ์/TOEIC เน้นระยะเวลา' },
      { en: 'Sales representatives have been contacting clients throughout the morning.', th: 'ตัวแทนขายติดต่อลูกค้ากันมาตลอดทั้งเช้า', note: 'เน้นความถี่ต่อเนื่อง' },
      { en: 'The company has been expanding its online store over the past year.', th: 'บริษัทขยายร้านค้าออนไลน์อย่างต่อเนื่องตลอดปีที่ผ่านมา', note: 'โครงการที่ทำต่อเนื่องยาวนาน' },
    ],
  },

  // ================= PAST =================
  {
    id: 'past-simple',
    group: 'past',
    name: 'Past Simple',
    shortLabel: 'S + V.2',
    affirmative: 'S + V.2',
    negative: 'S + did + not + V.0',
    question: 'Did + S + V.0?',
    summary: 'เหตุการณ์ที่จบไปแล้วในอดีต ระบุเวลาได้',
    focus: 'เน้นข้อเท็จจริงว่าเกิดและจบแล้ว',
    extraNotes: [
      'ปฏิเสธและคำถามของกริยาแท้ใช้ did not / Did แล้วตามด้วย V.0 (ไม่ผัน)',
      'คำบอกเวลาที่เจอบ่อย: yesterday, last week/month/year, ...ago, in 2020, in March',
    ],
    exceptions: [
      'ถ้าเป็น was / were (รูปอดีตของ is/am/are) ใช้บอกความรู้สึก อาชีพ หรือสถานที่ได้เลย ไม่ต้องมี did มาช่วย',
      'กริยาบางคำไม่เติม -ed แต่เปลี่ยนรูป (go → went, buy → bought, see → saw)',
    ],
    generalExamples: [
      { en: 'I visited my grandparents last weekend.', th: 'ฉันไปเยี่ยมปู่ย่าเมื่อสุดสัปดาห์ที่ผ่านมา', note: 'มี last weekend ระบุเวลาชัดเจนในอดีต' },
      { en: 'She bought a new phone yesterday.', th: 'เธอซื้อโทรศัพท์เครื่องใหม่เมื่อวานนี้', note: 'กริยาเปลี่ยนรูป buy → bought' },
      { en: 'They did not go to the party on Friday.', th: 'พวกเขาไม่ได้ไปงานปาร์ตี้เมื่อวันศุกร์', note: 'ปฏิเสธใช้ did not + V.0' },
      { en: 'Did you finish the book?', th: 'คุณอ่านหนังสือจบหรือยัง', note: 'คำถามใช้ Did + ประธาน + V.0' },
      { en: 'He was tired after the long trip.', th: 'เขาเหนื่อยหลังจากการเดินทางไกล', note: 'ใช้ was กับความรู้สึก ไม่ต้องใช้ did' },
    ],
    toeicExamples: [
      { en: 'The company launched its new mobile app in March.', th: 'บริษัทเปิดตัวแอปมือถือตัวใหม่ในเดือนมีนาคม', note: 'ระบุเดือนในอดีตที่ผ่านไปแล้ว' },
      { en: 'Ms. Park signed the rental agreement yesterday afternoon.', th: 'คุณพาร์คเซ็นสัญญาเช่าเมื่อบ่ายวานนี้', note: 'คำใบ้ชัดเจน: yesterday afternoon' },
      { en: 'We did not receive your payment before the deadline.', th: 'เรายังไม่ได้รับการชำระเงินของคุณก่อนกำหนดส่ง', note: 'ปฏิเสธในอีเมลธุรกิจ ใช้ did not + V.0' },
      { en: 'The board approved the expansion plan two weeks ago.', th: 'คณะกรรมการอนุมัติแผนขยายกิจการเมื่อสองสัปดาห์ก่อน', note: 'มี ...ago ต้องใช้ Past Simple' },
      { en: 'When did the shipment arrive at the warehouse?', th: 'สินค้าส่งมาถึงคลังสินค้าเมื่อไหร่', note: 'คำถามหาจุดเวลาในอดีต' },
    ],
  },
  {
    id: 'past-continuous',
    group: 'past',
    name: 'Past Continuous',
    shortLabel: 'S + was/were + V.ing',
    affirmative: 'S + was/were + V.ing',
    negative: 'S + was/were + not + V.ing',
    question: 'Was/Were + S + V.ing?',
    summary: 'กำลังทำอยู่ ณ ช่วงหนึ่งของอดีต หรือมีเหตุการณ์แทรก',
    focus: 'เน้นความกำลังทำอยู่ในช่วงเวลานั้น',
    extraNotes: [
      'มักใช้คู่กับ Past Simple: กำลังทำยาว ๆ (was/were + V.ing) + เข้ามาแทรกสั้น ๆ (V.2)',
      'คำเชื่อมยอดฮิต: when, while, at 8 PM yesterday',
    ],
    exceptions: [
      'ไม่ใช้กับ Stative Verbs (know, want, understand, believe, seem) แม้จะมี when หรือ while',
      'ถ้าสองเหตุการณ์เกิดขึ้นพร้อมกันทั้งคู่ ใช้ Past Continuous ทั้งสองฝั่งคู่กับ while',
    ],
    generalExamples: [
      { en: 'I was watching a movie at 8 PM last night.', th: 'ฉันกำลังดูหนังอยู่ตอน 2 ทุ่มเมื่อคืน', note: 'ระบุเวลาเฉพาะเจาะจงในอดีต' },
      { en: 'She was cooking dinner when the phone rang.', th: 'เธอกำลังทำอาหารเย็นตอนที่โทรศัพท์ดัง', note: 'ทำอาหารอยู่ยาว ๆ + โทรศัพท์ดังแทรก' },
      { en: 'They were walking home while it was raining.', th: 'พวกเขากำลังเดินกลับบ้านขณะที่ฝนกำลังตก', note: 'เกิดพร้อมกันทั้งคู่ ใช้คู่กับ while' },
      { en: 'He was not sleeping when I got home.', th: 'เขาไม่ได้กำลังหลับอยู่ตอนฉันถึงบ้าน', note: 'รูปปฏิเสธ was not + V.ing' },
      { en: 'Were you studying when I called you?', th: 'คุณกำลังอ่านหนังสืออยู่ตอนที่ฉันโทรหาหรือเปล่า', note: 'รูปคำถาม ย้าย Were มาหน้าประธาน' },
    ],
    toeicExamples: [
      { en: 'The technician was repairing the printer when the power went out.', th: 'ช่างเทคนิคกำลังซ่อมเครื่องพิมพ์ตอนที่ไฟดับ', note: 'ซ่อมอยู่ต่อเนื่อง + ไฟดับแทรก' },
      { en: 'Mr. Lee was reviewing the contract while his assistant was taking notes.', th: 'คุณลีกำลังตรวจสัญญาขณะที่ผู้ช่วยกำลังจดบันทึก', note: 'ทำคู่ขนานกันทั้งสองฝั่ง' },
      { en: 'At 10 AM yesterday, the team was presenting the quarterly results.', th: 'ตอน 10 โมงเช้าเมื่อวาน ทีมกำลังนำเสนอผลประกอบการรายไตรมาส', note: 'มีจุดเวลาชัดเจนในอดีต' },
      { en: 'Many customers were waiting in line before the store opened.', th: 'ลูกค้าหลายคนกำลังต่อแถวรอก่อนที่ร้านจะเปิด', note: 'เห็นภาพความต่อเนื่องก่อนเกิดเหตุการณ์ opened' },
      { en: 'We were still discussing the budget when the director joined the meeting.', th: 'พวกเรายังกำลังคุยเรื่องงบประมาณอยู่ตอนที่ผู้อำนวยการเข้าร่วมประชุม', note: 'คุยค้างอยู่ + เดินเข้ามาแทรก' },
    ],
  },
  {
    id: 'past-perfect',
    group: 'past',
    name: 'Past Perfect',
    shortLabel: 'S + had + V.3',
    affirmative: 'S + had + V.3',
    negative: 'S + had + not + V.3',
    question: 'Had + S + V.3?',
    summary: 'เหตุการณ์ที่เกิดและจบก่อนอีกเหตุการณ์ในอดีต',
    focus: 'เน้นลำดับเวลาว่าอันนี้เกิดก่อน/เสร็จก่อน',
    extraNotes: [
      'ประธานทุกตัวใช้ had ตัวเดียวทั้งหมด',
      'สูตรคู่ใน TOEIC: เกิดก่อน/จบก่อน (had + V.3) vs เกิดทีหลัง (V.2)',
      'คำบอกเวลาที่เจอบ่อย: before, after, by the time, until, already',
    ],
    exceptions: [
      'ไม่จำเป็นต้องใช้เดี่ยว ๆ ถ้ามีแค่เหตุการณ์เดียวในอดีต ให้ใช้ Past Simple ธรรมดา',
      'ถ้าใช้ before หรือ after ที่ลำดับเวลาชัดอยู่แล้ว ภาษาพูดบางครั้งใช้ Past Simple ทั้งคู่ได้ แต่ในข้อสอบ TOEIC มักเน้นคู่ had + V.3',
    ],
    generalExamples: [
      { en: 'The train had already left when I arrived at the station.', th: 'รถไฟออกไปแล้วตอนที่ฉันไปถึงสถานี', note: 'รถไฟออกก่อน → ฉันไปถึงทีหลัง' },
      { en: 'She had finished dinner before he got home.', th: 'เธอกินข้าวเย็นเสร็จก่อนที่เขาจะถึงบ้าน', note: 'กินเสร็จก่อน → เขากลับถึงบ้าน' },
      { en: 'I had never seen snow until I visited Korea.', th: 'ฉันไม่เคยเห็นหิมะมาก่อนเลยจนกระทั่งไปเที่ยวเกาหลี', note: 'ประสบการณ์ก่อนจุดหนึ่งในอดีต' },
      { en: 'They had not cleaned the room before the guests came.', th: 'พวกเขายังไม่ได้ทำความสะอาดห้องก่อนแขกมา', note: 'ปฏิเสธ had not + V.3' },
      { en: 'Had you met him before the wedding?', th: 'คุณเคยเจอเขามาก่อนงานแต่งไหม', note: 'คำถามย้าย Had มาหน้าประธาน' },
    ],
    toeicExamples: [
      { en: 'By the time we arrived, the conference had already started.', th: 'พอพวกเราไปถึง งานประชุมก็เริ่มไปแล้ว', note: 'คำใบ้คลาสสิก: By the time + V.2, อีกฝั่งใช้ had + V.3' },
      { en: 'Ms. Adams had worked at a bank for five years before she joined our firm.', th: 'คุณอดัมส์ทำงานที่ธนาคารมา 5 ปีก่อนจะมาร่วมงานกับบริษัทเรา', note: 'ทำจบไปแล้วก่อนย้ายมาที่นี่' },
      { en: 'The staff had sent out the invitations before the venue was changed.', th: 'พนักงานส่งบัตรเชิญออกไปแล้วก่อนที่สถานที่จะถูกเปลี่ยน', note: 'ส่งออกก่อน → เปลี่ยนสถานที่ทีหลัง' },
      { en: 'They had not received the invoice until the supplier called.', th: 'พวกเขายังไม่ได้รับใบแจ้งหนี้จนกระทั่งซัพพลายเออร์โทรมา', note: 'เน้นสถานะก่อนเหตุการณ์ called' },
      { en: 'After the manager had approved the design, production began immediately.', th: 'หลังจากผู้จัดการอนุมัติแบบแล้ว การผลิตก็เริ่มทันที', note: 'อนุมัติเสร็จก่อน → เริ่มผลิต' },
    ],
  },
  {
    id: 'past-perfect-cont',
    group: 'past',
    name: 'Past Perfect Cont.',
    shortLabel: 'S + had + been + V.ing',
    affirmative: 'S + had + been + V.ing',
    negative: 'S + had + not + been + V.ing',
    question: 'Had + S + been + V.ing?',
    summary: 'สิ่งที่ทำต่อเนื่องมาก่อนอีกเหตุการณ์ในอดีต',
    focus: 'เน้นระยะเวลาที่ทำต่อเนื่องก่อนมีจุดตัด',
    extraNotes: [
      'ต่างจาก Past Perfect ตรงที่เน้น "ทำต่อเนื่องมานานแค่ไหนก่อนเกิดอีกเรื่องในอดีต"',
      'ประธานทุกตัวใช้ had been + V.ing',
    ],
    exceptions: [
      'ไม่ใช้กับ Stative Verbs (know, own, like, believe) — ต้องใช้ Past Perfect (had known)',
      'ถ้าบอกจำนวนครั้งที่ชัดเจน (เช่น sent 5 emails) ให้ใช้ Past Perfect แทน',
    ],
    generalExamples: [
      { en: 'I had been waiting for two hours before the bus finally arrived.', th: 'ฉันรอมา 2 ชั่วโมงแล้วก่อนที่รถเมล์จะมาถึง', note: 'เน้นระยะเวลาที่รอต่อเนื่อง' },
      { en: 'She was tired because she had been running for an hour.', th: 'เธอเหนื่อยเพราะเธอวิ่งต่อเนื่องมา 1 ชั่วโมง', note: 'ผลในอดีตจากสิ่งที่ทำต่อเนื่องมา' },
      { en: 'The road was wet because it had been raining all night.', th: 'ถนนเปียกเพราะฝนตกต่อเนื่องมาทั้งคืน', note: 'ร่องรอยในอดีต' },
      { en: 'He had been studying English for three years before he moved to London.', th: 'เขาเรียนภาษาอังกฤษมา 3 ปีก่อนย้ายไปลอนดอน', note: 'สะสมระยะเวลาก่อนย้าย' },
      { en: 'Had you been working there long before you quit?', th: 'คุณทำงานที่นั่นมานานแค่ไหนแล้วก่อนลาออก', note: 'คำถามเน้นระยะเวลาก่อนอีกจุดในอดีต' },
    ],
    toeicExamples: [
      { en: 'The IT team had been testing the new system for weeks before the official launch.', th: 'ทีมไอทีทดสอบระบบใหม่กันมาหลายสัปดาห์ก่อนเปิดตัวจริง', note: 'ทำต่อเนื่องเป็นสัปดาห์ก่อนวันเปิดตัว' },
      { en: 'Mr. Gomez had been managing the regional office for six years before his promotion.', th: 'คุณโกเมซบริหารสำนักงานภูมิภาคมา 6 ปีก่อนได้รับการเลื่อนตำแหน่ง', note: 'เน้นระยะเวลาก่อนเลื่อนตำแหน่ง' },
      { en: 'Employees had been requesting better parking facilities for months before the lot expanded.', th: 'พนักงานเรียกร้องที่จอดรถที่ดีขึ้นกันมาหลายเดือนก่อนที่ลานจอดจะขยาย', note: 'ทำต่อเนื่องเป็นเดือน ๆ' },
      { en: 'We had been negotiating the terms for hours before both sides reached an agreement.', th: 'เราเจรจาเงื่อนไขกันมาหลายชั่วโมงก่อนทั้งสองฝ่ายจะตกลงกันได้', note: 'เน้นระยะเวลาที่เจรจา' },
      { en: 'The customer service desk had been handling complaints all morning before the issue was fixed.', th: 'แผนกบริการลูกค้ารับมือคำร้องเรียนกันมาตลอดทั้งเช้าก่อนปัญหาจะถูกแก้ไข', note: 'เน้นความต่อเนื่องจนถึงจุดที่แก้ไขได้' },
    ],
  },

  // ================= FUTURE =================
  {
    id: 'future-simple',
    group: 'future',
    name: 'Future Simple',
    shortLabel: 'S + will + V.0',
    affirmative: 'S + will + V.0',
    negative: 'S + will + not + V.0',
    question: 'Will + S + V.0?',
    summary: 'ตัดสินใจทันที, คาดการณ์, สัญญา, ข้อเสนอ',
    focus: 'เน้นความตั้งใจหรือสิ่งที่จะเกิดขึ้น',
    extraNotes: [
      'ประธานทุกตัวใช้ will + V.0 (รูปตั้งต้นไม่ผัน)',
      'คำบอกเวลาที่เจอบ่อย: tomorrow, next week/month/year, soon, in the future, later',
    ],
    exceptions: [
      'หลังคำเชื่อมเวลา (when, before, after, until, as soon as, by the time) และเงื่อนไข (if, unless) ห้ามใส่ will ให้ใช้ Present Simple แทน',
      'ถ้าเป็นแผนที่วางไว้ล่วงหน้าแล้ว มักใช้ be going to + V.0 มากกว่า will',
    ],
    generalExamples: [
      { en: 'I will help you carry those bags.', th: 'ฉันจะช่วยคุณถือกระเป๋าพวกนั้นเอง', note: 'ตัดสินใจเสนอตัวช่วยทันที' },
      { en: 'It will probably rain this evening.', th: 'เย็นนี้ฝนอาจจะตก', note: 'คาดการณ์อนาคต' },
      { en: 'She will not be at home tomorrow.', th: 'พรุ่งนี้เธอจะไม่อยู่บ้าน', note: 'รูปปฏิเสธ will not + V.0' },
      { en: 'Will you join us for dinner tonight?', th: 'คืนนี้คุณจะไปทานมื้อเย็นกับเราไหม', note: 'รูปคำถาม ย้าย Will มาหน้าประธาน' },
      { en: 'I promise I will call you as soon as I arrive.', th: 'ฉันสัญญาว่าจะโทรหาคุณทันทีที่ไปถึง', note: 'คำสัญญา + หลัง as soon as ใช้ Present Simple' },
    ],
    toeicExamples: [
      { en: 'The company will announce the new policy next Monday.', th: 'บริษัทจะประกาศนโยบายใหม่ในวันจันทร์หน้า', note: 'คำบอกเวลาชัดเจน: next Monday' },
      { en: 'We will send you the confirmation email shortly.', th: 'เราจะส่งอีเมลยืนยันให้คุณในอีกสักครู่', note: 'คำสัญญา/การตอบกลับในอีเมลธุรกิจ' },
      { en: 'If you submit the form today, you will receive a discount.', th: 'หากคุณส่งแบบฟอร์มวันนี้ คุณจะได้รับส่วนลด', note: 'If-clause Type 1: if + V.1, will + V.0' },
      { en: 'The annual seminar will not take place this year.', th: 'งานสัมมนาประจำปีจะไม่จัดขึ้นในปีนี้', note: 'ปฏิเสธ will not + V.0' },
      { en: 'When will the shipment reach the main office?', th: 'สินค้าจะมาถึงสำนักงานใหญ่เมื่อไหร่', note: 'คำถามหาเวลาในอนาคต' },
    ],
  },
  {
    id: 'future-continuous',
    group: 'future',
    name: 'Future Continuous',
    shortLabel: 'S + will + be + V.ing',
    affirmative: 'S + will + be + V.ing',
    negative: 'S + will + not + be + V.ing',
    question: 'Will + S + be + V.ing?',
    summary: 'กำลังจะทำอยู่ ณ ช่วงเวลาหนึ่งในอนาคต',
    focus: 'เน้นความกำลังดำเนินอยู่ ณ จุดเวลานั้น',
    extraNotes: [
      'ประธานทุกตัวใช้ will be + V.ing',
      'คำบอกเวลาที่เจอบ่อย: at this time tomorrow, at 10 AM next Monday, all day tomorrow',
    ],
    exceptions: [
      'ไม่ใช้กับ Stative Verbs (know, want, believe, understand, seem) แม้จะมีจุดเวลาในอนาคตระบุชัดเจน',
    ],
    generalExamples: [
      { en: 'At this time tomorrow, I will be flying to Tokyo.', th: 'เวลานี้ในวันพรุ่งนี้ ฉันคงกำลังบินไปโตเกียวอยู่', note: 'ระบุจุดเวลาชัดเจนในอนาคต' },
      { en: 'She will be working all morning next Saturday.', th: 'เธอจะกำลังทำงานตลอดช่วงเช้าวันเสาร์หน้า', note: 'เน้นความต่อเนื่องในช่วงเวลา' },
      { en: 'We will be waiting for you at the cafe.', th: 'พวกเราจะรอคุณอยู่ที่ร้านกาแฟนะ', note: 'ภาพที่กำลังเกิดขึ้นเมื่ออีกฝ่ายมาถึง' },
      { en: 'They will not be staying at the hotel tonight.', th: 'คืนนี้พวกเขาจะไม่ได้พักอยู่ที่โรงแรม', note: 'รูปปฏิเสธ will not be + V.ing' },
      { en: 'Will you be using the car this afternoon?', th: 'บ่ายนี้คุณจะกำลังใช้รถอยู่หรือเปล่า', note: 'ถามอย่างสุภาพเพื่อขอใช้ต่อ' },
    ],
    toeicExamples: [
      { en: 'At 2 PM tomorrow, the director will be meeting with investors.', th: 'ตอนบ่ายสองพรุ่งนี้ ผู้อำนวยการจะกำลังประชุมกับนักลงทุนอยู่', note: 'มีจุดเวลาชัดเจนในอนาคต' },
      { en: 'Our team will be attending the trade show in Bangkok next week.', th: 'ทีมของเราจะเข้าร่วมงานแสดงสินค้าที่กรุงเทพฯ สัปดาห์หน้า', note: 'กิจกรรมที่จะดำเนินต่อเนื่องช่วงสัปดาห์หน้า' },
      { en: 'Please note that the IT staff will be updating the server tonight.', th: 'โปรดทราบว่าเจ้าหน้าที่ไอทีจะกำลังอัปเดตเซิร์ฟเวอร์คืนนี้', note: 'ประกาศแจ้งกำหนดการล่วงหน้า' },
      { en: 'Ms. Wong will be serving as acting manager while Mr. Sato is away.', th: 'คุณหว่องจะทำหน้าที่รักษาการผู้จัดการระหว่างที่คุณซาโตะไม่อยู่', note: 'ทำหน้าที่ต่อเนื่องในช่วงเวลานั้น' },
      { en: 'The store will be offering special discounts throughout the weekend.', th: 'ทางร้านจะจัดโปรโมชันส่วนลดพิเศษตลอดช่วงสุดสัปดาห์', note: 'กิจกรรมที่ดำเนินยาวตลอดช่วงเวลา' },
    ],
  },
  {
    id: 'future-perfect',
    group: 'future',
    name: 'Future Perfect',
    shortLabel: 'S + will + have + V.3',
    affirmative: 'S + will + have + V.3',
    negative: 'S + will + not + have + V.3',
    question: 'Will + S + have + V.3?',
    summary: 'จะเสร็จก่อนถึงจุดเวลาหนึ่งในอนาคต',
    focus: 'เน้นผลลัพธ์หรือความเสร็จสมบูรณ์ก่อนกำหนด',
    extraNotes: [
      'ประธานทุกตัวใช้ will have + V.3',
      'คำใบ้ยอดฮิตใน TOEIC: by + เวลาในอนาคต (by Friday, by next month, by the end of the year)',
    ],
    exceptions: [
      'หลัง by the time ให้ใช้ Present Simple เสมอ (ห้ามใช้ will) เช่น By the time you arrive, we will have finished.',
    ],
    generalExamples: [
      { en: 'I will have finished my homework by 8 PM.', th: 'ฉันจะทำการบ้านเสร็จก่อน 2 ทุ่ม', note: 'มี by 8 PM = เสร็จก่อนกำหนด' },
      { en: 'She will have left the office by the time you arrive.', th: 'เธอคงออกจากออฟฟิศไปแล้วตอนที่คุณมาถึง', note: 'เสร็จก่อนเหตุการณ์ arrive' },
      { en: 'By next year, we will have saved enough money.', th: 'ภายในปีหน้า เราจะเก็บเงินได้มากพอแล้ว', note: 'เน้นผลลัพธ์ครบตามเป้าก่อนถึงปีหน้า' },
      { en: 'They will not have completed the project by Friday.', th: 'พวกเขาคงทำโปรเจกต์ไม่เสร็จทันวันศุกร์', note: 'รูปปฏิเสธ will not have + V.3' },
      { en: 'Will you have read the book before the class starts?', th: 'คุณจะอ่านหนังสือจบก่อนเริ่มคลาสไหม', note: 'คำถามเช็กความเสร็จก่อนจุดเวลา' },
    ],
    toeicExamples: [
      { en: 'By the end of this quarter, sales will have reached our target.', th: 'ภายในสิ้นไตรมาสนี้ ยอดขายจะบรรลุเป้าหมายของเรา', note: 'คำใบ้ชัดเจน: By the end of...' },
      { en: 'The contractors will have completed the renovation by June.', th: 'ผู้รับเหมาจะปรับปรุงอาคารเสร็จภายในเดือนมิถุนายน', note: 'เสร็จสมบูรณ์ก่อนจุดเวลา by June' },
      { en: 'By the time the CEO returns, the staff will have prepared the report.', th: 'พอซีอีโอกลับมา พนักงานจะจัดเตรียมรายงานเสร็จเรียบร้อยแล้ว', note: 'By the time + V.1, อีกฝั่ง will have + V.3' },
      { en: 'We will have reviewed all applications by next Monday.', th: 'เราจะตรวจใบสมัครทั้งหมดเสร็จภายในวันจันทร์หน้า', note: 'ระบุเดดไลน์ความเสร็จสมบูรณ์' },
      { en: 'By 2028, the company will have opened five new branches.', th: 'ภายในปี 2028 บริษัทจะเปิดสาขาใหม่ครบ 5 สาขา', note: 'เน้นจำนวนผลลัพธ์ก่อนปีที่กำหนด' },
    ],
  },
  {
    id: 'future-perfect-cont',
    group: 'future',
    name: 'Future Perfect Cont.',
    shortLabel: 'S + will + have + been + V.ing',
    affirmative: 'S + will + have + been + V.ing',
    negative: 'S + will + not + have + been + V.ing',
    question: 'Will + S + have + been + V.ing?',
    summary: 'ทำต่อเนื่องไปจนครบจุดเวลาหนึ่งในอนาคต',
    focus: 'เน้นระยะเวลาที่ทำต่อเนื่องสะสมไว้',
    extraNotes: [
      'ประธานทุกตัวใช้ will have been + V.ing',
      'มักเจอคำบอกเวลา 2 จุดคู่กันเสมอ: by + จุดเวลาในอนาคต คู่กับ for + ระยะเวลา',
    ],
    exceptions: [
      'ไม่ใช้กับ Stative Verbs (know, own, belong, believe) — ต้องใช้ Future Perfect ธรรมดา',
      'ใน TOEIC มักออกเทียบระหว่าง "เสร็จแล้ว (will have V.3)" กับ "ทำต่อเนื่องครบกี่ปี (will have been V.ing)"',
    ],
    generalExamples: [
      { en: 'By 6 PM, I will have been studying for four hours.', th: 'พอถึง 6 โมงเย็น ฉันก็จะอ่านหนังสือครบ 4 ชั่วโมงพอดี', note: 'คู่ By + for เน้นระยะเวลา' },
      { en: 'Next month, she will have been living here for two years.', th: 'เดือนหน้า เธอก็จะอยู่ที่นี่ครบ 2 ปีแล้ว', note: 'นับระยะเวลาต่อเนื่องไปถึงเดือนหน้า' },
      { en: 'By noon, they will have been driving for five hours.', th: 'พอถึงเที่ยง พวกเขาก็จะขับรถติดต่อกันครบ 5 ชั่วโมง', note: 'เน้นความต่อเนื่องสะสม' },
      { en: 'We will have been waiting for an hour by the time the train arrives.', th: 'เราจะรอครบ 1 ชั่วโมงพอดีตอนที่รถไฟมาถึง', note: 'เน้นเวลารอก่อนเหตุการณ์ arrives' },
      { en: 'How long will you have been working here by December?', th: 'พอถึงเดือนธันวาคม คุณจะทำงานที่นี่ครบกี่ปีแล้ว', note: 'คำถามเน้นระยะเวลาสะสม' },
    ],
    toeicExamples: [
      { en: 'By December, Mr. Tanaka will have been working here for ten years.', th: 'ภายในเดือนธันวาคม คุณทานากะจะทำงานที่นี่ครบ 10 ปี', note: 'แพทเทิร์น TOEIC ยอดฮิต: By + for' },
      { en: 'By the end of this week, the team will have been testing the app for a month.', th: 'พอสิ้นสัปดาห์นี้ ทีมจะทดสอบแอปนี้ต่อเนื่องมาครบ 1 เดือน', note: 'เน้นระยะเวลาการทำงาน' },
      { en: 'Next July, Ms. Kim will have been leading the department for five years.', th: 'กรกฎาคมหน้า คุณคิมจะเป็นหัวหน้าแผนกนี้ครบ 5 ปี', note: 'นับอายุงานต่อเนื่องไปถึงอนาคต' },
      { en: 'By the time the merger finishes, both firms will have been negotiating for two years.', th: 'พอการควบรวมกิจการเสร็จ ทั้งสองบริษัทก็จะเจรจากันมาครบ 2 ปี', note: 'เน้นเวลาที่เจรจาสะสม' },
      { en: 'By 5 PM, the technicians will have been repairing the server for six hours.', th: 'พอถึง 5 โมงเย็น ช่างเทคนิคก็จะซ่อมเซิร์ฟเวอร์ติดต่อกันครบ 6 ชั่วโมง', note: 'เน้นระยะเวลาที่ลงมือทำ' },
    ],
  },
];

export const PATTERN_SUMMARY = [
  {
    name: 'Simple',
    formula: 'V.1 / V.2 / will + V.0',
    desc: 'เน้นข้อเท็จจริง กิจวัตร จบแล้ว หรือจะเกิด',
  },
  {
    name: 'Continuous',
    formula: 'be + V.ing',
    desc: 'เน้นความกำลังดำเนินอยู่',
  },
  {
    name: 'Perfect',
    formula: 'have / has / had + V.3',
    desc: 'เน้นผลลัพธ์ ความเสร็จสมบูรณ์ หรือลำดับก่อนหลัง',
  },
  {
    name: 'Perfect Continuous',
    formula: 'have / has / had + been + V.ing',
    desc: 'เน้นระยะเวลาและความต่อเนื่องที่ทำสะสม',
  },
];

export const CONFUSED_PAIRS = [
  {
    pair: 'Past Simple vs Present Perfect',
    tip: 'มีคำระบุอดีตชัดเจน (yesterday, last week, ago, in 2020) → Past Simple (V.2) | มี since, for, already, yet, recently → Present Perfect (have/has + V.3)',
  },
  {
    pair: 'Present Perfect vs Present Perfect Cont.',
    tip: 'เน้น "เสร็จแล้ว/ผลลัพธ์" → Perfect (have/has + V.3) | เน้น "ทำมายาวนานแค่ไหน" → Perfect Cont. (have/has + been + V.ing)',
  },
  {
    pair: 'คำเชื่อมเวลา/เงื่อนไข + อนาคต',
    tip: 'หลัง when, before, after, until, by the time, as soon as, if, unless ให้ใช้ Present Simple เสมอ (ห้ามใส่ will)',
  },
];
export const TENSE_CONTRACTIONS: Record<string, TenseContraction[]> = {
  'present-simple': [
    { short: "don't", full: 'do not' },
    { short: "doesn't", full: 'does not' },
    { short: "isn't", full: 'is not' },
    { short: "aren't", full: 'are not' },
  ],
  'present-continuous': [
    { short: "I'm", full: 'I am' },
    { short: "he's / she's", full: 'he is / she is', speakText: "he's" },
    { short: "isn't", full: 'is not' },
    { short: "aren't", full: 'are not' },
  ],
  'present-perfect': [
    { short: "I've / we've", full: 'I have / we have', speakText: "I've" },
    { short: "he's / she's", full: 'he has / she has', speakText: "she's" },
    { short: "haven't", full: 'have not' },
    { short: "hasn't", full: 'has not' },
  ],
  'present-perfect-cont': [
    { short: "I've been", full: 'I have been' },
    { short: "she's been", full: 'she has been' },
    { short: "haven't been", full: 'have not been' },
    { short: "hasn't been", full: 'has not been' },
  ],
  'past-simple': [
    { short: "didn't", full: 'did not' },
    { short: "wasn't", full: 'was not' },
    { short: "weren't", full: 'were not' },
  ],
  'past-continuous': [
    { short: "wasn't", full: 'was not' },
    { short: "weren't", full: 'were not' },
  ],
  'past-perfect': [
    { short: "I'd / she'd", full: 'I had / she had', speakText: "I'd" },
    { short: "hadn't", full: 'had not' },
  ],
  'past-perfect-cont': [
    { short: "I'd been", full: 'I had been' },
    { short: "hadn't been", full: 'had not been' },
  ],
  'future-simple': [
    { short: "I'll / we'll", full: 'I will / we will', speakText: "I'll" },
    { short: "won't", full: 'will not' },
  ],
  'future-continuous': [
    { short: "I'll be", full: 'I will be' },
    { short: "won't be", full: 'will not be' },
  ],
  'future-perfect': [
    { short: "I'll have", full: 'I will have' },
    { short: "won't have", full: 'will not have' },
  ],
  'future-perfect-cont': [
    { short: "I'll have been", full: 'I will have been' },
    { short: "won't have been", full: 'will not have been' },
  ],
};

export const TENSE_POPUP_IDS: Record<string, string[]> = {
  'present-simple': ['s-es-rules', 'v0-rule'],
  'present-continuous': ['stative-verbs'],
  'present-perfect': ['since-for'],
  'present-perfect-cont': ['stative-verbs', 'since-for'],
  'past-simple': ['v0-rule'],
  'past-continuous': ['stative-verbs'],
  'past-perfect-cont': ['stative-verbs'],
  'future-simple': ['no-will-time'],
  'future-continuous': ['stative-verbs'],
  'future-perfect': ['no-will-time'],
  'future-perfect-cont': ['stative-verbs'],
};

export const GRAMMAR_POPUPS: Record<string, GrammarPopupTopic> = {
  's-es-rules': {
    id: 's-es-rules',
    title: 'กฎการเติม -s / -es ท้ายกริยา',
    points: [
      'กริยาทั่วไปเติม -s ได้เลย (รวมถึงคำลงท้ายด้วย -f / -fe)',
      'ลงท้ายด้วย -s, -ss, -sh, -ch, -x, -o ให้เติม -es',
      'ลงท้ายด้วย พยัญชนะ + y ให้เปลี่ยน y เป็น i แล้วเติม -es',
      'ลงท้ายด้วย สระ + y เติม -s ได้เลย',
      'คำเปลี่ยนรูปพิเศษ: have → has, be → is / am / are',
    ],
    examples: [
      { en: 'work → works / watch → watches', th: 'ทำงาน / ดู' },
      { en: 'study → studies / play → plays', th: 'เรียน / เล่น' },
    ],
  },
  'v0-rule': {
    id: 'v0-rule',
    title: 'V.0 (กริยารูปตั้งต้นไม่ผัน) คืออะไร?',
    points: [
      'V.0 คือรูปดั้งเดิมของคำกริยา ไม่เติม -s, -es, -ed หรือ -ing',
      'ต้องใช้ V.0 เสมอหลัง do / does / did และ modal verbs (will, can, should, must)',
    ],
    examples: [
      { en: 'She does not like coffee. (ไม่ใช่ likes)', th: 'เธอไม่ชอบกาแฟ' },
      { en: 'Did you go yesterday? (ไม่ใช่ went)', th: 'เมื่อวานคุณไปไหม' },
    ],
  },
  'stative-verbs': {
    id: 'stative-verbs',
    title: 'Stative Verbs (กริยาที่ไม่นิยมเติม -ing)',
    points: [
      'เป็นกริยาบอกสภาพ ความรู้ ความรู้สึก หรือความเป็นเจ้าของ ไม่ใช่การกระทำที่มองเห็นได้',
      'เช่น know, believe, understand, want, need, like, love, own, belong, seem',
      'ให้ใช้รูป Simple แทน Continuous และ Perfect แทน Perfect Continuous',
    ],
    examples: [
      { en: 'I know the answer. (ไม่ใช่ am knowing)', th: 'ฉันรู้คำตอบ' },
      { en: 'I have known him for 5 years.', th: 'ฉันรู้จักเขามา 5 ปีแล้ว' },
    ],
  },
  'since-for': {
    id: 'since-for',
    title: 'แยก since กับ for ให้เป๊ะ',
    points: [
      'since + จุดเริ่มต้นเวลา (บอกว่าเริ่มเมื่อไหร่)',
      'for + ระยะเวลา (บอกจำนวนเวลาที่ผ่านไป)',
    ],
    examples: [
      { en: 'since 2020 / since Monday / since morning', th: 'ตั้งแต่ปี 2020 / วันจันทร์ / เช้า' },
      { en: 'for 3 years / for two weeks / for an hour', th: 'เป็นเวลา 3 ปี / 2 สัปดาห์ / 1 ชั่วโมง' },
    ],
  },
  'no-will-time': {
    id: 'no-will-time',
    title: 'กฎเหล็กคำเชื่อมเวลา/เงื่อนไข (ห้ามใส่ will)',
    points: [
      'หลังคำเชื่อมเวลา: when, before, after, until, as soon as, by the time',
      'หลังคำเชื่อมเงื่อนไข: if, unless',
      'แม้ความหมายจะเป็นอนาคต ให้ใช้ Present Simple แทนเสมอ',
    ],
    examples: [
      { en: 'I will call you when I arrive.', th: 'ฉันจะโทรหาคุณเมื่อไปถึง' },
      { en: 'By the time you arrive, we will have finished.', th: 'พอคุณมาถึง เราคงทำเสร็จแล้ว' },
    ],
  },
};
