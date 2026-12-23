import React from 'react';

export type PracticeTrack = 'listening' | 'grammar' | 'game' | 'spelling';

interface PracticeHubProps {
  darkMode?: boolean;
  onSelectTrack: (track: PracticeTrack) => void;
  onBackHome: () => void;
}

const TRACKS: Array<{
  id: PracticeTrack;
  icon: string;
  title: string;
  subtitle: string;
  badge: string;
}> = [
  {
    id: 'listening',
    icon: '🎧',
    title: 'การฟัง (Listening)',
    subtitle: 'ฝึกฟังเสียงและจับใจความ TOEIC (10 ข้อ)',
    badge: 'Audio',
  },
  {
    id: 'grammar',
    icon: '📐',
    title: 'แกรมมาร์ (Grammar)',
    subtitle: 'แบบทดสอบ TOEIC Diagnostic & โครงสร้างประโยค',
    badge: 'Diagnostic',
  },
  {
    id: 'game',
    icon: '🎮',
    title: 'เล่นเกม (Game)',
    subtitle: 'ควิซคำศัพท์จากคำที่คุณฝึกและจำได้แล้ว',
    badge: 'Quiz',
  },
  {
    id: 'spelling',
    icon: '🔤',
    title: 'สะกดคำ (Spelling)',
    subtitle: 'ฝึกสะกดและฟังเสียงคำศัพท์แบบต่อเนื่อง',
    badge: 'Spelling Studio',
  },
];

export function PracticeHub({
  darkMode = false,
  onSelectTrack,
  onBackHome,
}: PracticeHubProps) {
  return (
    <section className="space-y-4">
      <div className="flex items-center justify-between gap-2">
        <div>
          <h2
            className={`text-xl font-extrabold tracking-tight ${
              darkMode ? 'text-white' : 'text-[#2D3142]'
            }`}
          >
            เลือกโหมดฝึกฝน
          </h2>
          <p
            className={`text-sm ${
              darkMode ? 'text-white/70' : 'text-[#2D3142]/70'
            }`}
          >
            เลือกทักษะที่อยากฝึกวันนี้
          </p>
        </div>
        <button
          type="button"
          onClick={onBackHome}
          className="cursor-pointer rounded-full border border-black/10 bg-white/80 px-3 py-1.5 text-xs font-semibold text-[#2D3142]"
        >
          ← หน้าหลัก
        </button>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {TRACKS.map((track) => (
          <button
            key={track.id}
            type="button"
            onClick={() => onSelectTrack(track.id)}
            className={`flex cursor-pointer flex-col items-start rounded-2xl border p-4 text-left transition-all hover:-translate-y-0.5 ${
              darkMode
                ? 'border-white/10 bg-[#25201c] text-white hover:border-white/25'
                : 'border-black/10 bg-white text-[#2D3142] shadow-sm hover:shadow-md'
            }`}
          >
            <div className="mb-3 flex w-full items-center justify-between">
              <span className="text-2xl">{track.icon}</span>
              <span
                className="rounded-full px-2.5 py-0.5 text-[11px] font-semibold"
                style={{
                  backgroundColor: 'var(--accent-soft, rgba(194, 130, 79, 0.14))',
                  color: 'var(--accent, #c2824f)',
                }}
              >
                {track.badge}
              </span>
            </div>
            <div className="text-base font-bold">{track.title}</div>
            <p
              className={`mt-1 text-xs leading-relaxed ${
                darkMode ? 'text-white/65' : 'text-[#2D3142]/70'
              }`}
            >
              {track.subtitle}
            </p>
          </button>
        ))}
      </div>
    </section>
  );
}
