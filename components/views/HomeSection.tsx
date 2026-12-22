import React from 'react';
import { HomeView } from '../HomeView';

export interface DiagnosticConfig {
  grammarQuestions: number;
  listeningQuestions: number;
  preferHumanAudio: boolean;
  mascotId: string;
}

export interface DiagnosticScores {
  grammar?: number;
  listening?: number;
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
  diagnosticScores?: DiagnosticScores;
  onOpenProfile?: () => void;
}

export function HomeSection({
  username,
  words,
  stats,
  streak,
  pixieDust,
  darkMode = false,
  theme,
  onNavigate,
  isProfileReady = false,
  diagnosticConfig,
  diagnosticScores,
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
      diagnosticScores={diagnosticScores}
      onOpenProfile={onOpenProfile}
    />
  );
}
