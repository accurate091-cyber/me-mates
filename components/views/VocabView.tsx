import React from 'react';
import { audioService } from '../../services/audioService';
import { AddWordForm } from '../AddWordForm';
import type { AutoFillResult } from '../../services/wordHelperService';

interface WordItem {
  id: string;
  word: string;
  meaning: string;
  ipa?: string;
  partOfSpeech?: string;
  example?: string;
  wordFamily?: string[];
}

interface VocabViewProps {
  words: WordItem[];
  filteredWords: WordItem[];
  searchQuery: string;
  onSearchChange: (q: string) => void;
  aiSearching: boolean;
  aiError: string;
  aiResult: (AutoFillResult & { word: string }) | null;
  aiSavedNotice: string;
  handleAiLookup: () => void;
  handleSaveAiResult: () => void;
  clearSearch: () => void;
  isAlreadyInDeck: boolean;
  addCustomWord: (wordData: unknown) => void;
  deleteCustomWord: (id: string) => void;
  darkMode: boolean;
  theme: {
    cardBorder: string;
    accentBg: string;
    accentText: string;
    buttonBg: string;
  };
  renderHighlightedExample: (example: string, targetWord: string) => React.ReactNode;
}

export function VocabView({
  filteredWords,
  words,
  searchQuery,
  onSearchChange,
  aiSearching,
  aiError,
  aiResult,
  aiSavedNotice,
  handleAiLookup,
  handleSaveAiResult,
  clearSearch,
  isAlreadyInDeck,
  addCustomWord,
  deleteCustomWord,
  darkMode,
  theme,
  renderHighlightedExample,
}: VocabViewProps) {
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

  return (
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
              onChange={(e) => onSearchChange(e.target.value)}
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

        {aiError && <p className="text-xs text-red-600 px-1">{aiError}</p>}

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

            {aiResult.wordFamily?.length > 0 && (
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
        <h2 className={`text-xl font-bold ${darkMode ? 'text-white' : theme.accentText}`}>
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
                        {item.partOfSpeech || '—'}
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
                        className="px-2.5 py-1.5 rounded-xl border border-red-100 bg-red-50 hover:bg-red-100 text-[11px] font-medium text-red-600"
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
  );
}
