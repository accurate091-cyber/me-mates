import React from 'react';
import { VOICE_LIST, VoiceId } from '../../services/audioService';
import { ThemeId, ThemeConfig } from '../../themes';
import { FixIdBadge } from '../FixIdBadge';

interface SettingsMenuProps {
  username?: string;
  onUsernameChange?: (name: string) => void;
  avatarId?: string;
  onAvatarChange?: (id: string) => void;
  fixId?: string | null; // <--- เพิ่มตรงนี้
  selectedVoice: VoiceId;
  onVoiceChange: (voice: VoiceId) => void;
  themes: ThemeConfig[];
  themeId: ThemeId;
  onThemeChange: (id: ThemeId) => void;
  fontSize: 'sm' | 'md' | 'lg';
  onFontSizeChange: (size: 'sm' | 'md' | 'lg') => void;
  isDarkMode: boolean;
  onClose: () => void;
}

const AVATAR_OPTIONS = [
  { id: 'cat', label: 'แมว', icon: '🐱' },
  { id: 'spark', label: 'ประกาย', icon: '✨' },
  { id: 'moon', label: 'พระจันทร์', icon: '🌙' },
  { id: 'book', label: 'สมุด', icon: '📘' },
  { id: 'star', label: 'ดาว', icon: '⭐' },
  { id: 'sprout', label: 'ต้นกล้า', icon: '🌱' },
];

const FONT_SIZE_OPTIONS = [
  { id: 'sm' as const, label: 'เล็ก', sample: 'A-' },
  { id: 'md' as const, label: 'ปกติ', sample: 'A' },
  { id: 'lg' as const, label: 'ใหญ่', sample: 'A+' },
];

