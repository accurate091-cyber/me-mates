// components/IpaGuideView.tsx
import React, { useState } from 'react';
import { audioService } from '../services/audioService';

interface IpaGuideViewProps {
  cardBorder: string;
  accentBg: string;
  accentText: string;
  buttonBg: string;
  isDark?: boolean;
}

type IpaCategory = 'monophthongs' | 'diphthongs' | 'consonants';

interface IpaItem {
  symbol: string;
  category: IpaCategory;
  thaiHint: string;
  tip: string;
  example: string;
  exampleIpa: string;
  meaning: string;
}

const IPA_LIST: IpaItem[] = [
  // --- สระเดี่ยว (Monophthongs) ---
  { symbol: 'iː', category: 'monophthongs', thaiHint: 'อี (ยาว)', tip: 'ฉีกยิ้มกว้าง ลากเสียงยาว', example: 'see', exampleIpa: '/siː/', meaning: 'เห็น' },
  { symbol: 'ɪ', category: 'monophthongs', thaiHint: 'อิ (สั้น)', tip: 'คลายปากกว่า อี เสียงสั้นและผ่อนคลาย', example: 'sit', exampleIpa: '/sɪt/', meaning: 'นั่ง' },
  { symbol: 'e', category: 'monophthongs', thaiHint: 'เอะ / แอะ', tip: 'อ้าปากปานกลาง สั้นและชัด', example: 'bed', exampleIpa: '/bed/', meaning: 'เตียง' },
  { symbol: 'æ', category: 'monophthongs', thaiHint: 'แอะ (กว้าง)', tip: 'อ้าปากกว้าง ลิ้นอยู่ต่ำ ผสมเสียง แอ-อะ', example: 'cat', exampleIpa: '/kæt/', meaning: 'แมว' },
  { symbol: 'ɑː', category: 'monophthongs', thaiHint: 'อา (ยาว)', tip: 'อ้าปากลึกด้านใน ลากเสียงยาว', example: 'car', exampleIpa: '/kɑː/', meaning: 'รถ' },
  { symbol: 'ɒ', category: 'monophthongs', thaiHint: 'เอาะ (สั้น)', tip: 'ห่อปากเล็กน้อย เสียงสั้น', example: 'hot', exampleIpa: '/hɒt/', meaning: 'ร้อน' },
  { symbol: 'ɔː', category: 'monophthongs', thaiHint: 'ออ (ยาว)', tip: 'ห่อปากกลม ลากเสียงยาว', example: 'law', exampleIpa: '/lɔː/', meaning: 'กฎหมาย' },
  { symbol: 'ʊ', category: 'monophthongs', thaiHint: 'อุ (สั้น)', tip: 'ห่อปากเล็กน้อย ไม่ตึงเท่า อู', example: 'book', exampleIpa: '/bʊk/', meaning: 'หนังสือ' },
  { symbol: 'uː', category: 'monophthongs', thaiHint: 'อู (ยาว)', tip: 'ห่อปากกลมยื่นไปข้างหน้า ลากเสียงยาว', example: 'food', exampleIpa: '/fuːd/', meaning: 'อาหาร' },
  { symbol: 'ʌ', category: 'monophthongs', thaiHint: 'อะ (ชัด)', tip: 'เสียงสั้น กระชับ ออกกลางปาก', example: 'cup', exampleIpa: '/kʌp/', meaning: 'ถ้วย' },
  { symbol: 'ɜː', category: 'monophthongs', thaiHint: 'เออ (ยาว)', tip: 'ทำปากผ่อนคลาย ลิ้นอยู่กลาง ลากเสียงยาว', example: 'bird', exampleIpa: '/bɜːd/', meaning: 'นก' },
  { symbol: 'ə', category: 'monophthongs', thaiHint: 'เออะ (เบา/สั้น)', tip: 'สระที่พบบ่อยสุด ออกเสียงเบา ๆ ไม่เน้นหนัก (Schwa)', example: 'about', exampleIpa: '/əˈbaʊt/', meaning: 'เกี่ยวกับ' },

  // --- สระประสม (Diphthongs) ---
  { symbol: 'eɪ', category: 'diphthongs', thaiHint: 'เอ-อิ', tip: 'เริ่มจากเสียง เอะ แล้วเลื่อนไป อิ', example: 'day', exampleIpa: '/deɪ/', meaning: 'วัน' },
  { symbol: 'aɪ', category: 'diphthongs', thaiHint: 'อา-อิ', tip: 'เริ่มจากเสียง อา แล้วเลื่อนไป อิ', example: 'time', exampleIpa: '/taɪm/', meaning: 'เวลา' },
  { symbol: 'ɔɪ', category: 'diphthongs', thaiHint: 'ออ-อิ', tip: 'เริ่มจากเสียง ออ แล้วเลื่อนไป อิ', example: 'boy', exampleIpa: '/bɔɪ/', meaning: 'เด็กชาย' },
  { symbol: 'əʊ', category: 'diphthongs', thaiHint: 'เออะ-อุ', tip: 'เริ่มจาก เออะ แล้วห่อปากเป็น อุ', example: 'go', exampleIpa: '/ɡəʊ/', meaning: 'ไป' },
  { symbol: 'aʊ', category: 'diphthongs', thaiHint: 'อา-อุ', tip: 'เริ่มจาก อา แล้วห่อปากเป็น อุ', example: 'now', exampleIpa: '/naʊ/', meaning: 'ตอนนี้' },
  { symbol: 'ɪə', category: 'diphthongs', thaiHint: 'อิ-เออะ', tip: 'เริ่มจาก อิ แล้วผ่อนเสียงเป็น เออะ', example: 'near', exampleIpa: '/nɪə/', meaning: 'ใกล้' },
  { symbol: 'eə', category: 'diphthongs', thaiHint: 'แอ-เออะ', tip: 'เริ่มจาก แอ แล้วผ่อนเสียงเป็น เออะ', example: 'care', exampleIpa: '/keə/', meaning: 'ใส่ใจ' },
  { symbol: 'ʊə', category: 'diphthongs', thaiHint: 'อุ-เออะ', tip: 'เริ่มจาก อุ แล้วผ่อนเสียงเป็น เออะ', example: 'tour', exampleIpa: '/tʊə/', meaning: 'ทัวร์' },

  // --- พยัญชนะสำคัญที่คนไทยมักสับสน (Consonants) ---
  { symbol: 'θ', category: 'consonants', thaiHint: 'ธ/ซ (ไม่ก้อง)', tip: 'แตะปลายลิ้นเบา ๆ ระหว่างฟันบน-ล่าง แล้วพ่นลม (คอไม่สั่น)', example: 'think', exampleIpa: '/θɪŋk/', meaning: 'คิด' },
  { symbol: 'ð', category: 'consonants', thaiHint: 'ด/ธ (ก้อง)', tip: 'แตะปลายลิ้นเหมือน θ แต่เปล่งเสียงให้คอสั่น', example: 'this', exampleIpa: '/ðɪs/', meaning: 'นี้' },
  { symbol: 'ʃ', category: 'consonants', thaiHint: 'ช/ซ (พ่นลม)', tip: 'ห่อปากเล็กน้อย ลมพ่นผ่านฟัน (คล้ายเสียง “ชู่ว์”)', example: 'she', exampleIpa: '/ʃiː/', meaning: 'เธอ' },
  { symbol: 'ʒ', category: 'consonants', thaiHint: 'ฌ/ช (ก้อง)', tip: 'รูปปากเหมือน ʃ แต่เปล่งเสียงให้คอสั่น', example: 'vision', exampleIpa: '/ˈvɪʒ.ən/', meaning: 'วิสัยทัศน์' },
  { symbol: 'tʃ', category: 'consonants', thaiHint: 'ท+ช (ไม่ก้อง)', tip: 'กักลมแล้วปล่อยเสียง “ช” คม ๆ (คอไม่สั่น)', example: 'check', exampleIpa: '/tʃek/', meaning: 'ตรวจสอบ' },
  { symbol: 'dʒ', category: 'consonants', thaiHint: 'ด+ฌ (ก้อง)', tip: 'ออกคล้าย “จ” แต่มีเสียงสั่นในลำคอ', example: 'job', exampleIpa: '/dʒɒb/', meaning: 'งาน' },
  { symbol: 'f', category: 'consonants', thaiHint: 'ฟ (ไม่ก้อง)', tip: 'ฟันบนแตะริมฝีปากล่าง พ่นลมเบา ๆ', example: 'fast', exampleIpa: '/fɑːst/', meaning: 'เร็ว' },
  { symbol: 'v', category: 'consonants', thaiHint: 'ว/ฟ (ก้อง)', tip: 'ฟันบนแตะริมฝีปากล่างเหมือน f แต่คอสั่น', example: 'very', exampleIpa: '/ˈver.i/', meaning: 'มาก' },
  { symbol: 's', category: 'consonants', thaiHint: 'ซ (ไม่ก้อง)', tip: 'เสียงลม “ซ” แหลม ๆ คอไม่สั่น', example: 'sell', exampleIpa: '/sel/', meaning: 'ขาย' },
  { symbol: 'z', category: 'consonants', thaiHint: 'ซ (ก้อง)', tip: 'เหมือน s แต่เสียงสั่นเหมือนผึ้งบิน', example: 'zero', exampleIpa: '/ˈzɪə.rəʊ/', meaning: 'ศูนย์' },
  { symbol: 'r', category: 'consonants', thaiHint: 'ร (ม้วนลิ้น)', tip: 'ม้วนปลายลิ้นขึ้นด้านบนโดยไม่แตะเพดานปาก', example: 'read', exampleIpa: '/riːd/', meaning: 'อ่าน' },
  { symbol: 'l', category: 'consonants', thaiHint: 'ล (แตะปุ่มเหงือก)', tip: 'ปลายลิ้นแตะด้านหลังฟันบนชัด ๆ', example: 'light', exampleIpa: '/laɪt/', meaning: 'แสง/เบา' },
  { symbol: 'ŋ', category: 'consonants', thaiHint: 'ง (ขึ้นจมูก)', tip: 'โคนลิ้นแตะเพดานอ่อน ออกเสียงนาสิก “ง”', example: 'sing', exampleIpa: '/sɪŋ/', meaning: 'ร้องเพลง' },
  { symbol: 'j', category: 'consonants', thaiHint: 'ย', tip: 'ออกเสียงเหมือน “ย” ในภาษาไทย (ไม่ใช่ จ)', example: 'yes', exampleIpa: '/jes/', meaning: 'ใช่' },
  { symbol: 'w', category: 'consonants', thaiHint: 'ว', tip: 'ห่อปากกลมแล้วคลายออก', example: 'work', exampleIpa: '/wɜːk/', meaning: 'ทำงาน' },
  { symbol: 'h', category: 'consonants', thaiHint: 'ฮ (พ่นลม)', tip: 'ปล่อยลมจากลำคอเบา ๆ', example: 'home', exampleIpa: '/həʊm/', meaning: 'บ้าน' },
];

