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
  onRestoreByFixId?: (fixIdInput: string) => Promise<{ ok: boolean; message: string }>;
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
  onRestoreByFixId,
  onClose,
}: ProfileModalProps) {
  const [nameInput, setNameInput] = useState(username);
  const [selectedAvatar, setSelectedAvatar] = useState(avatarId || 'cat');

  const [restoreInput, setRestoreInput] = useState('');
  const [isRestoring, setIsRestoring] = useState(false);
  const [restoreMsg, setRestoreMsg] = useState<{ ok: boolean; text: string } | null>(null);

  useEffect(() => {
    if (isOpen) {
      setNameInput(username);
      setSelectedAvatar(avatarId || 'cat');
      setRestoreInput('');
      setRestoreMsg(null);
      setIsRestoring(false);
    }
  }, [isOpen, username, avatarId]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = nameInput.trim() || 'ผู้เรียน';
    onSave({ username: trimmed, avatarId: selectedAvatar });
    onClose();
  };

  const handleRestore = async () => {
    const cleaned = restoreInput.trim().toUpperCase();
    if (!cleaned) {
      setRestoreMsg({ ok: false, text: 'กรุณากรอก Fix ID ก่อนครับ' });
      return;
    }

    if (typeof onRestoreByFixId !== 'function') {
      setRestoreMsg({
        ok: false,
        text: 'ยังไม่พบฟังก์ชันกู้คืน กรุณาตรวจสอบไฟล์ App.tsx',
      });
      return;
    }

    setIsRestoring(true);
    setRestoreMsg(null);
    try {
      const res = await onRestoreByFixId(cleaned);
      setRestoreMsg({ ok: res.ok, text: res.message });
      if (res.ok) {
        setRestoreInput('');
      }
    } catch (err) {
      console.error('Restore failed:', err);
      setRestoreMsg({
        ok: false,
        text: 'เชื่อมต่อไม่สำเร็จ หรือมีข้อผิดพลาดในระบบ',
      });
    } finally {
      setIsRestoring(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4">
      <div className="w-full max-w-sm rounded-2xl bg-white p-5 text-[#2D3142] shadow-xl max-h-[90vh] overflow-y-auto">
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

        {/* แสดง Fix ID เสมอ เพื่อให้เช็กได้ง่าย */}
        <div className="mb-4">
          {fixId ? (
            <FixIdBadge fixId={fixId} />
          ) : (
            <div className="rounded-xl border border-dashed border-gray-300 bg-gray-50 px-3 py-2.5 text-center">
              <p className="text-[11px] font-semibold text-gray-500">Fix ID ของคุณ</p>
              <p className="text-xs text-gray-400 mt-0.5">
                {isRegistered
                  ? 'ไม่พบ Fix ID (กรุณาเช็กการส่งค่าจาก App.tsx)'
                  : 'กรุณากด "สมัครและบันทึก" เพื่อรับ Fix ID'}
              </p>
            </div>
          )}
        </div>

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

        <div className="mt-5 border-t border-gray-200 pt-4">
          <label className="block text-xs font-bold mb-1.5">
            กู้คืน / ย้ายโปรไฟล์ด้วย Fix ID
          </label>
          <p className="text-[11px] text-gray-500 mb-2">
            เปลี่ยนเครื่องหรือล้างเบราว์เซอร์? กรอกรหัส เช่น MM-99ADB53C เพื่อดึงโปรไฟล์เดิมกลับมา
          </p>
          <div className="flex gap-2">
            <input
              type="text"
              value={restoreInput}
              onChange={(e) => setRestoreInput(e.target.value)}
              placeholder="MM-XXXXXXXX"
              className="flex-1 rounded-xl border border-gray-300 px-3 py-2 text-sm uppercase focus:outline-none focus:ring-2 focus:ring-[#2D3142]"
            />
            <button
              type="button"
              onClick={handleRestore}
              disabled={isRestoring}
              className="rounded-xl border border-[#2D3142] px-3 py-2 text-xs font-bold text-[#2D3142] hover:bg-slate-100 disabled:opacity-50 cursor-pointer whitespace-nowrap"
            >
              {isRestoring ? 'กำลังค้นหา...' : 'กู้คืน'}
            </button>
          </div>
          {restoreMsg && (
            <p
              className={`mt-2 text-xs font-medium ${
                restoreMsg.ok ? 'text-emerald-600' : 'text-rose-600'
              }`}
            >
              {restoreMsg.text}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
