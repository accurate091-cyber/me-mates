// App.tsx
import React, { useState, useEffect, useMemo } from 'react';
import { Navbar, type ScreenMode } from './components/Navbar';
import { FlashcardView } from './components/FlashcardView';
import { QuizView } from './components/QuizView';
import { AddWordForm } from './components/AddWordForm';
import { IpaGuideView } from './components/IpaGuideView';
import { TenseGuideView } from './components/TenseGuideView';
import { useStudyLogic } from './hooks/useStudyLogic';
import { audioService } from './services/audioService';
import { vocabService } from './services/vocabService';
import {
  wordHelperService,
  type AutoFillResult,
} from './services/wordHelperService';

type ThemeId =
  | 'seraphim'
  | 'aurelia'
  | 'aether'
  | 'celestial-prism'
  | 'eos-dawn'
  | 'valkyrie-wing'
  | 'ambrosia'
  | 'phoenix-ember'
  | 'fae-blossom'
  | 'aphrodite'
  | 'elven-dew'
  | 'avalon'
  | 'grimoire'
  | 'sylph-petal'
  | 'dryad-leaf'
  | 'nectar-amber'
  | 'ruby-chalice'
  | 'oracle-mist'
  | 'starlight-hymn'
  | 'atlantis'
  | 'astral-throne'
  | 'borealis-frost'
  | 'nyx-veil'
  | 'eclipse-void';

interface ThemeConfig {
  id: ThemeId;
  name: string;
  dot: string;
  bg: string;
  cardBorder: string;
  accentBg: string;
  accentText: string;
  buttonBg: string;
  isDark?: boolean;
}

