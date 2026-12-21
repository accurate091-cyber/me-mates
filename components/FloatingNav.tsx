import { React, useState } from 'react';

interface FloatingNavProps {
  onSelect: (view: 'ipa' | 'tense' | 'pos' | 'quiz') => void;
}

export function FloatingNav({ onSelect }: FloatingNavProps) {
  const [isOpen, setIsOpen] = useState(false);

  const menuItems = [
    { id: 'ipa' as const, label: 'IPA' },
    { id: 'tense' as const, label: 'Tense' },
    { id: 'pos' as const, label: 'POS' },
    { id: 'quiz' as const, label: 'Quiz' },
  ];

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col-reverse items-end gap-3">
      {/* ปุ่มหลัก Floating Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex h-14 w-14 items-center justify-center rounded-full bg-[#2D3142] text-white shadow-lg transition-transform active:scale-95"
        aria-label="Toggle menu"
      >
        {isOpen ? (
          <span className="text-xl">✕</span>
        ) : (
          <span className="text-xl">✦</span>
        )}
      </button>

      {/* เมนูย่อยที่จะกางออกมา */}
      {isOpen && (
        <div className="flex flex-col gap-2 rounded-2xl bg-white/95 p-2 shadow-xl ring-1 ring-black/5 backdrop-blur-md">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                onSelect(item.id);
                setIsOpen(false);
              }}
              className="flex items-center justify-center rounded-xl px-4 py-2 text-sm font-semibold text-[#2D3142] hover:bg-gray-100 active:scale-95"
            >
              {item.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
