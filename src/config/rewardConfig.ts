export interface MilestoneReward {
  day: number;
  bonus: number;
  label: string;
}

export const REWARD_CONFIG = {
  currency: 'Pixie Dust',
  dailyCheckIn: {
    baseReward: 10,
    milestones: [
      { day: 3, bonus: 15, label: '3 วันติด' },
      { day: 7, bonus: 40, label: '7 วันติด' },
      { day: 14, bonus: 90, label: '14 วันติด' },
      { day: 30, bonus: 190, label: '30 วันติด' },
    ] as MilestoneReward[],
  },
  vocabReviewQuest: {
    wordsPerReward: 5,
    reward: 1,
  },
  flashcardSwipe: {
    onlyMastered: true,
    cardsPerReward: 5,
    reward: 1,
  },
};

export function getRewardPreview(nextStreak: number) {
  const base = REWARD_CONFIG.dailyCheckIn.baseReward;
  const milestone = REWARD_CONFIG.dailyCheckIn.milestones.find(
    (m) => m.day === nextStreak
  );
  const bonus = milestone ? milestone.bonus : 0;

  return {
    base,
    bonus,
    total: base + bonus,
    milestoneLabel: milestone?.label ?? null,
  };
}