const THEMES: ThemeConfig[] = [
  // 1
  {
    id: 'seraphim',
    name: 'Seraphim',
    dot: 'bg-[#F5E6D3]',
    bg: 'bg-[#FAF8F5]',
    cardBorder: 'border-[#EAE2D6]',
    accentBg: 'bg-[#F4ECE1]',
    accentText: 'text-[#6B4F3A]',
    buttonBg: 'bg-[#FAF3EA] hover:bg-[#F1E5D6] border-[#E5D7C5]',
  },
  // 2
  {
    id: 'aurelia',
    name: 'Aurelia',
    dot: 'bg-[#FDE68A]',
    bg: 'bg-[#FFFDF2]',
    cardBorder: 'border-[#F7E8B5]',
    accentBg: 'bg-[#FEF3C7]',
    accentText: 'text-[#92600A]',
    buttonBg: 'bg-[#FFFAEB] hover:bg-[#FEF0C0] border-[#F5DF98]',
  },
  // 3
  {
    id: 'aether',
    name: 'Aether',
    dot: 'bg-[#93C5FD]',
    bg: 'bg-[#F0F8FF]',
    cardBorder: 'border-[#BFDBFE]',
    accentBg: 'bg-[#E0F2FE]',
    accentText: 'text-[#1D5FA8]',
    buttonBg: 'bg-[#F2F9FF] hover:bg-[#E0F2FE] border-[#BAE0FD]',
  },
  // 4
  {
    id: 'celestial-prism',
    name: 'Celestial Prism',
    dot: 'bg-gradient-to-tr from-[#FFB7CE] via-[#FDE68A] to-[#A5F3FC]',
    bg: 'bg-gradient-to-br from-[#FFF0F6] via-[#F5F3FF] to-[#ECFEFF]',
    cardBorder: 'border-[#E9D5FF]',
    accentBg: 'bg-gradient-to-r from-[#FCE7F3] to-[#E0F2FE]',
    accentText: 'text-[#6D28D9]',
    buttonBg: 'bg-white hover:bg-[#FAF5FF] border-[#E9D5FF]',
  },
  // 5
  {
    id: 'eos-dawn',
    name: 'Eos Dawn',
    dot: 'bg-[#FDBA74]',
    bg: 'bg-[#FFF7F2]',
    cardBorder: 'border-[#FED7C3]',
    accentBg: 'bg-[#FFECE1]',
    accentText: 'text-[#B4532A]',
    buttonBg: 'bg-[#FFF5EF] hover:bg-[#FFE6D8] border-[#FCD1BA]',
  },
  // 6
  {
    id: 'valkyrie-wing',
    name: 'Valkyrie Wing',
    dot: 'bg-[#CBD5E1]',
    bg: 'bg-[#F8FAFC]',
    cardBorder: 'border-[#E2E8F0]',
    accentBg: 'bg-[#F1F5F9]',
    accentText: 'text-[#334155]',
    buttonBg: 'bg-[#F8FAFC] hover:bg-[#E2E8F0] border-[#CBD5E1]',
  },
  // 7
  {
    id: 'ambrosia',
    name: 'Ambrosia',
    dot: 'bg-[#E6CCB2]',
    bg: 'bg-[#FBF7F2]',
    cardBorder: 'border-[#EADBC8]',
    accentBg: 'bg-[#F4E9DC]',
    accentText: 'text-[#7C5A3C]',
    buttonBg: 'bg-[#FAF3EB] hover:bg-[#EFE2D2] border-[#E3CFAF]',
  },
  // 8
  {
    id: 'phoenix-ember',
    name: 'Phoenix Ember',
    dot: 'bg-[#FB923C]',
    bg: 'bg-[#FFF6F2]',
    cardBorder: 'border-[#FCD5C5]',
    accentBg: 'bg-[#FFE7DC]',
    accentText: 'text-[#B43E20]',
    buttonBg: 'bg-[#FFF2EC] hover:bg-[#FFE1D4] border-[#FBC4AE]',
  },
  // 9
  {
    id: 'fae-blossom',
    name: 'Fae Blossom',
    dot: 'bg-[#FFB7CE]',
    bg: 'bg-[#FFF0F5]',
    cardBorder: 'border-[#FFD6E4]',
    accentBg: 'bg-[#FFE4EE]',
    accentText: 'text-[#B83B68]',
    buttonBg: 'bg-[#FFF5F8] hover:bg-[#FFE3EC] border-[#FFCBD9]',
  },
  // 10
  {
    id: 'aphrodite',
    name: 'Aphrodite',
    dot: 'bg-[#E5989B]',
    bg: 'bg-[#FCF5F6]',
    cardBorder: 'border-[#EED2D5]',
    accentBg: 'bg-[#F6E4E6]',
    accentText: 'text-[#8B3A46]',
    buttonBg: 'bg-[#FBF1F2] hover:bg-[#F3DEE0] border-[#E7C6CA]',
  },
  // 11
  {
    id: 'elven-dew',
    name: 'Elven Dew',
    dot: 'bg-[#86EFAC]',
    bg: 'bg-[#F0FDF6]',
    cardBorder: 'border-[#BBF7D0]',
    accentBg: 'bg-[#DCFCE7]',
    accentText: 'text-[#1E7A45]',
    buttonBg: 'bg-[#F2FFF8] hover:bg-[#DCFCE7] border-[#B7F2CC]',
  },
  // 12
  {
    id: 'avalon',
    name: 'Avalon',
    dot: 'bg-[#A3B18A]',
    bg: 'bg-[#F5F7F1]',
    cardBorder: 'border-[#DCE3D0]',
    accentBg: 'bg-[#E7EDE0]',
    accentText: 'text-[#4A5D36]',
    buttonBg: 'bg-[#F3F6EE] hover:bg-[#E4EBD9] border-[#CFD9BF]',
  },
  // 13
  {
    id: 'grimoire',
    name: 'Grimoire',
    dot: 'bg-[#8D6E63]',
    bg: 'bg-[#F6F1EE]',
    cardBorder: 'border-[#DFD2CA]',
    accentBg: 'bg-[#EAE0DA]',
    accentText: 'text-[#4E342E]',
    buttonBg: 'bg-[#F4EEEA] hover:bg-[#E6DCD5] border-[#D3C3B9]',
  },
  // 14
  {
    id: 'sylph-petal',
    name: 'Sylph Petal',
    dot: 'bg-[#D8B4E2]',
    bg: 'bg-[#FAF5FC]',
    cardBorder: 'border-[#EADAF0]',
    accentBg: 'bg-[#F3E6F7]',
    accentText: 'text-[#733D82]',
    buttonBg: 'bg-[#F8F0FA] hover:bg-[#EEDCF5] border-[#E2C9EB]',
  },
  // 15
  {
    id: 'dryad-leaf',
    name: 'Dryad Leaf',
    dot: 'bg-[#74C69D]',
    bg: 'bg-[#F2F9F6]',
    cardBorder: 'border-[#CBE8DA]',
    accentBg: 'bg-[#E0F2E9]',
    accentText: 'text-[#2D6A4F]',
    buttonBg: 'bg-[#EEF7F3] hover:bg-[#D8EFE4] border-[#BCE2D0]',
  },
  // 16
  {
    id: 'nectar-amber',
    name: 'Nectar Amber',
    dot: 'bg-[#F59E0B]',
    bg: 'bg-[#FFFBF0]',
    cardBorder: 'border-[#FDE0A6]',
    accentBg: 'bg-[#FEF0CA]',
    accentText: 'text-[#92400E]',
    buttonBg: 'bg-[#FFF8E6] hover:bg-[#FDEBC2] border-[#FCD385]',
  },
  // 17
  {
    id: 'ruby-chalice',
    name: 'Ruby Chalice',
    dot: 'bg-[#B55B6E]',
    bg: 'bg-[#FAF3F4]',
    cardBorder: 'border-[#E6CCD2]',
    accentBg: 'bg-[#F0DFE3]',
    accentText: 'text-[#7A283B]',
    buttonBg: 'bg-[#F7ECEE] hover:bg-[#ECD6DB] border-[#DFBAC2]',
  },
  // 18
  {
    id: 'oracle-mist',
    name: 'Oracle Mist',
    dot: 'bg-[#C4B5FD]',
    bg: 'bg-[#F4F1FF]',
    cardBorder: 'border-[#DDD6FE]',
    accentBg: 'bg-[#EBE5FF]',
    accentText: 'text-[#5B3FC4]',
    buttonBg: 'bg-[#F7F5FF] hover:bg-[#ECE6FF] border-[#D8CFFE]',
  },
  // 19
  {
    id: 'starlight-hymn',
    name: 'Starlight Hymn',
    dot: 'bg-[#818CF8]',
    bg: 'bg-[#F3F4FF]',
    cardBorder: 'border-[#D5DAFB]',
    accentBg: 'bg-[#E5E9FF]',
    accentText: 'text-[#3730A3]',
    buttonBg: 'bg-[#F5F6FF] hover:bg-[#E4E8FF] border-[#C9D0FA]',
  },
  // 20
  {
    id: 'atlantis',
    name: 'Atlantis',
    dot: 'bg-[#5EEAD4]',
    bg: 'bg-[#F0FDFA]',
    cardBorder: 'border-[#B8EFE6]',
    accentBg: 'bg-[#CCFBF1]',
    accentText: 'text-[#0F766E]',
    buttonBg: 'bg-[#ECFEFC] hover:bg-[#CCFBF1] border-[#99F6E4]',
  },
  // 21
  {
    id: 'astral-throne',
    name: 'Astral Throne',
    dot: 'bg-[#1E293B]',
    bg: 'bg-[#0F172A]',
    cardBorder: 'border-[#334155]',
    accentBg: 'bg-[#E2E8F0]',
    accentText: 'text-[#1E293B]',
    buttonBg: 'bg-[#F1F5F9] hover:bg-[#E2E8F0] border-[#CBD5E1]',
    isDark: true,
  },
  // 22
  {
    id: 'borealis-frost',
    name: 'Borealis Frost',
    dot: 'bg-[#67E8F9]',
    bg: 'bg-[#F0FBFE]',
    cardBorder: 'border-[#C5EFF7]',
    accentBg: 'bg-[#DDF7FC]',
    accentText: 'text-[#0E7490]',
    buttonBg: 'bg-[#EFFBFE] hover:bg-[#D4F4FA] border-[#B2E8F3]',
  },
  // 23
  {
    id: 'nyx-veil',
    name: 'Nyx Veil',
    dot: 'bg-[#7E618C]',
    bg: 'bg-[#F7F3F8]',
    cardBorder: 'border-[#E0D4E6]',
    accentBg: 'bg-[#ECE3F0]',
    accentText: 'text-[#52345E]',
    buttonBg: 'bg-[#F4EEF7] hover:bg-[#E6DAEB] border-[#D6C3DE]',
  },
  // 24
  {
    id: 'eclipse-void',
    name: 'Eclipse Void',
    dot: 'bg-[#27272A]',
    bg: 'bg-[#18181B]',
    cardBorder: 'border-[#3F3F46]',
    accentBg: 'bg-[#E4E4E7]',
    accentText: 'text-[#18181B]',
    buttonBg: 'bg-[#F4F4F5] hover:bg-[#E4E4E7] border-[#D4D4D8]',
    isDark: true,
  },
];