const CATEGORIES: { id: IpaCategory; label: string }[] = [
  { id: 'monophthongs', label: 'สระเดี่ยว (12)' },
  { id: 'diphthongs', label: 'สระประสม (8)' },
  { id: 'consonants', label: 'พยัญชนะสำคัญ (16)' },
];

export function IpaGuideView({
  cardBorder,
  accentBg,
  accentText,
  buttonBg,
  isDark = false,
}: IpaGuideViewProps) {
  const [activeCategory, setActiveCategory] = useState<IpaCategory>('monophthongs');

  const items = IPA_LIST.filter((item) => item.category === activeCategory);

  return (
    <div className="px-6 max-w-2xl mx-auto space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 className={`text-xl font-bold ${isDark ? 'text-zinc-50' : accentText}`}>
            คู่มือการอ่าน IPA
          </h2>
          <p className={`text-xs mt-0.5 ${isDark ? 'text-zinc-300' : 'text-gray-500'}`}>
            กดฟังจากคำตัวอย่างได้ทั้งความเร็วปกติ (1.0x) และแบบช้า (0.6x)
          </p>
        </div>
        <span className={`text-xs px-3 py-1 rounded-full font-semibold ${accentBg} ${accentText}`}>
          {items.length} สัญลักษณ์
        </span>
      </div>

      {/* ปุ่มเลือกหมวดหมู่ */}
      <div className="flex flex-wrap gap-2">
        {CATEGORIES.map((cat) => {
          const isActive = cat.id === activeCategory;
          return (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-all ${
                isActive
                  ? `${accentBg} ${accentText} border-transparent shadow-sm`
                  : isDark
                    ? 'bg-zinc-800/90 text-zinc-200 border-zinc-600 hover:bg-zinc-700'
                    : 'bg-white/80 text-gray-500 border-gray-200 hover:bg-white'
              }`}
            >
              {cat.label}
            </button>
          );
        })}
      </div>

      {/* การ์ดแสดงสัญลักษณ์ IPA */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {items.map((item) => (
          <div
            key={item.symbol}
            className={`bg-white/95 border ${cardBorder} rounded-2xl p-4 shadow-sm flex flex-col justify-between gap-3`}
          >
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <span className={`text-2xl font-mono font-bold ${accentText}`}>
                  /{item.symbol}/
                </span>
                <span className={`text-xs px-2.5 py-0.5 rounded-full font-semibold ${accentBg} ${accentText}`}>
                  {item.thaiHint}
                </span>
              </div>
              <p className="text-xs text-gray-600 leading-relaxed">{item.tip}</p>
            </div>

            <div className="pt-2 border-t border-gray-100 flex items-center justify-between gap-2">
              <div className="min-w-0">
                <p className="text-sm font-bold text-[#2D3142]">{item.example}</p>
                <p className="text-[11px] font-mono text-gray-500">
                  {item.exampleIpa} · {item.meaning}
                </p>
              </div>
              <div className="flex gap-1 shrink-0">
                <button
                  onClick={() => audioService.speakWord(item.example, 1.0)}
                  className={`px-2.5 py-1.5 rounded-xl border text-xs font-medium transition-colors ${buttonBg} ${accentText}`}
                  title="ฟังความเร็วปกติ"
                >
                  🔊
                </button>
                <button
                  onClick={() => audioService.speakWord(item.example, 0.6)}
                  className="px-2.5 py-1.5 rounded-xl border border-gray-200 bg-gray-50 hover:bg-gray-100 text-xs font-medium text-gray-600"
                  title="ฟังแบบช้า"
                >
                  0.6x
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
