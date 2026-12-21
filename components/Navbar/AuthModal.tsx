import React, { useState, useEffect } from 'react';
import { FixIdBadge } from '../FixIdBadge';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  userId: string;
  username: string;
  onSaveUsername: (newName: string) => void;
  isDarkMode: boolean;
}

export function AuthModal({
  isOpen,
  onClose,
  userId,
  username,
  onSaveUsername,
  isDarkMode,
}: AuthModalProps) {
  const [draftName, setDraftName] = useState(username);
  const [copied, setCopied] = useState(false);

  // ซิงก์ชื่อทุกครั้งที่เปิด Popup หรือชื่อจากภายนอกเปลี่ยน
  useEffect(() => {
    if (isOpen) {
      setDraftName(username);
      setCopied(false);
    }
  }, [isOpen, username]);

  if (!isOpen) return null;

  const surfaceModal = isDarkMode
    ? 'bg-[#FBF7EE] border-[#E3D7BE] text-[#2D2A24]'
    : 'bg-white border-gray-200 text-[#2D3142]';
  const surfaceBox = isDarkMode
    ? 'bg-[#F4EDE0]/80 border-[#E3D7BE]'
    : 'bg-gray-50 border-gray-200';
  const surfaceInput = isDarkMode
    ? 'bg-[#FFFDF7] border-[#DFD2B7] text-[#2D2A24]'
    : 'bg-white border-gray-200 text-[#2D3142]';
  const textMuted = isDarkMode ? 'text-[#6B6254]' : 'text-gray-500';
  const primaryBtn = isDarkMode
    ? 'bg-[#3D362B] text-white hover:opacity-90'
    : 'bg-[#2D3142] text-white hover:opacity-90';

  const handleCopyId = async () => {
    try {
      await navigator.clipboard.writeText(userId);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback กรณี browser ไม่อนุญาต clipboard API
      const tempInput = document.createElement('input');
      tempInput.value = userId;
      document.body.appendChild(tempInput);
      tempInput.select();
      document.execCommand('copy');
      document.body.removeChild(tempInput);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = draftName.trim();
    onSaveUsername(trimmed || 'ผู้เรียน');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-[2px] p-4"
      onClick={onClose}
    >
      <div
        className={`w-full max-w-sm border rounded-2xl shadow-2xl p-5 space-y-4 ${surfaceModal}`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-base font-extrabold leading-tight">
              บัญชีผู้เรียน
            </h2>
            <p className={`text-xs mt-0.5 ${textMuted}`}>
              จดจำ ID นี้ไว้สำหรับกลับมาใช้งานครั้งถัดไป
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className={`w-8 h-8 rounded-lg flex items-center justify-center text-sm transition-colors ${textMuted} hover:opacity-70`}
            aria-label="ปิดหน้าต่าง"
          >
            ✕
          </button>
        </div>

        {/* ส่วนแสดง ID ถาวร + ปุ่มคัดลอก */}
        <div className={`p-3 rounded-xl border space-y-2 ${surfaceBox}`}>
          <span className={`text-[11px] font-semibold block ${textMuted}`}>
            รหัสประจำตัวถาวร (User ID)
          </span>
          <div className="flex items-center justify-between gap-2">
            <code className="text-sm font-mono font-bold tracking-wide select-all truncate">
              {userId}
            </code>
            <button
              type="button"
              onClick={handleCopyId}
              className={`shrink-0 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                copied
                  ? 'bg-emerald-600 text-white'
                  : primaryBtn
              }`}
            >
              {copied ? 'คัดลอกแล้ว ✓' : 'คัดลอก ID'}
            </button>
          </div>
        </div>

        {/* ฟอร์มแก้ไขชื่อที่แสดง */}
        <form onSubmit={handleSave} className="space-y-3">
          <div className="space-y-1.5">
            <label
              htmlFor="display-name-input"
              className={`text-xs font-semibold block ${textMuted}`}
            >
              ชื่อที่แสดง (เปลี่ยนได้ตลอดเวลา)
            </label>
            <input
              id="display-name-input"
              type="text"
              value={draftName}
              onChange={(e) => setDraftName(e.target.value)}
              placeholder="กรอกชื่อของคุณ..."
              className={`w-full px-3 py-2 text-sm border rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-200 ${surfaceInput}`}
            />
          </div>

          <div className="flex items-center gap-2 pt-1">
            <button
              type="button"
              onClick={onClose}
              className={`flex-1 py-2 rounded-xl border text-xs font-semibold transition-colors ${surfaceBox}`}
            >
              ยกเลิก
            </button>
            <button
              type="submit"
              className={`flex-1 py-2 rounded-xl text-xs font-bold transition-opacity ${primaryBtn}`}
            >
              บันทึกชื่อ
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