const UPCOMING_GUIDES: Partial<
  Record<ScreenMode, { title: string; desc: string }>
> = {
  pos: {
    title: 'Part of Speech',
    desc: 'สรุปหน้าที่คำ ชนิดของคำ และ Suffix ที่เจอบ่อยในข้อสอบ TOEIC',
  },
  advanced: {
    title: 'โครงสร้างประโยคขั้นสูง',
    desc: 'รวมโครงสร้างประโยคสำคัญ เช่น การลดรูปประโยคและโครงสร้างซับซ้อน',
  },
  connectors: {
    title: 'การเชื่อมโยงประโยค',
    desc: 'รวมคำเชื่อม (Conjunctions / Transitions) และวิธีเลือกใช้ให้ถูกบริบท',
  },
  collocations: {
    title: 'คำศัพท์คู่ใช้ร่วม',
    desc: 'รวมกลุ่มคำและ Collocations ยอดฮิตที่มักออกคู่กันในข้อสอบ',
  },
};

function renderHighlightedExample(example: string, targetWord: string) {
  const clean = targetWord.trim();
  if (!clean) return example;
  const escaped = clean.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const regex = new RegExp(`(\\b${escaped}\\w*\\b)`, 'gi');
  const parts = example.split(regex);

  return parts.map((part, idx) =>
    idx % 2 === 1 ? (
      <strong key={idx} className="font-extrabold text-[#2D3142] not-italic">
        {part}
      </strong>
    ) : (
      <React.Fragment key={idx}>{part}</React.Fragment>
    )
  );
}

