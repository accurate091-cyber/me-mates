import React from 'react';
import type { ScreenMode } from '../../types'; // หรือปรับตามตำแหน่งไฟล์ Types ของคุณ

const GUIDE_ITEMS: { id: ScreenMode; label: string }[] = [
  { id: 'ipa', label: 'คู่มือ IPA' },
  { id: 'tense', label: 'คู่มือ Tense' },
  { id: 'pos', label: 'Part of Speech' },
  { id: 'advanced', label: 'โครงสร้างประโยคขั้นสูง' },
  { id: 'connectors', label: 'การเชื่อมโยงประโยค' },
  { id: 'collocations', label: 'คำศัพท์คู่ใช้ร่วม' },
];

interface GuideDropdownProps {
  activeScreen: ScreenMode;
  isGuideActive: boolean;
  isGuideOpen: boolean;
  onToggle: () => void;
  onSelectGuide: (id: ScreenMode) => void;
  isDarkMode: boolean;
  guideRef: React.RefObject<HTMLDivElement | null>;
}

export function GuideDropdown({
  activeScreen,
  isGuideActive,
  isGuideOpen,
  onToggle,
  onSelectGuide,
  isDarkMode,
  guideRef,
}: GuideDropdownProps) {
  const surfacePopup = isDarkMode
    ? 'bg-[#FBF7EE] border-[#E3D7BE]'
    : 'bg-white border-gray-200';
  const surfacePill = isDarkMode
    ? 'bg-[#FBF7EE] text-[#2D2A24] shadow-sm'
    : 'bg-white text-[#2D3142] shadow-sm';
  const textPrimary = isDarkMode ? 'text-[#2D2A24]' : 'text-[#2D3142]';
  const textMuted = isDarkMode ? 'text-[#6B6254]' : 'text-gray-500';
  const hoverItem = isDarkMode ? 'hover:bg-[#F1E8D6]' : 'hover:bg-gray-50';

  return (
    <div className="relative" ref={guideRef}>
      <button
        type="button"
        onClick={onToggle}
        className={`px-3 py-1 rounded-lg text-xs font-semibold whitespace-nowrap transition-all flex items-center gap-1 ${
          isGuideActive || isGuideOpen
            ? surfacePill
            : `${textMuted} hover:${textPrimary}`
        }`}
      >
        <span>คู่มือ</span>
        <span className="text-[9px]">{isGuideOpen ? '▲' : '▼'}</span>
      </button>

      {isGuideOpen && (
        <div
          className={`absolute right-0 mt-2 w-52 border rounded-2xl shadow-xl p-1.5 z-30 space-y-0.5 ${surfacePopup}`}
        >
          {GUIDE_ITEMS.map((item) => {
            const isActive = item.id === activeScreen;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectGuide(item.id)}
                className={`w-full text-left px-3 py-2 rounded-xl text-xs transition-colors flex items-center justify-between ${
                  isActive
                    ? `${
                        isDarkMode ? 'bg-[#EFE7D6]' : 'bg-gray-100'
                      } ${textPrimary} font-bold`
                    : `${textMuted} ${hoverItem} font-medium`
                }`}
              >
                <span>{item.label}</span>
                {isActive && <span className="text-[10px]">✓</span>}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
