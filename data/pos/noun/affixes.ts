export interface NounAffixItem {
  id: string;
  token: string;
  kind: 'prefix' | 'suffix';
  group: string;
  meaning: string;
  toeicHighFreq?: boolean;
  examples: [string, string][]; // [คำศัพท์, การแยกคำ · คำแปลไทย]
}

export const NOUN_AFFIX_ITEMS: NounAffixItem[] = [
  // ================= SUFFIX =================
  // กลุ่มสภาวะ / การกระทำ / แนวคิด
  {
    id: 'suf-tion',
    token: '-tion / -sion',
    kind: 'suffix',
    group: 'สภาวะ / การกระทำ / แนวคิด',
    meaning: 'การกระทำ ภาวะ หรือผลลัพธ์',
    toeicHighFreq: true,
    examples: [
      ['action', 'act + -ion · การกระทำ'],
      ['decision', 'decide → decision · การตัดสินใจ'],
      ['permission', 'permit → permission · การอนุญาต'],
      ['presentation', 'present + -ation · การนำเสนอ'],
    ],
  },
  {
    id: 'suf-ment',
    token: '-ment',
    kind: 'suffix',
    group: 'สภาวะ / การกระทำ / แนวคิด',
    meaning: 'ผลลัพธ์ กระบวนการ หรือระบบ',
    toeicHighFreq: true,
    examples: [
      ['deployment', 'deploy + -ment · การติดตั้งใช้งาน'],
      ['agreement', 'agree + -ment · ข้อตกลง'],
      ['development', 'develop + -ment · การพัฒนา'],
      ['management', 'manage + -ment · การจัดการ'],
    ],
  },
  {
    id: 'suf-ance-ence',
    token: '-ance / -ence',
    kind: 'suffix',
    group: 'สภาวะ / การกระทำ / แนวคิด',
    meaning: 'สภาวะ การกระทำ หรือคุณสมบัติ',
    toeicHighFreq: true,
    examples: [
      ['performance', 'perform + -ance · ผลการปฏิบัติงาน'],
      ['attendance', 'attend + -ance · การเข้าร่วม'],
      ['difference', 'differ + -ence · ความแตกต่าง'],
      ['preference', 'prefer + -ence · ความชอบ/ตัวเลือกที่ต้องการ'],
    ],
  },
  {
    id: 'suf-ness',
    token: '-ness',
    kind: 'suffix',
    group: 'สภาวะ / การกระทำ / แนวคิด',
    meaning: 'สภาวะ คุณสมบัติ (นามธรรม)',
    examples: [
      ['readiness', 'ready + -ness · ความพร้อม'],
      ['awareness', 'aware + -ness · การตระหนักรู้'],
      ['kindness', 'kind + -ness · ความใจดี'],
    ],
  },
  {
    id: 'suf-ity',
    token: '-ity / -ty',
    kind: 'suffix',
    group: 'สภาวะ / การกระทำ / แนวคิด',
    meaning: 'คุณภาพหรือสภาวะ',
    toeicHighFreq: true,
    examples: [
      ['quality', 'คุณภาพ'],
      ['security', 'secure + -ity · ความปลอดภัย'],
      ['productivity', 'productive + -ity · ผลิตภาพ'],
    ],
  },
  {
    id: 'suf-al',
    token: '-al',
    kind: 'suffix',
    group: 'สภาวะ / การกระทำ / แนวคิด',
    meaning: 'การกระทำ (บางคำเป็นได้ทั้ง Noun และ Adj)',
    toeicHighFreq: true,
    examples: [
      ['approval', 'approve + -al · การอนุมัติ'],
      ['arrival', 'arrive + -al · การมาถึง'],
      ['proposal', 'propose + -al · ข้อเสนอ'],
      ['renewal', 'renew + -al · การต่ออายุ'],
    ],
  },
  {
    id: 'suf-ure',
    token: '-ure / -ture',
    kind: 'suffix',
    group: 'สภาวะ / การกระทำ / แนวคิด',
    meaning: 'กระบวนการ ผลลัพธ์ หรือสภาวะ',
    examples: [
      ['procedure', 'ขั้นตอน/ระเบียบปฏิบัติ'],
      ['failure', 'fail + -ure · ความล้มเหลว'],
      ['signature', 'sign + -ature · ลายเซ็น'],
      ['departure', 'depart + -ure · การออกเดินทาง'],
    ],
  },
  {
    id: 'suf-cy',
    token: '-cy',
    kind: 'suffix',
    group: 'สภาวะ / การกระทำ / แนวคิด',
    meaning: 'สภาวะ ความเป็น... หรือระดับ',
    examples: [
      ['accuracy', 'accurate → accuracy · ความแม่นยำ'],
      ['efficiency', 'efficient → efficiency · ประสิทธิภาพ'],
      ['privacy', 'private → privacy · ความเป็นส่วนตัว'],
      ['urgency', 'urgent → urgency · ความเร่งด่วน'],
    ],
  },
  {
    id: 'suf-ship',
    token: '-ship',
    kind: 'suffix',
    group: 'สภาวะ / การกระทำ / แนวคิด',
    meaning: 'สถานะ ตำแหน่ง หรือความสัมพันธ์',
    examples: [
      ['leadership', 'leader + -ship · ภาวะผู้นำ'],
      ['membership', 'member + -ship · การเป็นสมาชิก'],
      ['relationship', 'relation + -ship · ความสัมพันธ์'],
      ['partnership', 'partner + -ship · หุ้นส่วน/ความร่วมมือ'],
    ],
  },
  {
    id: 'suf-age',
    token: '-age',
    kind: 'suffix',
    group: 'สภาวะ / การกระทำ / แนวคิด',
    meaning: 'ปริมาณ ผลลัพธ์ หรือการกระทำ',
    examples: [
      ['storage', 'store + -age · การจัดเก็บ/คลัง'],
      ['usage', 'use + -age · การใช้งาน'],
      ['shortage', 'short + -age · การขาดแคลน'],
      ['package', 'pack + -age · พัสดุ/แพ็กเกจ'],
    ],
  },
  {
    id: 'suf-sis',
    token: '-sis',
    kind: 'suffix',
    group: 'สภาวะ / การกระทำ / แนวคิด',
    meaning: 'กระบวนการหรือภาวะ (พหูพจน์เปลี่ยนเป็น -ses)',
    toeicHighFreq: true,
    examples: [
      ['analysis', 'analy- + -sis · การวิเคราะห์'],
      ['analyses', 'พหูพจน์ของ analysis · ผลการวิเคราะห์หลายชุด'],
      ['diagnosis', 'diagno- + -sis · การวินิจฉัย'],
      ['crisis', 'cri- + -sis · วิกฤต'],
    ],
  },
  {
    id: 'suf-sm',
    token: '-sm / -ism',
    kind: 'suffix',
    group: 'สภาวะ / การกระทำ / แนวคิด',
    meaning: 'ระบบ ลัทธิ แนวคิด หรือภาวะเฉพาะ (มักนับไม่ได้)',
    examples: [
      ['tourism', 'tour + -ism · การท่องเที่ยว'],
      ['criticism', 'critic + -ism · การวิจารณ์/ข้อเสนอแนะ'],
      ['organism', 'organ + -ism · สิ่งมีชีวิต'],
    ],
  },
  {
    id: 'suf-dom',
    token: '-dom',
    kind: 'suffix',
    group: 'สภาวะ / การกระทำ / แนวคิด',
    meaning: 'สถานะ ขอบเขต หรืออาณาเขต',
    examples: [
      ['freedom', 'free + -dom · อิสรภาพ'],
      ['kingdom', 'king + -dom · อาณาจักร'],
      ['boredom', 'bore + -dom · ความเบื่อ'],
    ],
  },

  // กลุ่มคน / อาชีพ / ผู้กระทำ
  {
    id: 'suf-er-or',
    token: '-er / -or',
    kind: 'suffix',
    group: 'คน / อาชีพ / ผู้กระทำ',
    meaning: 'ผู้กระทำ อาชีพ หรือเครื่องมือ',
    toeicHighFreq: true,
    examples: [
      ['manager', 'manage + -er · ผู้จัดการ'],
      ['developer', 'develop + -er · นักพัฒนา'],
      ['director', 'direct + -or · ผู้อำนวยการ'],
      ['server', 'serve + -er · เครื่องแม่ข่าย'],
    ],
  },
  {
    id: 'suf-ist',
    token: '-ist',
    kind: 'suffix',
    group: 'คน / อาชีพ / ผู้กระทำ',
    meaning: 'ผู้เชี่ยวชาญ หรือผู้ที่ทำอาชีพด้าน...',
    toeicHighFreq: true,
    examples: [
      ['specialist', 'special + -ist · ผู้เชี่ยวชาญ'],
      ['analyst', 'analy- + -ist · นักวิเคราะห์'],
      ['scientist', 'science + -ist · นักวิทยาศาสตร์'],
      ['receptionist', 'reception + -ist · พนักงานต้อนรับ'],
    ],
  },
  {
    id: 'suf-ian',
    token: '-ian',
    kind: 'suffix',
    group: 'คน / อาชีพ / ผู้กระทำ',
    meaning: 'ผู้เชี่ยวชาญ สัญชาติ หรือผู้ทำหน้าที่เฉพาะทาง',
    examples: [
      ['technician', 'technic + -ian · ช่างเทคนิค'],
      ['physician', 'physic + -ian · แพทย์'],
      ['guardian', 'guard + -ian · ผู้ดูแล/ผู้พิทักษ์'],
    ],
  },
  {
    id: 'suf-ant-ent',
    token: '-ant / -ent',
    kind: 'suffix',
    group: 'คน / อาชีพ / ผู้กระทำ',
    meaning: 'ผู้กระทำ ผู้สมัคร หรือผู้ทำหน้าที่',
    toeicHighFreq: true,
    examples: [
      ['applicant', 'apply + -ant · ผู้สมัครงาน'],
      ['assistant', 'assist + -ant · ผู้ช่วย'],
      ['consultant', 'consult + -ant · ที่ปรึกษา'],
      ['resident', 'reside + -ent · ผู้อยู่อาศัย'],
    ],
  },
  {
    id: 'suf-ee',
    token: '-ee',
    kind: 'suffix',
    group: 'คน / อาชีพ / ผู้กระทำ',
    meaning: 'ผู้ถูกกระทำ หรือผู้ที่ได้รับ...',
    toeicHighFreq: true,
    examples: [
      ['employee', 'employ + -ee · พนักงาน (ผู้ถูกจ้าง)'],
      ['trainee', 'train + -ee · ผู้เข้ารับการฝึกอบรม'],
      ['attendee', 'attend + -ee · ผู้เข้าร่วมงาน'],
      ['interviewee', 'interview + -ee · ผู้ถูกสัมภาษณ์'],
    ],
  },

  // ================= PREFIX =================
  // กลุ่มปฏิเสธ / ตรงข้าม
  {
    id: 'pre-un',
    token: 'un-',
    kind: 'prefix',
    group: 'ปฏิเสธ / ตรงข้าม',
    meaning: 'ไม่ / ตรงข้ามกับคำเดิม',
    examples: [
      ['uncertainty', 'un- + certainty · ความไม่แน่นอน'],
      ['unemployment', 'un- + employment · การว่างงาน'],
    ],
  },
  {
    id: 'pre-in',
    token: 'in- / im- / il- / ir-',
    kind: 'prefix',
    group: 'ปฏิเสธ / ตรงข้าม',
    meaning: 'ไม่ / ขาดซึ่ง...',
    toeicHighFreq: true,
    examples: [
      ['inability', 'in- + ability · การไร้ความสามารถ'],
      ['imperfection', 'im- + perfection · ความไม่สมบูรณ์'],
      ['irregularity', 'ir- + regularity · ความผิดปกติ'],
    ],
  },
  {
    id: 'pre-dis',
    token: 'dis-',
    kind: 'prefix',
    group: 'ปฏิเสธ / ตรงข้าม',
    meaning: 'ไม่ / ยกเลิก / แยกออก',
    toeicHighFreq: true,
    examples: [
      ['disagreement', 'dis- + agreement · ความไม่เห็นด้วย'],
      ['dissatisfaction', 'dis- + satisfaction · ความไม่พอใจ'],
      ['discount', 'dis- + count · ส่วนลด'],
    ],
  },
  {
    id: 'pre-non',
    token: 'non-',
    kind: 'prefix',
    group: 'ปฏิเสธ / ตรงข้าม',
    meaning: 'ไม่ใช่ / ไม่มี',
    examples: [
      ['non-profit', 'องค์กรไม่แสวงหากำไร'],
      ['non-resident', 'ผู้ไม่ได้พำนักในประเทศ'],
    ],
  },
  {
    id: 'pre-de',
    token: 'de-',
    kind: 'prefix',
    group: 'ปฏิเสธ / ตรงข้าม',
    meaning: 'ลดลง / ย้อนกลับ / เอาออก',
    examples: [
      ['decrease', 'การลดลง'],
      ['deregulation', 'การลดกฎระเบียบ'],
      ['delay', 'ความล่าช้า'],
    ],
  },

  // กลุ่มเวลา / ทำซ้ำ
  {
    id: 'pre-re',
    token: 're-',
    kind: 'prefix',
    group: 'เวลา / ทำซ้ำ',
    meaning: 'ทำซ้ำ / ใหม่ / กลับคืน',
    toeicHighFreq: true,
    examples: [
      ['renewal', 're- + newal · การต่ออายุ'],
      ['refund', 're- + fund · การคืนเงิน'],
      ['reorganization', 're- + organization · การปรับโครงสร้างองค์กร'],
    ],
  },
  {
    id: 'pre-pre',
    token: 'pre-',
    kind: 'prefix',
    group: 'เวลา / ทำซ้ำ',
    meaning: 'ก่อน / ล่วงหน้า',
    examples: [
      ['precaution', 'pre- + caution · ข้อควรระวังล่วงหน้า'],
      ['preview', 'pre- + view · การดูตัวอย่างก่อน'],
      ['prerequisite', 'สิ่งที่ต้องมีก่อน'],
    ],
  },
  {
    id: 'pre-post',
    token: 'post-',
    kind: 'prefix',
    group: 'เวลา / ทำซ้ำ',
    meaning: 'หลัง / ถัดไป',
    examples: [
      ['postponement', 'postpone + -ment · การเลื่อนกำหนด'],
      ['post-war', 'หลังสงคราม'],
    ],
  },

  // กลุ่มตำแหน่ง / ระดับ / ทิศทาง
  {
    id: 'pre-co',
    token: 'co-',
    kind: 'prefix',
    group: 'ตำแหน่ง / ระดับ / ทิศทาง',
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
    group: 'ตำแหน่ง / ระดับ / ทิศทาง',
    meaning: 'รองลงมา / ภายใต้',
    examples: [
      ['subcommittee', 'คณะอนุกรรมการ'],
      ['subdivision', 'แผนกย่อย'],
      ['subsidiary', 'บริษัทย่อย'],
    ],
  },
  {
    id: 'pre-over',
    token: 'over-',
    kind: 'prefix',
    group: 'ตำแหน่ง / ระดับ / ทิศทาง',
    meaning: 'มากเกินไป / เหนือกว่า',
    toeicHighFreq: true,
    examples: [
      ['overtime', 'การทำงานล่วงเวลา'],
      ['overview', 'ภาพรวม'],
      ['overflow', 'การล้น'],
    ],
  },
  {
    id: 'pre-under',
    token: 'under-',
    kind: 'prefix',
    group: 'ตำแหน่ง / ระดับ / ทิศทาง',
    meaning: 'น้อยเกินไป / ใต้',
    examples: [
      ['undergraduate', 'นักศึกษาปริญญาตรี'],
      ['understatement', 'การกล่าวต่ำกว่าความจริง'],
    ],
  },
  {
    id: 'pre-out',
    token: 'out-',
    kind: 'prefix',
    group: 'ตำแหน่ง / ระดับ / ทิศทาง',
    meaning: 'นอก / เหนือกว่า',
    examples: [
      ['outcome', 'ผลลัพธ์'],
      ['outlet', 'สาขา / ร้านค้า'],
      ['outage', 'เหตุขัดข้อง (เช่น ไฟดับ/ระบบล่ม)'],
    ],
  },
  {
    id: 'pre-inter',
    token: 'inter-',
    kind: 'prefix',
    group: 'ตำแหน่ง / ระดับ / ทิศทาง',
    meaning: 'ระหว่างกัน',
    examples: [
      ['interaction', 'การมีปฏิสัมพันธ์'],
      ['interview', 'การสัมภาษณ์'],
      ['interchange', 'การแลกเปลี่ยน'],
    ],
  },
  {
    id: 'pre-trans',
    token: 'trans-',
    kind: 'prefix',
    group: 'ตำแหน่ง / ระดับ / ทิศทาง',
    meaning: 'ข้าม / เปลี่ยนแปลง',
    examples: [
      ['transaction', 'ธุรกรรม'],
      ['transition', 'การเปลี่ยนผ่าน'],
      ['transportation', 'การขนส่ง'],
    ],
  },

  // กลุ่มจำนวน / ธุรกิจอื่น ๆ
  {
    id: 'pre-multi',
    token: 'multi-',
    kind: 'prefix',
    group: 'จำนวน / ธุรกิจอื่น ๆ',
    meaning: 'หลาย / มากมาย',
    examples: [
      ['multitask', 'การทำงานหลายอย่างพร้อมกัน'],
      ['multinational', 'ข้ามชาติ / หลายประเทศ'],
    ],
  },
  {
    id: 'pre-mis',
    token: 'mis-',
    kind: 'prefix',
    group: 'จำนวน / ธุรกิจอื่น ๆ',
    meaning: 'ผิดพลาด / คลาดเคลื่อน',
    examples: [
      ['misunderstanding', 'ความเข้าใจผิด'],
      ['miscommunication', 'การสื่อสารผิดพลาด'],
      ['mistake', 'ข้อผิดพลาด'],
    ],
  },
  {
    id: 'pre-auto',
    token: 'auto-',
    kind: 'prefix',
    group: 'จำนวน / ธุรกิจอื่น ๆ',
    meaning: 'อัตโนมัติ / ตัวเอง',
    examples: [
      ['automation', 'ระบบอัตโนมัติ'],
      ['autopilot', 'ระบบขับเคลื่อนอัตโนมัติ'],
    ],
  },
];
