import React from 'react';
import { FlashcardView } from '../FlashcardView';

interface FlashcardSectionProps {
  words: any[];
  onMarkMastered: (id: string, isMastered: boolean) => void;
  onMarkLearning: (id: string) => void;
}

export function FlashcardSection({
  words,
  onMarkMastered,
  onMarkLearning,
}: FlashcardSectionProps) {
  return (
    <FlashcardView
      words={words}
      onMarkMastered={onMarkMastered}
      onMarkLearning={onMarkLearning}
    />
  );
}
