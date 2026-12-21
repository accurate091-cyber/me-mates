import React from 'react';
import type { ThemeConfig } from '../../themes';
import type { PlaybackMode } from '../../hooks/useSpellingEngine';

interface ModeSelectorProps {
  currentMode: PlaybackMode;
  onSelectMode: (mode: PlaybackMode) => void;
  isDarkMode: boolean;
  theme: ThemeConfig;
}

export function ModeSelector({
  currentMode,
  onSelectMode,
  isDarkMode,
  theme,
}: ModeSelectorProps) {
  const modes: { id: PlaybackMode; label: string; desc: string; icon: string }[] = [
    {
      id: 'manual',
      label: 'Manual',
      desc: 'ระบบอ่านและเว้นจังหวะ แต่รอให้คุณกด Next เพื่อไปคำถัดไป',
      icon: '🖐️',
    },
    {
      id: 'auto',
      label: 'Auto ',
      desc: 'เล่นต่อยาวทั้งชุดทันที เว้น 1 วินาทีหลังแปลไทยแล้วดีดคำถัดไป',
      icon: '⚡',
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
      {modes.map((m) => {
        const isSelected = currentMode === m.id;
        return (
          <button
            key={m.id}
            type="button"
            onClick={() => onSelectMode(m.id)}
            className={`p-4 rounded-3xl border transition-all text-left flex flex-col justify-between space-y-2 ${
              isSelected
                ? isDarkMode
                  ? 'border-[#C89D54] bg-[#FFF8EE] shadow-md scale-[1.01]'
                  : 'border-[#2D3142] bg-amber-50/60 shadow-md scale-[1.01]'
                : isDarkMode
                ? 'border-[#E3D7BE]/40 bg-[#F4EDE0]/50 hover:border-[#E3D7BE]'
                : 'border-gray-200 bg-white hover:border-gray-300'
            }`}
          >
            <div className="flex items-start justify-between">
              <span className="text-2xl">{m.icon}</span>
              <span
                className={`text-xs px-2.5 py-0.5 rounded-full font-bold ${
                  isSelected
                    ? `${theme.accentBg} ${theme.accentText}`
                    : 'bg-black/5 text-gray-400'
                }`}
              >
                {isSelected ? 'เลือกใช้งานอยู่' : 'เลือก'}
              </span>
            </div>

            <div className="space-y-1">
              <h3 className={`text-sm font-extrabold ${theme.accentText}`}>
                {m.label}
              </h3>
              <p className="text-xs text-gray-500 leading-relaxed">
                {m.desc}
              </p>
            </div>
          </button>
        );
      })}
    </div>
  );
}
