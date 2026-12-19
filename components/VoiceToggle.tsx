// components/VoiceToggle.tsx
import React, { useState } from 'react';
import { audioService, VoiceGender } from '../services/audioService';

export const VoiceToggle: React.FC = () => {
  const [voiceGender, setVoiceGender] = useState<VoiceGender>(() =>
    audioService.getVoiceGender()
  );

  const handleSelect = (gender: VoiceGender) => {
    setVoiceGender(gender);
    audioService.setVoiceGender(gender);
  };

  return (
    <div className="inline-flex items-center gap-1.5 rounded-full bg-gray-100 p-1 border border-gray-200">
      <button
        type="button"
        onClick={() => handleSelect('female')}
        className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${
          voiceGender === 'female'
            ? 'bg-purple-700 text-white shadow-sm'
            : 'text-gray-600 hover:bg-gray-200'
        }`}
      >
        ผู้หญิง (Ada)
      </button>
      <button
        type="button"
        onClick={() => handleSelect('male')}
        className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${
          voiceGender === 'male'
            ? 'bg-blue-600 text-white shadow-sm'
            : 'text-gray-600 hover:bg-gray-200'
        }`}
      >
        ผู้ชาย (Ollie)
      </button>
    </div>
  );
};
