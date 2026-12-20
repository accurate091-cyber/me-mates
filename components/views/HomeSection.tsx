import React from 'react';
import { HomeView } from '../HomeView';

interface HomeSectionProps {
  username: string;
  words: any[];
  stats: any;
  darkMode?: boolean;
  theme: any;
  onNavigate: (screen: any) => void;
}

export function HomeSection({
  username,
  words,
  stats,
  darkMode,
  theme,
  onNavigate,
}: HomeSectionProps) {
  return (
    <HomeView
      username={username}
      words={words}
      stats={stats}
      darkMode={darkMode}
      theme={theme}
      onNavigate={onNavigate}
    />
  );
}
