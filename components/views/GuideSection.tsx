import React from 'react';
import { IpaGuideView } from '../IpaGuideView';
import { TenseGuideView } from '../TenseGuideView';
import { PartOfSpeechGuide } from '../PartOfSpeechGuide';

interface GuideSectionProps {
  activeScreen: string;
  theme: any;
  darkMode?: boolean;
  onNavigate: (screen: any) => void;
  cardBorder?: string;
}

export function GuideSection({
  activeScreen,
  theme,
  darkMode,
  onNavigate,
  cardBorder,
}: GuideSectionProps) {
  if (activeScreen === 'ipa') {
    return (
      <IpaGuideView
        cardBorder={theme.cardBorder}
        accentBg={theme.accentBg}
        accentText={theme.accentText}
        buttonBg={theme.buttonBg}
        isDark={darkMode}
      />
    );
  }

  if (activeScreen === 'tense') {
    return (
      <TenseGuideView
        cardBorder={cardBorder || theme.cardBorder}
        accentBg={theme.accentBg}
        accentText={theme.accentText}
        buttonBg={theme.buttonBg}
      />
    );
  }

  if (activeScreen === 'pos') {
    return (
      <div className="px-6">
        <PartOfSpeechGuide
          onNextSection={() => onNavigate('tense')}
          cardBorder={cardBorder || theme.cardBorder}
          accentBg={theme.accentBg}
          accentText={theme.accentText}
          buttonBg={theme.buttonBg}
        />
      </div>
    );
  }

  return null;
}