export function App() {
  const [activeScreen, setActiveScreen] = useState<ScreenMode>('vocab');
  const [themeId, setThemeId] = useState<ThemeId>(() => {
    const saved = localStorage.getItem('me-mates-theme') as ThemeId | null;
    return THEMES.some((t) => t.id === saved)
      ? (saved as ThemeId)
      : 'celestial-prism';
  });

  // State สำหรับระบบค้นหาสไตล์ดิกชันนารี + AI
  const [searchQuery, setSearchQuery] = useState('');
  const [aiSearching, setAiSearching] = useState(false);
  const [aiError, setAiError] = useState('');
  const [aiResult, setAiResult] = useState<(AutoFillResult & { word: string }) | null>(null);
  const [aiSavedNotice, setAiSavedNotice] = useState('');
  const [username, setUsername] = useState<string>(() => {
    return localStorage.getItem('me-mates-username') || 'ผู้เรียน';
  });

  useEffect(() => {
    localStorage.setItem('me-mates-username', username);
  }, [username]);

  const {
    words,
    markMastered,
    markLearning,
    addCustomWord,
    deleteCustomWord,
  } = useStudyLogic(username);

  const masteredWords = useMemo(
    () => words.filter((w) => w.status === 'mastered'),
    [words]
  );

  const masteredQuizDeck = useMemo(
    () => vocabService.getQuizDeck(masteredWords, words),
    [masteredWords, words]
  );

  const theme = THEMES.find((t) => t.id === themeId) || THEMES[0];

  useEffect(() => {
    localStorage.setItem('me-mates-theme', themeId);
  }, [themeId]);

  const stats = useMemo(() => {
    const mastered = words.filter((w) => w.status === 'mastered').length;
    const learning = words.filter((w) => w.status === 'learning').length;
    const newCount = words.filter((w) => w.status === 'new').length;
    return { total: words.length, mastered, learning, newCount };
  }, [words]);

  // กรองคำศัพท์จากทั้ง คำศัพท์, ความหมาย, คำอ่าน IPA, ประเภทคำ และ Word Family
  const filteredWords = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return words;
    return words.filter((item) => {
      const inWord = item.word.toLowerCase().includes(q);
      const inMeaning = item.meaning.toLowerCase().includes(q);
      const inIpa = (item.ipa || '').toLowerCase().includes(q);
      const inPos = (item.partOfSpeech || '').toLowerCase().includes(q);
      const inFamily = (item.wordFamily || []).some((f) =>
        f.toLowerCase().includes(q)
      );
      return inWord || inMeaning || inIpa || inPos || inFamily;
    });
  }, [words, searchQuery]);

  const handleAiLookup = async () => {
    const q = searchQuery.trim();
    if (!q) return;
    setAiSearching(true);
    setAiError('');
    setAiSavedNotice('');
    setAiResult(null);

    try {
      const res = await wordHelperService.autoFill(q);
      setAiResult({ word: q, ...res });
    } catch {
      setAiError('ค้นหาด้วย AI ไม่สำเร็จในขณะนี้ ลองใหม่อีกครั้งนะครับ');
    } finally {
      setAiSearching(false);
    }
  };

  const handleSaveAiResult = () => {
    if (!aiResult) return;
    addCustomWord({
      word: aiResult.word,
      partOfSpeech: aiResult.partOfSpeech,
      ipa: aiResult.ipa,
      meaning: aiResult.meaning || aiResult.word,
      example: aiResult.example || undefined,
      wordFamily: aiResult.wordFamily.length > 0 ? aiResult.wordFamily : undefined,
    });
    setAiSavedNotice(`บันทึกคำว่า "${aiResult.word}" เข้าคลังคำศัพท์แล้ว ✨`);
  };

  const clearSearch = () => {
    setSearchQuery('');
    setAiResult(null);
    setAiError('');
    setAiSavedNotice('');
  };

  const isAlreadyInDeck = aiResult
    ? words.some((w) => w.word.toLowerCase() === aiResult.word.toLowerCase())
    : false;

  const upcomingGuide = UPCOMING_GUIDES[activeScreen];

  return (
    <div className={`min-h-screen transition-all duration-300 text-[#2D3142] ${theme.bg}`}>
      <Navbar
        activeScreen={activeScreen}
        onScreenChange={setActiveScreen}
        themes={THEMES}
        themeId={themeId}
        onThemeChange={setThemeId}
        username={username}
        onUsernameChange={setUsername}
        stats={stats}
      />

      <main className="py-5">
        {activeScreen === 'vocab' && (
          <div className="px-6 max-w-2xl mx-auto space-y-4">
            {/* ช่องค้นหาสไตล์ดิกชันนารี + AI */}
            <div className={`bg-white/95 border ${theme.cardBorder} rounded-2xl p-3 shadow-sm space-y-2.5`}>
              <div className="flex flex-wrap sm:flex-nowrap items-center gap-2">
                <div className="relative flex-1 min-w-[200px]">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-gray-400">
                    🔍
                  </span>
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => {
                      setSearchQuery(e.target.value);
                      setAiSavedNotice('');
                    }}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' && searchQuery.trim()) {
                        e.preventDefault();
                        if (filteredWords.length === 0) {
                          handleAiLookup();
                        }
                      }
                    }}
                    placeholder="ค้นหาคำศัพท์, ความหมาย หรือคำอ่าน IPA..."
                    className="w-full pl-9 pr-8 py-2 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-200"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={clearSearch}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 text-xs text-gray-400 hover:text-gray-700"
                      title="ล้างคำค้น"
                    >
                      ✕
                    </button>
                  )}
                </div>

                <button
                  type="button"
                  onClick={handleAiLookup}
                  disabled={!searchQuery.trim() || aiSearching}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${theme.accentBg} ${theme.accentText} disabled:opacity-50`}
                >
                  {aiSearching ? 'กำลังค้น...' : '✨ ค้นหาด้วย AI'}
                </button>
              </div>

              {aiError && (
                <p className="text-xs text-red-600 px-1">{aiError}</p>
              )}

              {/* การ์ดแสดงผลลัพธ์จากการค้นหาด้วย AI */}
              {aiResult && (
                <div className={`border ${theme.cardBorder} rounded-xl p-3.5 bg-gray-50/70 space-y-2`}>
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className={`text-lg font-extrabold ${theme.accentText}`}>
                          {aiResult.word}
                        </span>
                        <span className={`text-[11px] px-2 py-0.5 rounded-full font-semibold ${theme.accentBg} ${theme.accentText}`}>
                          {aiResult.partOfSpeech}
                        </span>
                        <span className="text-[10px] px-2 py-0.5 rounded-full bg-white border border-gray-200 text-gray-500">
                          ผลลัพธ์จาก AI
                        </span>
                      </div>
                      {aiResult.ipa && (
                        <p className="text-xs font-mono text-gray-500">{aiResult.ipa}</p>
                      )}
                    </div>

                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        type="button"
                        onClick={() => audioService.speakWord(aiResult.word, 1.0)}
                        className={`px-2.5 py-1.5 rounded-xl border text-xs font-medium ${theme.buttonBg} ${theme.accentText}`}
                      >
                        🔊
                      </button>
                      <button
                        type="button"
                        onClick={() => audioService.speakWord(aiResult.word, 0.6)}
                        className="px-2.5 py-1.5 rounded-xl border border-gray-200 bg-white hover:bg-gray-100 text-xs font-medium text-gray-600"
                      >
                        0.6x
                      </button>
                    </div>
                  </div>

                  <p className="text-sm text-gray-800 font-medium">
                    {aiResult.meaning || 'ไม่พบคำแปลภาษาไทย'}
                  </p>

                  {aiResult.example && (
                    <p className="text-xs text-gray-600 italic">
                      “{renderHighlightedExample(aiResult.example, aiResult.word)}”
                    </p>
                  )}

                  {aiResult.wordFamily.length > 0 && (
                    <p className="text-[11px] text-gray-500">
                      <span className="font-semibold">Family:</span>{' '}
                      {aiResult.wordFamily.join(', ')}
                    </p>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                    {aiSavedNotice ? (
                      <span className="text-xs font-semibold text-[#1E7A45]">
                        {aiSavedNotice}
                      </span>
                    ) : isAlreadyInDeck ? (
                      <span className="text-xs text-gray-500">
                        คำนี้อยู่ในคลังคำศัพท์แล้ว
                      </span>
                    ) : (
                      <span className="text-[11px] text-gray-500">
                        ยังไม่มีคำนี้ในคลัง กดบันทึกเพื่อนำไปฝึกได้
                      </span>
                    )}

                    {!isAlreadyInDeck && !aiSavedNotice && (
                      <button
                        type="button"
                        onClick={handleSaveAiResult}
                        className="px-3 py-1.5 rounded-xl bg-[#2D3142] text-white text-xs font-bold hover:opacity-90"
                      >
                        + บันทึกเข้าคลัง
                      </button>
                    )}
                  </div>
                </div>
              )}
            </div>

            <AddWordForm
              onAddWord={addCustomWord}
              cardBorder={theme.cardBorder}
              accentBg={theme.accentBg}
              accentText={theme.accentText}
            />

            <div className="flex items-center justify-between pt-1">
              <h2 className={`text-xl font-bold ${theme.isDark ? 'text-white' : theme.accentText}`}>
                คลังคำศัพท์ ({filteredWords.length}
                {searchQuery.trim() ? ` / ${words.length}` : ''} คำ)
              </h2>
              <span className={`text-xs px-3 py-1 rounded-full font-semibold ${theme.accentBg} ${theme.accentText}`}>
                TOEIC Practice
              </span>
            </div>

            {filteredWords.length === 0 ? (
              <div className={`bg-white/90 border ${theme.cardBorder} rounded-2xl p-6 text-center space-y-2.5`}>
                <p className="text-sm text-gray-600">
                  ไม่พบคำว่า <strong className="text-[#2D3142]">“{searchQuery}”</strong> ในคลังคำศัพท์
                </p>
                <button
                  type="button"
                  onClick={handleAiLookup}
                  disabled={aiSearching}
                  className={`px-4 py-2 rounded-xl text-xs font-bold ${theme.accentBg} ${theme.accentText}`}
                >
                  {aiSearching ? 'กำลังค้นหา...' : `✨ ให้ AI ช่วยค้นคำว่า "${searchQuery}"`}
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {filteredWords.map((item) => {
                  const isCustom = item.id.startsWith('custom-');
                  return (
                    <div
                      key={item.id}
                      className={`bg-white/95 border ${theme.cardBorder} rounded-2xl p-4 shadow-sm flex flex-col justify-between gap-3`}
                    >
                      <div className="space-y-1.5 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <span className={`text-lg font-extrabold leading-tight ${theme.accentText}`}>
                            {item.word}
                          </span>
                          <div className="flex items-center gap-1 shrink-0">
                            {isCustom && (
                              <span className="text-[10px] px-2 py-0.5 rounded-full bg-purple-100 text-purple-700 font-semibold">
                                เพิ่มเอง
                              </span>
                            )}
                            <span className={`text-[11px] px-2.5 py-0.5 rounded-full font-semibold ${theme.accentBg} ${theme.accentText}`}>
                              {item.partOfSpeech}
                            </span>
                          </div>
                        </div>

                        <p className="text-sm text-gray-700 leading-snug">
                          {item.meaning}
                        </p>

                        {item.example && (
                          <p className="text-xs text-gray-500 italic leading-relaxed">
                            “{renderHighlightedExample(item.example, item.word)}”
                          </p>
                        )}

                        {item.wordFamily && item.wordFamily.length > 0 && (
                          <p className="text-[11px] text-gray-500 leading-snug">
                            <span className="font-semibold">Family:</span>{' '}
                            {item.wordFamily.join(', ')}
                          </p>
                        )}
                      </div>

                      <div className="pt-2 border-t border-gray-100 flex items-center justify-between gap-2">
                        <p className="text-[11px] font-mono text-gray-500 truncate">
                          {item.ipa || '—'}
                        </p>
                        <div className="flex items-center gap-1 shrink-0">
                          <button
                            onClick={() => audioService.speakWord(item.word, 1.0)}
                            className={`px-2.5 py-1.5 rounded-xl border text-xs font-medium transition-colors ${theme.buttonBg} ${theme.accentText}`}
                            title="ฟังความเร็วปกติ"
                          >
                            🔊
                          </button>
                          <button
                            onClick={() => audioService.speakWord(item.word, 0.6)}
                            className="px-2.5 py-1.5 rounded-xl border border-gray-200 bg-gray-50 hover:bg-gray-100 text-xs font-medium text-gray-600"
                            title="ฟังแบบช้า"
                          >
                            0.6x
                          </button>
                          {isCustom && (
                            <button
                              onClick={() => deleteCustomWord(item.id)}
                              className="px-2 py-1.5 rounded-xl border border-red-100 bg-red-50 hover:bg-red-100 text-[11px] font-medium text-red-600"
                              title="ลบคำนี้"
                            >
                              ลบ
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {activeScreen === 'flashcard' && (
          <FlashcardView
            words={words}
            onMarkMastered={markMastered}
            onMarkLearning={markLearning}
          />
        )}

        {activeScreen === 'quiz' &&
          (masteredQuizDeck.length > 0 ? (
            <QuizView questions={masteredQuizDeck} />
          ) : (
            <div className="px-6 max-w-2xl mx-auto py-12 text-center space-y-3">
              <p className={`text-base font-bold ${theme.isDark ? 'text-white' : 'text-[#2D3142]'}`}>
                ยังไม่มีคำศัพท์ที่จำได้แล้ว
              </p>
              <p className={`text-sm ${theme.isDark ? 'text-slate-300' : 'text-gray-500'}`}>
                ลองไปฝึกในหน้าแฟลชการ์ดแล้วกด “จำได้แล้ว” ก่อนนะครับ แล้วคำเหล่านั้นจะมาออกในเกมนี้
              </p>
              <button
                type="button"
                onClick={() => setActiveScreen('flashcard')}
                className="px-4 py-2 rounded-xl bg-[#2D3142] text-white text-sm font-bold hover:opacity-90"
              >
                ไปหน้าแฟลชการ์ด
              </button>
            </div>
          ))}

        {activeScreen === 'ipa' && (
          <IpaGuideView
            cardBorder={theme.cardBorder}
            accentBg={theme.accentBg}
            accentText={theme.accentText}
            buttonBg={theme.buttonBg}
          />
        )}

        {activeScreen === 'tense' && (
          <TenseGuideView
            cardBorder={theme.cardBorder}
            accentBg={theme.accentBg}
            accentText={theme.accentText}
            buttonBg={theme.buttonBg}
          />
        )}

        {upcomingGuide && (
          <div className="px-6 max-w-2xl mx-auto py-10">
            <div
              className={`bg-white/95 border ${theme.cardBorder} rounded-2xl p-8 text-center space-y-3 shadow-sm`}
            >
              <span
                className={`inline-block text-[11px] px-3 py-1 rounded-full font-semibold ${theme.accentBg} ${theme.accentText}`}
              >
                กำลังจัดเตรียมเนื้อหา
              </span>
              <h2 className={`text-xl font-extrabold ${theme.accentText}`}>
                {upcomingGuide.title}
              </h2>
              <p className="text-sm text-gray-600">{upcomingGuide.desc}</p>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => setActiveScreen('vocab')}
                  className={`px-4 py-2 rounded-xl border text-xs font-bold transition-colors ${theme.buttonBg} ${theme.accentText}`}
                >
                  กลับไปหน้าคลังคำศัพท์
                </button>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
