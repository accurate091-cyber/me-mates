import React from 'react';
import { REWARD_CONFIG, getRewardPreview } from '../config/rewardConfig';
import type { CheckInResult } from '../hooks/useDailyCheckIn';

interface DailyCheckInModalProps {
  isOpen: boolean;
  isClaiming: boolean;
  currentStreak: number;
  claimResult: CheckInResult | null;
  error: string | null;
  onClaim: () => void;
  onClose: () => void;
  imageSrc?: string; // วางรูปไว้ที่ public/images/phrom-checkin.png
}

export const DailyCheckInModal: React.FC<DailyCheckInModalProps> = ({
  isOpen,
  isClaiming,
  currentStreak,
  claimResult,
  error,
  onClaim,
  onClose,
  imageSrc = '/images/phrom-checkin.png',
}) => {
  if (!isOpen) return null;

  const nextStreak = currentStreak + 1;
  const preview = getRewardPreview(nextStreak);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm">
      <div className="relative w-full max-w-sm rounded-3xl bg-white p-6 text-center shadow-2xl">
        {/* ช่องรูปมาสคอตน้องพร้อม */}
        <div className="mx-auto -mt-16 mb-3 flex h-28 w-28 items-center justify-center overflow-hidden rounded-full border-4 border-amber-200 bg-amber-50 shadow-md">
          <img
            src={imageSrc}
            alt="น้องพร้อม"
            className="h-full w-full object-cover"
            onError={(e) => {
              // กรณียังไม่ได้วางไฟล์รูป จะซ่อนรูปไม่ให้ขึ้นไอคอนพัง
              e.currentTarget.style.display = 'none';
            }}
          />
        </div>

        {!claimResult ? (
          <>
            <h2 className="text-xl font-bold text-slate-800">
              เช็กอินรายวัน ✨
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              ต่อเนื่องวันที่ <span className="font-semibold text-amber-600">{nextStreak}</span>
            </p>

            {/* กล่องแสดงรางวัลที่จะได้รับ */}
            <div className="my-4 rounded-2xl bg-amber-50 p-4">
              <div className="text-3xl font-extrabold text-amber-600">
                +{preview.total} Pixie Dust
              </div>
              <div className="mt-1 text-xs text-amber-700/80">
                ฐาน +{preview.base}
                {preview.bonus > 0 && ` • โบนัส ${preview.milestoneLabel} +${preview.bonus}`}
              </div>
            </div>

            {/* แถบ Milestone */}
            <div className="mb-5 flex justify-between gap-1.5 text-xs">
              {REWARD_CONFIG.dailyCheckIn.milestones.map((m) => {
                const reached = nextStreak >= m.day;
                return (
                  <div
                    key={m.day}
                    className={`flex-1 rounded-xl border py-1.5 ${
                      reached
                        ? 'border-amber-400 bg-amber-100 font-semibold text-amber-800'
                        : 'border-slate-200 bg-slate-50 text-slate-400'
                    }`}
                  >
                    <div>{m.day} วัน</div>
                    <div>+{m.bonus}</div>
                  </div>
                );
              })}
            </div>

            {error && (
              <p className="mb-3 text-xs text-red-500">{error}</p>
            )}

            <button
              onClick={onClaim}
              disabled={isClaiming}
              className="w-full rounded-2xl bg-amber-500 py-3 font-semibold text-white shadow-sm transition hover:bg-amber-600 disabled:opacity-60"
            >
              {isClaiming ? 'กำลังรับรางวัล...' : 'กดรับ Pixie Dust'}
            </button>
          </>
        ) : (
          <>
            <h2 className="text-xl font-bold text-slate-800">
              ได้รับแล้ว! ✨
            </h2>
            <p className="mt-2 text-2xl font-extrabold text-amber-600">
              +{claimResult.total_reward} Pixie Dust
            </p>
            <p className="mt-1 text-sm text-slate-500">
              รวมทั้งหมดตอนนี้: <span className="font-semibold">{claimResult.new_pixie_dust}</span> Pixie Dust
            </p>

            <button
              onClick={onClose}
              className="mt-5 w-full rounded-2xl bg-slate-800 py-3 font-semibold text-white transition hover:bg-slate-700"
            >
              เริ่มเรียนเลย
            </button>
          </>
        )}
      </div>
    </div>
  );
};
