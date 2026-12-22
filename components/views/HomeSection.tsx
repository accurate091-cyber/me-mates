import React from 'react';
import { HomeView } from '../HomeView';

export interface DiagnosticConfig {
  grammarQuestions: number;
  listeningQuestions: number;
  preferHumanAudio: boolean;
  mascotId: string;
}

interface HomeSectionProps {
  username: string;
  words: any[];
  stats: any;
  streak?: number;
  pixieDust?: number;
  darkMode?: boolean;
  theme: any;
  onNavigate: (screen: any) => void;
  isProfileReady?: boolean;
  diagnosticConfig?: DiagnosticConfig;
  onOpenProfile?: () => void;
}

export function HomeSection({
  username,
  words,
  stats,
  streak,
  pixieDust,
  darkMode,
  theme,
  onNavigate,
  isProfileReady = false,
  diagnosticConfig,
  onOpenProfile,
}: HomeSectionProps) {
  return (
    <HomeView
      username={username}
      words={words}
      stats={stats}
      streak={streak}
      pixieDust={pixieDust}
      darkMode={darkMode}
      theme={theme}
      onNavigate={onNavigate}
      isProfileReady={isProfileReady}
      diagnosticConfig={diagnosticConfig}
      onOpenProfile={onOpenProfile}
    />
  );
}
