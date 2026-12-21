import React, { useState, useEffect } from 'react';
import { FixIdBadge } from './FixIdBadge';

const PROFILE_AVATARS = [
  { id: 'cat', label: 'แมว', glyph: '🐱' },
  { id: 'sparkle', label: 'ประกาย', glyph: '✨' },
  { id: 'moon', label: 'พระจันทร์', glyph: '🌙' },
  { id: 'book', label: 'สมุด', glyph: '📘' },
  { id: 'star', label: 'ดาว', glyph: '⭐' },
  { id: 'sprout', label: 'ต้นกล้า', glyph: '🌱' },
];

interface ProfileModalProps {
  isOpen: boolean;
  fixId?: string | null;
  username: string;
  avatarId: string;
  isRegistered: boolean;
  streak?: number;
  pixieDust?: number;
  onSave: (data: { username: string; avatarId: string }) => void;
  onClose: () => void;
}

export function ProfileModal({
  isOpen,
  fixId,
  username,
  avatarId,
  isRegistered,
  streak = 0,
  pixieDust = 0,
  onSave,
  onClose,
}: ProfileModalProps) {
  const [nameInput, setNameInput] = useState(username);
  const [selectedAvatar, setSelectedAvatar] = useState(avatarId || 'cat');

  useEffect(() => {
    if (isOpen) {
      setNameInput(username);
      setSelectedAvatar(avatarId || 'cat');
    }
  }, [isOpen, username, avatarId]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = nameInput.trim() || 'ผู้เรียน';
    onSave({ username: trimmed, avatarId: selectedAvatar });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4">
      <div className="w-full max-w-sm rounded-2xl bg-white p-5 text-[#2D3142] shadow-xl">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-base font-bold">
            {isRegistered ? 'โปรไฟล์ของฉัน' : 'สมัครใช้งานโปรไฟล์'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="text-sm text-gray-500 hover:text-gray-800 cursor-pointer"
          >
            ปิด
          </button>
        </div>

        <div className="mb-3 flex items-center gap-3 rounded-xl bg-slate-100 px-3 py-2 text-xs">
          <span>🔥 Streak: <strong>{streak}</strong> วัน</span>
          <span>✨ Pixie Dust: <strong>{pixieDust}</strong></span>
        </div>

        {fixId && (
          <div className="mb-4">
            <FixIdBadge fixId={fixId} />
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold mb-1">Username</label>
            <input
              type="text"
              value={nameInput}
              onChange={(e) => setNameInput(e.target.value)}
              placeholder="พิมพ์ชื่อผู้ใช้"
              className="w-full rounded-xl border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#2D3142]"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold mb-2">เลือกรูปโปรไฟล์</label>
            <div className="grid grid-cols-3 gap-2">
              {PROFILE_AVATARS.map((item) => {
                const active = selectedAvatar === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedAvatar(item.id)}
                    className={`flex items-center justify-center gap-1.5 rounded-xl border py-2 text-sm cursor-pointer ${
                      active
                        ? 'border-[#2D3142] bg-[#2D3142] text-white font-bold'
                        : 'border-gray-200 bg-white text-[#2D3142] hover:bg-gray-50'
                    }`}
                  >
                    <span>{item.glyph}</span>
                    <span className="text-xs">{item.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <button
            type="submit"
            className="w-full rounded-xl bg-[#2D3142] py-2.5 text-sm font-bold text-white hover:opacity-95 cursor-pointer"
          >
            {isRegistered ? 'บันทึกโปรไฟล์' : 'สมัครและบันทึก'}
          </button>
        </form>
      </div>
    </div>
  );
}
