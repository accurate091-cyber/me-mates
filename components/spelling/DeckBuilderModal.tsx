import React, { useState } from 'react';
import type { ThemeConfig } from '../../themes';

export interface BaseWord {
  id: string;
  word: string;
  ipa?: string;
  meaning: string;
  partOfSpeech?: string;
}

interface DeckBuilderModalProps {
  isOpen: boolean;
  onClose: () => void;
  availableWords: BaseWord[];
  selectedWordIds: string[];
  onSelectWord: (wordId: string) => void;
  onToggleAll: (all: boolean) => void;
  darkMode: boolean;
  theme: ThemeConfig;
}

export function DeckBuilderModal({
  isOpen,
  onClose,
  availableWords,
  selectedWordIds,
  onSelectWord,
  onToggleAll,
  darkMode,
  theme,
}: DeckBuilderModalProps) {
  const [searchQuery, setSearchQuery] = useState('');

  if (!isOpen) return null;

  const filteredWords = availableWords.filter((w) =>
    w.word.toLowerCase().includes(searchQuery.toLowerCase()) ||
    w.meaning.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const allSelected =
    availableWords.length > 0 &&
    availableWords.every((w) => selectedWordIds.includes(w.id));

  const surface = darkMode
    ? 'bg-[#FBF7EE] border-[#E3D7BE] text-[#2D2A24]'
    : 'bg-white border-gray-200 text-[#2D3142]';

  const rowHover = darkMode ? 'hover:bg-[#F2E8D5]' : 'hover:bg-gray-50';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
      <div
        className={`w-full max-w-lg rounded-3xl border shadow-2xl p-6 flex flex-col max-h-[85vh] space-y-4 ${surface}`}
      >
        <div className="flex items-center justify-between">
          <h2 className={`text-lg font-extrabold ${theme.accentText}`}>
            จัดการชุดคำศัพท์ (Deck Builder)
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="p-1 rounded-full hover:bg-black/5 text-gray-500"
            title="ปิดหน้าต่าง"
          >
            ✕
          </button>
        </div>

        {/* แถบค้นหา และปุ่มเลือกทั้งหมด */}
        <div className="flex items-center gap-2">
          <input
            type="text"
            placeholder="ค้นหาคำศัพท์ในคลัง..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className={`flex-1 px-3.5 py-2 rounded-xl text-xs border focus:outline-none focus:ring-2 ${
              darkMode
                ? 'bg-[#F4EDE0] border-[#DFD2B7] text-[#2D2A24]'
                : 'bg-gray-50 border-gray-200 text-[#2D3142]'
            }`}
          />
          <button
            type="button"
            onClick={() => onToggleAll(!allSelected)}
            className={`px-3 py-2 rounded-xl text-xs font-bold transition-colors ${
              darkMode
                ? 'bg-[#3D362B] text-white'
                : 'bg-gray-100 text-[#2D3142] hover:bg-gray-200'
            }`}
          >
            {allSelected ? 'ยกเลิกเลือกทั้งหมด' : 'เลือกทั้งหมด'}
          </button>
        </div>

        {/* รายการคำศัพท์ */}
        <div className="flex-1 overflow-y-auto space-y-1.5 pr-1 max-h-[50vh]">
          {filteredWords.length === 0 ? (
            <p className="text-center text-xs text-gray-400 py-6">
              ไม่พบคำศัพท์ที่ค้นหา
            </p>
          ) : (
            filteredWords.map((item) => {
              const isSelected = selectedWordIds.includes(item.id);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectWord(item.id)}
                  className={`w-full flex items-center justify-between p-3 rounded-2xl border transition-all text-left ${rowHover} ${
                    isSelected
                      ? darkMode
                        ? 'border-[#C89D54] bg-[#FFF8EE]'
                        : 'border-[#2D3142] bg-amber-50/50'
                      : darkMode
                      ? 'border-[#E3D7BE]/50'
                      : 'border-gray-100'
                  }`}
                >
                  <div className="space-y-0.5 min-w-0 pr-2">
                    <div className="flex items-center gap-2">
                      <span className="font-extrabold text-sm truncate">
                        {item.word}
                      </span>
                      {item.ipa && (
                        <span className="text-[11px] font-mono text-gray-400">
                          {item.ipa}
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-gray-500 truncate">
                      {item.meaning}
                    </p>
                  </div>

                  <span
                    className={`w-5 h-5 rounded-full border flex items-center justify-center shrink-0 ${
                      isSelected
                        ? darkMode
                          ? 'bg-[#3D362B] border-[#3D362B] text-white'
                          : 'bg-[#2D3142] border-[#2D3142] text-white'
                        : darkMode
                        ? 'border-[#DFD2B7]'
                        : 'border-gray-300'
                    }`}
                  >
                    {isSelected && <span className="text-[10px]">✓</span>}
                  </span>
                </button>
              );
            })
          )}
        </div>

        {/* ปุ่มสรุปสถานะและปิด */}
        <div className="flex items-center justify-between pt-2 border-t border-gray-100">
          <span className="text-xs text-gray-500">
            เลือกคำศัพท์แล้ว{' '}
            <strong className={theme.accentText}>{selectedWordIds.length}</strong> / {availableWords.length} คำ
          </span>
          <button
            type="button"
            onClick={onClose}
            className={`px-6 py-2.5 rounded-xl text-xs font-bold text-white transition-opacity hover:opacity-90 ${
              darkMode ? 'bg-[#3D362B]' : 'bg-[#2D3142]'
            }`}
          >
            ตกลง
          </button>
        </div>
      </div>
    </div>
  );
}
