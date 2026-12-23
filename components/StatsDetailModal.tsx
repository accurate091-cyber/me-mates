import React from 'react';

export type StatsDetailType = 'streak' | 'pixie' | null;

interface StatsDetailModalProps {
  type: StatsDetailType;
  streak: number;
  pixieDust: number;
  onClose: () => void;
  onOpenCheckIn: () => void;
}

const MILESTONES = [
  { days: 3, reward: '+15' },
  { days: 7, reward: '+40' },
  { days: 14, reward: '+90' },
  { days: 30, reward: '+190' },
];

export function StatsDetailModal({
  type,
  streak,
  pixieDust,
  onClose,
  onOpenCheckIn,
}: StatsDetailModalProps) {
  if (!type) return null;

  const isStreak = type === 'streak';
  const nextMilestone =
    MILESTONES.find((m) => streak < m.days) ?? MILESTONES[MILESTONES.length - 1];
  const progressPct = Math.min(
    100,
    Math.round((streak / nextMilestone.days) * 100)
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#231b15]/50 px-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-xs rounded-[24px] border border-[#efe2c6] bg-[#fffdf9] p-5 text-[#2D3142] shadow-[0_20px_50px_rgba(35,27,21,0.22)]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="ปิดหน้าต่าง"
          className="absolute top-3 right-3 flex h-7 w-7 cursor-pointer items-center justify-center rounded-full bg-black/[0.05] text-xs font-bold text-[#2D3142]/70 hover:bg-black/10"
        >
          ✕
        </button>

        {isStreak ? (
          <div className="space-y-4">
            <div className="text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#fff3d1] text-2xl">
                🔥
              </div>
              <h3 className="mt-2 text-lg font-extrabold">
                Streak ต่อเนื่อง {streak} วัน
              </h3>
              <p className="text-xs text-[#2D3142]/65">
                เช็กอินทุกวันเพื่อสะสมโบนัส Pixie Dust เพิ่ม
              </p>
            </div>

            <div className="space-y-1.5">
              <div className="flex justify-between text-[11px] font-bold text-[#9a5b00]">
                <span>เป้าหมายถัดไป: {nextMilestone.days} วัน</span>
                <span>{progressPct}%</span>
              </div>
              <div className="h-2 w-full overflow-hidden rounded-full bg-[#efe7d6]">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#f59e0b] to-[#fbbf24]"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
            </div>

            <div className="grid grid-cols-4 gap-1.5 text-center">
              {MILESTONES.map((m) => {
                const reached = streak >= m.days;
                return (
                  <div
                    key={m.days}
                    className={`rounded-xl border px-1 py-1.5 ${
                      reached
                        ? 'border-amber-400 bg-amber-50 text-[#9a5b00]'
                        : 'border-[#e8decb] bg-[#faf7f0] text-[#2D3142]/60'
                    }`}
                  >
                    <div className="text-[11px] font-extrabold">{m.days} วัน</div>
                    <div className="text-[10px] font-bold text-amber-600">
                      {m.reward}
                    </div>
                  </div>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenCheckIn();
              }}
              className="w-full cursor-pointer rounded-xl bg-gradient-to-r from-[#f59e0b] to-[#f97316] py-2.5 text-xs font-extrabold text-white shadow hover:brightness-105"
            >
              เปิดหน้าเช็กอินรายวัน
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#fff8d6] text-2xl">
                ✨
              </div>
              <h3 className="mt-2 text-lg font-extrabold">
                {pixieDust} Pixie Dust
              </h3>
              <p className="text-xs text-[#2D3142]/65">
                แต้มสะสมสำหรับใช้สุ่มกาชาและกิจกรรมในแอป
              </p>
            </div>

            <div className="space-y-2 rounded-2xl border border-[#f5dfa4] bg-[#fffaf0] p-3 text-xs">
              <div className="flex items-center justify-between">
                <span className="font-semibold">เช็กอินรายวัน (ฐาน)</span>
                <span className="font-extrabold text-[#e67e00]">+10</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="font-semibold">โบนัสครบ 3 วัน</span>
                <span className="font-extrabold text-[#e67e00]">+15</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="font-semibold">โบนัสครบ 7 วัน</span>
                <span className="font-extrabold text-[#e67e00]">+40</span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenCheckIn();
              }}
              className="w-full cursor-pointer rounded-xl bg-[#2D3142] py-2.5 text-xs font-extrabold text-white hover:bg-[#3a3f54]"
            >
              เช็กอินรับเพิ่มวันนี้
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