export function SettingsMenu({
  username = '',
  onUsernameChange,
  avatarId = 'cat',
  onAvatarChange,
  fixId, // <--- รับ prop ตรงนี้
  selectedVoice,
  onVoiceChange,
  themes,
  themeId,
  onThemeChange,
  fontSize,
  onFontSizeChange,
  isDarkMode,
  onClose,
}: SettingsMenuProps) {
  const [openSection, setOpenSection] = React.useState<'profile' | 'voice' | 'theme' | 'font' | null>('profile');
  const [nameDraft, setNameDraft] = React.useState(username);
  const [savedToast, setSavedToast] = React.useState(false);

  React.useEffect(() => {
    setNameDraft(username);
  }, [username]);

  const surfaceSubtle = isDarkMode
    ? 'bg-[#F4EDE0]/70 border-[#E3D7BE]'
    : 'bg-gray-50/50 border-gray-100';
  const surfaceInput = isDarkMode
    ? 'bg-[#FFFDF7] border-[#DFD2B7] text-[#2D2A24]'
    : 'bg-white border-gray-200 text-[#2D3142]';
  const dividerColor = isDarkMode ? 'border-[#E8DEC8]' : 'border-gray-100';
  const textPrimary = isDarkMode ? 'text-[#2D2A24]' : 'text-[#2D3142]';
  const textMuted = isDarkMode ? 'text-[#6B6254]' : 'text-gray-500';
  const hoverItem = isDarkMode ? 'hover:bg-[#F1E8D6]' : 'hover:bg-gray-50';
  const activeBtn = isDarkMode
    ? 'bg-[#3D362B] border-[#3D362B] text-white font-bold shadow-sm'
    : 'bg-[#2D3142] border-[#2D3142] text-white font-bold shadow-sm';

  const toggleSection = (section: 'profile' | 'voice' | 'theme' | 'font') => {
    setOpenSection((prev) => (prev === section ? null : section));
  };

  const handleSaveName = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = nameDraft.trim();
    if (trimmed && onUsernameChange) {
      onUsernameChange(trimmed);
      setSavedToast(true);
      window.setTimeout(() => setSavedToast(false), 1500);
    }
  };

  return (
    <div className="space-y-1.5 pt-1">
      {/* 0. โปรไฟล์ + Fix ID */}
      <div className={`border rounded-xl overflow-hidden ${dividerColor}`}>
        <button
          type="button"
          onClick={() => toggleSection('profile')}
          className={`w-full px-3 py-2 flex items-center justify-between text-xs font-semibold ${textPrimary} ${hoverItem}`}
        >
          <span>👤 โปรไฟล์</span>
          <span className={`text-[10px] ${textMuted}`}>
            {openSection === 'profile' ? '▲' : '▼'}
          </span>
        </button>

        {openSection === 'profile' && (
          <div className={`p-2.5 border-t space-y-2.5 ${surfaceSubtle}`}>
            {/* <--- แก้ตรงนี้ให้ส่ง fixId เข้าไป */}
            {fixId && <FixIdBadge fixId={fixId} className="w-full" />}

            {onUsernameChange && (
              <form onSubmit={handleSaveName} className="flex gap-1.5">
                <input
                  type="text"
                  value={nameDraft}
                  onChange={(e) => setNameDraft(e.target.value)}
                  placeholder="ชื่อผู้ใช้งาน"
                  className={`min-w-0 flex-1 rounded-lg border px-2.5 py-1.5 text-xs outline-none ${surfaceInput}`}
                />
                <button
                  type="submit"
                  className={`rounded-lg border px-3 py-1.5 text-xs cursor-pointer ${activeBtn}`}
                >
                  {savedToast ? '✓' : 'บันทึก'}
                </button>
              </form>
            )}

            {onAvatarChange && (
              <div className="grid grid-cols-3 gap-1.5">
                {AVATAR_OPTIONS.map((av) => {
                  const isActive = avatarId === av.id;
                  return (
                    <button
                      key={av.id}
                      type="button"
                      onClick={() => onAvatarChange(av.id)}
                      className={`px-2 py-1.5 rounded-lg border text-xs flex items-center justify-center gap-1 transition-all ${
                        isActive ? activeBtn : `${surfaceInput} hover:opacity-85`
                      }`}
                    >
                      <span>{av.icon}</span>
                      <span>{av.label}</span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </div>

      {/* 1. เมนูเสียงอ่าน */}
      <div className={`border rounded-xl overflow-hidden ${dividerColor}`}>
        <button
          type="button"
          onClick={() => toggleSection('voice')}
          className={`w-full px-3 py-2 flex items-center justify-between text-xs font-semibold ${textPrimary} ${hoverItem}`}
        >
          <span>🔊 เสียงอ่าน</span>
          <span className={`text-[10px] ${textMuted}`}>
            {openSection === 'voice' ? '▲' : '▼'}
          </span>
        </button>

        {openSection === 'voice' && (
          <div className={`p-2.5 border-t ${surfaceSubtle}`}>
            <div className="grid grid-cols-2 gap-1.5">
              {VOICE_LIST.map((voice) => {
                const isActive = selectedVoice === voice.id;
                const accentLabel = voice.locale === 'en-GB' ? 'UK' : 'US';
                const genderLabel = voice.gender === 'female' ? 'หญิง' : 'ชาย';
                return (
                  <button
                    key={voice.id}
                    type="button"
                    onClick={() => onVoiceChange(voice.id)}
                    className={`px-2.5 py-2 rounded-lg border text-left transition-all flex flex-col gap-0.5 ${
                      isActive ? activeBtn : `${surfaceInput} hover:opacity-85`
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold leading-none">
                        {voice.label}
                      </span>
                      {isActive && <span className="text-[10px]">✓</span>}
                    </div>
                    <span className="text-[10px] leading-none opacity-80">
                      {accentLabel} · {genderLabel}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* 2. เมนูธีมสี */}
      <div className={`border rounded-xl overflow-hidden ${dividerColor}`}>
        <button
          type="button"
          onClick={() => toggleSection('theme')}
          className={`w-full px-3 py-2 flex items-center justify-between text-xs font-semibold ${textPrimary} ${hoverItem}`}
        >
          <span>🎨 ธีมสี</span>
          <span className={`text-[10px] ${textMuted}`}>
            {openSection === 'theme' ? '▲' : '▼'}
          </span>
        </button>

                {openSection === 'theme' && (
          <div className={`p-3 border-t space-y-2.5 ${surfaceSubtle}`}>
            <div className="grid grid-cols-6 gap-2">
              {themes.map((t) => {
                const isActive = t.id === themeId;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => onThemeChange(t.id)}
                    className={`w-8 h-8 rounded-full border-2 transition-all relative flex items-center justify-center mx-auto ${
                      isActive
                        ? `${isDarkMode ? 'border-[#3D362B]' : 'border-[#2D3142]'} scale-110 shadow-sm`
                        : `${isDarkMode ? 'border-[#FBF7EE]' : 'border-white'} hover:scale-105 shadow-sm`
                    }`}
                    title={t.name}
                    aria-label={t.name}
                  >
                    <span className={`w-6 h-6 rounded-full ${t.dot}`} />
                    {isActive && (
                      <span className="absolute inset-0 flex items-center justify-center text-[10px] text-white font-bold drop-shadow-[0_1px_2px_rgba(0,0,0,0.65)]">
                        ✓
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            {/* แสดงชื่อธีมที่เลือกอยู่ด้านล่าง */}
            <div className={`pt-1.5 border-t text-center text-xs font-semibold ${dividerColor} ${textPrimary}`}>
              ธีมที่เลือก: <span className="font-bold">{themes.find((t) => t.id === themeId)?.name ?? themeId}</span>
            </div>
          </div>
        )}
      </div>

      {/* 3. เมนูขนาดตัวอักษร */}
      <div className={`border rounded-xl overflow-hidden ${dividerColor}`}>
        <button
          type="button"
          onClick={() => toggleSection('font')}
          className={`w-full px-3 py-2 flex items-center justify-between text-xs font-semibold ${textPrimary} ${hoverItem}`}
        >
          <span>🔠 ขนาดตัวอักษร</span>
          <span className={`text-[10px] ${textMuted}`}>
            {openSection === 'font' ? '▲' : '▼'}
          </span>
        </button>

        {openSection === 'font' && (
          <div className={`p-2.5 border-t ${surfaceSubtle}`}>
            <div className="grid grid-cols-3 gap-1.5">
              {FONT_SIZE_OPTIONS.map((opt) => {
                const isActive = fontSize === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => onFontSizeChange(opt.id)}
                    className={`py-1.5 rounded-lg border text-xs transition-all flex flex-col items-center gap-0.5 ${
                      isActive ? activeBtn : `${surfaceInput} hover:opacity-85`
                    }`}
                  >
                    <span className="font-bold leading-none">{opt.sample}</span>
                    <span className="text-[10px] leading-none opacity-85">{opt.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>

      <button
        type="button"
        onClick={onClose}
        className={`w-full mt-1 py-1.5 rounded-xl border text-xs font-semibold ${dividerColor} ${textMuted} ${hoverItem}`}
      >
        ปิด
      </button>
    </div>
  );
}
