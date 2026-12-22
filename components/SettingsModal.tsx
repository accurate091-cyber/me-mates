import React from 'react';
import { SettingsMenu } from './Navbar/SettingsMenu';
import { type VoiceId } from '../services/audioService';
import { type Theme, type ThemeId } from '../themes';

type FontSize = 'sm' | 'md' | 'lg';

interface SettingsModalProps {
  isOpen: boolean;
  username: string;
  avatarId: string;
  fixId?: string | null;
  selectedVoice: VoiceId;
  themes: Theme[];
  themeId: ThemeId;
  fontSize: FontSize;
  isDarkMode: boolean;
  onUsernameChange: (name: string) => void;
  onAvatarChange: (nextAvatar: string) => void;
  onVoiceChange: (voice: VoiceId) => void;
  onThemeChange: (themeId: ThemeId) => void;
  onFontSizeChange: (size: FontSize) => void;
  onOpenProfile: () => void;
  onClose: () => void;
}

export function SettingsModal({
  isOpen,
  username,
  avatarId,
  fixId,
  selectedVoice,
  themes,
  themeId,
  fontSize,
  isDarkMode,
  onUsernameChange,
  onAvatarChange,
  onVoiceChange,
  onThemeChange,
  onFontSizeChange,
  onOpenProfile,
  onClose,
}: SettingsModalProps) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/45 p-3 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md max-h-[85vh] overflow-y-auto rounded-3xl bg-[#F7F3EA] p-4 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-2 flex items-center justify-between px-1">
          <h2 className="text-base font-extrabold text-[#2D3142]">ตั้งค่า</h2>
          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenProfile();
            }}
            className="rounded-full border border-black/10 bg-white px-3 py-1 text-xs font-semibold text-[#2D3142]"
          >
            ซิงก์ / กู้คืน Fix ID
          </button>
        </div>

        <SettingsMenu
          username={username}
          onUsernameChange={onUsernameChange}
          avatarId={avatarId}
          onAvatarChange={onAvatarChange}
          fixId={fixId}
          selectedVoice={selectedVoice}
          onVoiceChange={onVoiceChange}
          themes={themes}
          themeId={themeId}
          onThemeChange={onThemeChange}
          fontSize={fontSize}
          onFontSizeChange={onFontSizeChange}
          isDarkMode={isDarkMode}
          onClose={onClose}
        />
      </div>
    </div>
  );
}
