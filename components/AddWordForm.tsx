// components/AddWordForm.tsx
import React, { useState } from 'react';
import { type Word } from '../services/vocabService';
import { wordHelperService } from '../services/wordHelperService';
import { audioService } from '../services/audioService';

interface AddWordFormProps {
  onAddWord: (word: Omit<Word, 'id' | 'status'>) => void;
  cardBorder: string;
  accentBg: string;
  accentText: string;
}

export function AddWordForm({
  onAddWord,
  cardBorder,
  accentBg,
  accentText,
}: AddWordFormProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [word, setWord] = useState('');
  const [partOfSpeech, setPartOfSpeech] = useState('n.');
  const [ipa, setIpa] = useState('');
  const [meaning, setMeaning] = useState('');
  const [example, setExample] = useState('');
  const [wordFamilyText, setWordFamilyText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [notice, setNotice] = useState('');

  const handleAutoFill = async () => {
    if (!word.trim()) {
      setNotice('พิมพ์คำศัพท์ภาษาอังกฤษก่อนนะครับ');
      return;
    }
    setIsLoading(true);
    setNotice('');
    try {
      const result = await wordHelperService.autoFill(word);
      setPartOfSpeech(result.partOfSpeech);
      if (result.ipa) setIpa(result.ipa);
      if (result.meaning) setMeaning(result.meaning);
      if (result.example) setExample(result.example);
      setWordFamilyText(result.wordFamily.join(', '));
      setNotice('เติมข้อมูลให้แล้ว! ตรวจสอบหรือแก้ไขก่อนกดบันทึกได้ครับ');
    } catch {
      setNotice('ดึงข้อมูลอัตโนมัติไม่สำเร็จ กรอกเองได้เลยครับ');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!word.trim() || !meaning.trim()) {
      setNotice('กรุณากรอกอย่างน้อย "คำศัพท์" และ "ความหมาย" ครับ');
      return;
    }

    const family = wordFamilyText
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    onAddWord({
      word: word.trim(),
      partOfSpeech: partOfSpeech.trim() || 'n.',
      ipa: ipa.trim(),
      meaning: meaning.trim(),
      example: example.trim() || undefined,
      wordFamily: family.length > 0 ? family : undefined,
    });

    // ล้างฟอร์ม
    setWord('');
    setIpa('');
    setMeaning('');
    setExample('');
    setWordFamilyText('');
    setNotice('เพิ่มคำศัพท์เรียบร้อยแล้ว! ✨');
  };

  return (
    <div className={`bg-white/95 border ${cardBorder} rounded-2xl shadow-sm overflow-hidden`}>
      <button
        type="button"
        onClick={() => {
          setIsOpen((prev) => !prev);
          setNotice('');
        }}
        className="w-full px-4 py-3 flex items-center justify-between text-left hover:bg-gray-50/70 transition-colors"
      >
        <span className={`font-bold text-sm ${accentText}`}>
          ➕ เพิ่มคำศัพท์เอง (มี AI ช่วยเติม & ออกเสียง)
        </span>
        <span className="text-xs text-gray-500">{isOpen ? 'ซ่อนฟอร์ม ▲' : 'เปิดฟอร์ม ▼'}</span>
      </button>

      {isOpen && (
        <form onSubmit={handleSubmit} className="p-4 pt-1 border-t border-gray-100 space-y-3">
          {/* ช่องคำศัพท์ + ปุ่ม AI + ปุ่มฟัง */}
          <div className="flex flex-wrap gap-2">
            <input
              type="text"
              value={word}
              onChange={(e) => setWord(e.target.value)}
              placeholder="พิมพ์คำศัพท์ เช่น negotiate"
              className="flex-1 min-w-[160px] px-3 py-2 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-200"
            />
            <button
              type="button"
              onClick={handleAutoFill}
              disabled={isLoading}
              className={`px-3 py-2 rounded-xl text-xs font-bold transition-all ${accentBg} ${accentText} disabled:opacity-60`}
            >
              {isLoading ? 'กำลังค้นหา...' : '✨ AI ช่วยเติม'}
            </button>
            <button
              type="button"
              onClick={() => word.trim() && audioService.speakWord(word.trim(), 1.0)}
              className="px-3 py-2 rounded-xl text-xs font-medium bg-gray-100 hover:bg-gray-200 text-gray-700"
            >
              🔊 ฟังเสียง
            </button>
          </div>

          {/* ประเภทคำ + IPA */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
            <select
              value={partOfSpeech}
              onChange={(e) => setPartOfSpeech(e.target.value)}
              className="px-3 py-2 text-sm border border-gray-200 rounded-xl bg-white"
            >
              <option value="n.">n. (คำนาม)</option>
              <option value="v.">v. (คำกริยา)</option>
              <option value="adj.">adj. (คำคุณศัพท์)</option>
              <option value="adv.">adv. (คำกริยาวิเศษณ์)</option>
              <option value="prep.">prep. (คำบุพบท)</option>
              <option value="conj.">conj. (คำสันธาน)</option>
              <option value="phr.">phr. (วลี)</option>
            </select>

            <input
              type="text"
              value={ipa}
              onChange={(e) => setIpa(e.target.value)}
              placeholder="คำอ่าน IPA เช่น /nɪˈɡəʊ.ʃi.eɪt/"
              className="sm:col-span-2 px-3 py-2 text-sm font-mono border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-200"
            />
          </div>

          {/* ความหมายภาษาไทย */}
          <input
            type="text"
            value={meaning}
            onChange={(e) => setMeaning(e.target.value)}
            placeholder="ความหมายภาษาไทย"
            className="w-full px-3 py-2 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-200"
          />

          {/* ตัวอย่างประโยค */}
          <input
            type="text"
            value={example}
            onChange={(e) => setExample(e.target.value)}
            placeholder="ตัวอย่างประโยคภาษาอังกฤษ (ไม่ใส่ก็ได้)"
            className="w-full px-3 py-2 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-200"
          />

          {/* Word Family */}
          <input
            type="text"
            value={wordFamilyText}
            onChange={(e) => setWordFamilyText(e.target.value)}
            placeholder="Word Family คั่นด้วยลูกน้ำ เช่น negotiation (n.), negotiator (n.)"
            className="w-full px-3 py-2 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-200"
          />

          {notice && <p className="text-xs text-purple-700 font-medium">{notice}</p>}

          <div className="flex justify-end">
            <button
              type="submit"
              className="px-4 py-2 rounded-xl bg-[#2D3142] text-white text-sm font-bold hover:opacity-90 transition-opacity"
            >
              บันทึกคำศัพท์
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
