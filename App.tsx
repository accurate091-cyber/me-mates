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
import {
  THEMES,
  getThemeById,
  isDarkTheme,
  type ThemeId,
} from './themes';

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
  const [activeScreen, setActiveScreen] = useState<ScreenMode>('home');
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

  const theme = getThemeById(themeId);
  const darkMode = isDarkTheme(themeId);

  const cardSurface = darkMode
    ? 'bg-[#FBF7EE]/95 border-[#E3D7BE] text-[#2D2A24]'
    : `bg-white/95 ${theme.cardBorder}`;
  const softBoxSurface = darkMode
    ? 'bg-[#F4EDE0]/85 border-[#E3D7BE]'
    : `bg-gray-50/70 ${theme.cardBorder}`;
  const inputSurface = darkMode
    ? 'bg-[#FFFDF7] border-[#DFD2B7] text-[#2D2A24]'
    : 'bg-white border-gray-200 text-[#2D3142]';
  const slowAudioBtn = darkMode
    ? 'border-[#DFD2B7] bg-[#F4EDE0] hover:bg-[#ECE2CE] text-[#2D2A24]'
    : 'border-gray-200 bg-gray-50 hover:bg-gray-100 text-gray-600';

  useEffect(() => {
    localStorage.setItem('me-mates-theme', themeId);
  }, [themeId]);

  const stats = useMemo(() => {
    const mastered = words.filter((w) => w.status === 'mastered').length;
    const learning = words.filter((w) => w.status === 'learning').length;
    const newCount = words.filter((w) => w.status === 'new').length;
    return { total: words.length, mastered, learning, newCount };
  }, [words]);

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
    <div
      className={`min-h-screen transition-all duration-300 text-[#2D3142] ${theme.bg} ${
        darkMode ? 'dark-soft' : ''
      }`}
    >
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
        {activeScreen === 'home' && (
          <div className="px-6 max-w-2xl mx-auto space-y-4">
            <div className={`border rounded-2xl p-6 shadow-sm space-y-4 ${cardSurface}`}>
              <div className="space-y-1">
                <span className={`inline-block text-[11px] px-3 py-1 rounded-full font-semibold ${theme.accentBg} ${theme.accentText}`}>
                  หน้าโฮม
                </span>
                <h2 className={`text-2xl font-extrabold ${theme.accentText}`}>
                  สวัสดี, {username || 'ผู้เรียน'}
                </h2>
                <p className="text-sm text-gray-600">
                  เลือกโหมดฝึกคำศัพท์หรือเปิดคู่มือทบทวนต่อได้จากด้านล่าง
                </p>
              </div>

              <div className="grid grid-cols-3 gap-2.5 text-center">
                <div className={`border rounded-xl p-3 ${softBoxSurface}`}>
                  <p className={`text-lg font-extrabold ${theme.accentText}`}>{stats.total}</p>
                  <p className="text-[11px] text-gray-500">คำทั้งหมด</p>
                </div>
                <div className={`border rounded-xl p-3 ${softBoxSurface}`}>
                  <p className="text-lg font-extrabold text-[#1E7A45]">{stats.mastered}</p>
                  <p className="text-[11px] text-gray-500">จำได้แล้ว</p>
                </div>
                <div className={`border rounded-xl p-3 ${softBoxSurface}`}>
                  <p className="text-lg font-extrabold text-[#92600A]">{stats.learning}</p>
                  <p className="text-[11px] text-gray-500">กำลังฝึก</p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={() => setActiveScreen('vocab')}
                  className={`p-3.5 rounded-xl border text-left transition-colors ${theme.buttonBg} ${theme.accentText}`}
                >
                  <p className="text-sm font-extrabold">คลังคำศัพท์</p>
                  <p className="text-[11px] text-gray-600 mt-0.5">ค้นหาและเพิ่มคำใหม่</p>
                </button>
                <button
                  type="button"
                  onClick={() => setActiveScreen('flashcard')}
                  className={`p-3.5 rounded-xl border text-left transition-colors ${theme.buttonBg} ${theme.accentText}`}
                >
                  <p className="text-sm font-extrabold">แฟลชการ์ด</p>
                  <p className="text-[11px] text-gray-600 mt-0.5">ทบทวนคำที่ยังไม่แม่น</p>
                </button>
                <button
                  type="button"
                  onClick={() => setActiveScreen('quiz')}
                  className={`p-3.5 rounded-xl border text-left transition-colors ${theme.buttonBg} ${theme.accentText}`}
                >
                  <p className="text-sm font-extrabold">เกม</p>
                  <p className="text-[11px] text-gray-600 mt-0.5">ทดสอบคำที่จำได้แล้ว</p>
                </button>
              </div>
            </div>
          </div>
        )}

        {activeScreen === 'vocab' && (
          <div className="px-6 max-w-2xl mx-auto space-y-4">
            {/* ช่องค้นหาสไตล์ดิกชันนารี + AI */}
            <div className={`border rounded-2xl p-3 shadow-sm space-y-2.5 ${cardSurface}`}>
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
                    className={`w-full pl-9 pr-8 py-2 text-sm border rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-200 ${inputSurface}`}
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

              {aiResult && (
                <div className={`border rounded-xl p-3.5 space-y-2 ${softBoxSurface}`}>
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className={`text-lg font-extrabold ${theme.accentText}`}>
                          {aiResult.word}
                        </span>
                        <span className={`text-[11px] px-2 py-0.5 rounded-full font-semibold ${theme.accentBg} ${theme.accentText}`}>
                          {aiResult.partOfSpeech}
                        </span>
                        <span className={`text-[10px] px-2 py-0.5 rounded-full border text-gray-600 ${inputSurface}`}>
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
                        className={`px-2.5 py-1.5 rounded-xl border text-xs font-medium ${slowAudioBtn}`}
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
              cardBorder={darkMode ? 'border-[#E3D7BE]' : theme.cardBorder}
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
              <div className={`border rounded-2xl p-6 text-center space-y-2.5 ${cardSurface}`}>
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
                      className={`border rounded-2xl p-4 shadow-sm flex flex-col justify-between gap-3 ${cardSurface}`}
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

                      <div className={`pt-2 border-t flex items-center justify-between gap-2 ${darkMode ? 'border-[#E8DEC8]' : 'border-gray-100'}`}>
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
                            className={`px-2.5 py-1.5 rounded-xl border text-xs font-medium ${slowAudioBtn}`}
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
            cardBorder={darkMode ? 'border-[#E3D7BE]' : theme.cardBorder}
            accentBg={theme.accentBg}
            accentText={theme.accentText}
            buttonBg={theme.buttonBg}
          />
        )}

        {activeScreen === 'tense' && (
          <TenseGuideView
            cardBorder={darkMode ? 'border-[#E3D7BE]' : theme.cardBorder}
            accentBg={theme.accentBg}
            accentText={theme.accentText}
            buttonBg={theme.buttonBg}
          />
        )}

        {upcomingGuide && (
          <div className="px-6 max-w-2xl mx-auto py-10">
            <div
              className={`border rounded-2xl p-8 text-center space-y-3 shadow-sm ${cardSurface}`}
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
