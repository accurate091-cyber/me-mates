import React from 'react';

interface ClaimResult {
  awarded?: number;
  bonus?: number;
  streak?: number;
}

interface DailyCheckInModalProps {
  isOpen: boolean;
  isClaiming: boolean;
  currentStreak: number;
  claimResult?: ClaimResult | null;
  error?: string | null;
  onClaim: () => void;
  onClose: () => void;
}

const MILESTONES = [
  { days: 3, reward: '+15' },
  { days: 7, reward: '+40' },
  { days: 14, reward: '+90' },
  { days: 30, reward: '+190' },
];

export function DailyCheckInModal({
  isOpen,
  isClaiming,
  currentStreak,
  claimResult,
  error,
  onClaim,
  onClose,
}: DailyCheckInModalProps) {
  if (!isOpen) return null;

  const basePoints = claimResult?.awarded ?? 10;
  const bonusPoints = claimResult?.bonus ?? 0;
  const displayStreak = claimResult?.streak ?? currentStreak;
  const nextMilestone =
    MILESTONES.find((m) => displayStreak < m.days) ?? MILESTONES[MILESTONES.length - 1];
  const progressPct = Math.min(
    100,
    Math.round((displayStreak / nextMilestone.days) * 100)
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#231b15]/55 px-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="checkin-title"
    >
      <div className="relative w-full max-w-sm rounded-[28px] border border-[#efe2c6] bg-[#fffdf9] px-5 pt-14 pb-6 text-center text-[#2D3142] shadow-[0_24px_60px_rgba(35,27,21,0.28)]">
        {/* ปุ่มปิดมุมขวาบน */}
        <button
          type="button"
          onClick={onClose}
          aria-label="ปิดหน้าต่างเช็กอิน"
          className="absolute top-3.5 right-3.5 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-black/[0.05] text-xs font-bold text-[#2D3142]/70 transition-colors hover:bg-black/10 hover:text-[#2D3142]"
        >
          ✕
        </button>

        {/* วงกลมมาสคอตลอยขอบบน */}
        <div className="absolute -top-11 left-1/2 flex h-22 w-22 -translate-x-1/2 items-center justify-center rounded-full border-4 border-[#f6d98a] bg-gradient-to-br from-[#fff5d6] via-[#ffe8b3] to-[#f7c873] shadow-[0_10px_24px_rgba(245,158,11,0.25)]">
          <span className="text-4xl leading-none" aria-hidden="true">
            🐱
          </span>
          <span className="absolute -right-0.5 -bottom-0.5 flex h-7 w-7 items-center justify-center rounded-full bg-[#2D3142] text-xs text-[#ffe082] shadow">
            ✦
          </span>
        </div>

        {/* หัวข้อและสตรีค */}
        <div className="space-y-1">
          <h2 id="checkin-title" className="text-xl font-extrabold tracking-tight">
            เช็กอินรายวัน ✨
          </h2>
          <div className="inline-flex items-center gap-1.5 rounded-full bg-[#fff3d1] px-3 py-1 text-xs font-bold text-[#9a5b00]">
            <span>🔥 ต่อเนื่องวันที่ {displayStreak}</span>
            <span className="opacity-40">•</span>
            <span>เป้าหมาย {nextMilestone.days} วัน</span>
          </div>
        </div>

        {/* การ์ดรางวัลหลัก */}
        <div className="mt-4 rounded-2xl border border-[#f5dfa4] bg-gradient-to-b from-[#fff9e6] to-[#fff2cc] p-4">
          <div className="text-[11px] font-bold uppercase tracking-wider text-[#9c6b19]">
            รางวัลประจำวันนี้
          </div>
          <div className="mt-1 flex items-baseline justify-center gap-1.5">
            <span className="text-3xl font-black text-[#e67e00]">
              +{basePoints}
            </span>
            <span className="text-sm font-extrabold text-[#2D3142]">
              Pixie Dust
            </span>
          </div>
          {bonusPoints > 0 && (
            <div className="mt-1 inline-block rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-bold text-emerald-700">
              โบนัสพิเศษ +{bonusPoints}
            </div>
          )}
          <p className="mt-1.5 text-xs text-[#2D3142]/65">
            ฐาน +10 • สะสมไว้ใช้ในระบบสะสมและกิจกรรมของแอป
          </p>
        </div>

        {/* แถบความคืบหน้า + เป้าหมายโบนัส */}
        <div className="mt-4 space-y-2 text-left">
          <div className="flex items-center justify-between text-[11px] font-semibold text-[#2D3142]/70">
            <span>ความคืบหน้าสู่โบนัส {nextMilestone.days} วัน</span>
            <span>{progressPct}%</span>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-[#efe7d6]">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#f59e0b] to-[#fbbf24] transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>

          <div className="grid grid-cols-4 gap-1.5 pt-1 text-center">
            {MILESTONES.map((m) => {
              const reached = displayStreak >= m.days;
              return (
                <div
                  key={m.days}
                  className={`rounded-xl border px-1.5 py-2 transition-colors ${
                    reached
                      ? 'border-amber-400/70 bg-amber-50 text-[#9a5b00]'
                      : 'border-[#e8decb] bg-[#faf7f0] text-[#2D3142]/60'
                  }`}
                >
                  <div className="text-[11px] font-extrabold">{m.days} วัน</div>
                  <div className="mt-0.5 text-[11px] font-bold text-amber-600">
                    {m.reward}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {error && (
          <p className="mt-3 rounded-xl bg-rose-50 px-3 py-2 text-xs font-semibold text-rose-600">
            {error}
          </p>
        )}

        {/* ปุ่มรับรางวัล */}
        <div className="mt-4 space-y-2">
          <button
            type="button"
            disabled={isClaiming}
            onClick={onClaim}
            className="w-full cursor-pointer rounded-2xl bg-gradient-to-r from-[#f59e0b] via-[#ff9f0a] to-[#f97316] px-4 py-3 text-sm font-extrabold text-white shadow-[0_10px_24px_rgba(245,158,11,0.35)] transition-all hover:brightness-105 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isClaiming ? 'กำลังรับ Pixie Dust...' : 'กดรับ Pixie Dust'}
          </button>
          <p className="text-[11px] text-[#2D3142]/50">
            กลับมาเช็กอินทุกวันเพื่อรักษาสตรีคให้ต่อเนื่อง
          </p>
        </div>
      </div>
    </div>
  );
}
