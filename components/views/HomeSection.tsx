import React from 'react';
import { HomeView } from '../HomeView';

interface HomeSectionProps {
  username: string;
  words: any[];
  stats: any;
  streak?: number;
  pixieDust?: number;
  darkMode?: boolean;
  theme: any;
  onNavigate: (screen: any) => void;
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
    />
  );
}
