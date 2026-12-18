// App.tsx
import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { FlashcardView } from './components/FlashcardView';
import { QuizView } from './components/QuizView';
import { useStudyLogic } from './hooks/useStudyLogic';
import { audioService } from './services/audioService';

type ScreenMode = 'vocab' | 'flashcard' | 'quiz';

export function App() {
  const [activeScreen, setActiveScreen] = useState<ScreenMode>('vocab');
  const { words, quizDeck, markMastered, markLearning } = useStudyLogic();

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#2D3142]">
      <Navbar activeScreen={activeScreen} onScreenChange={setActiveScreen} />

      <main className="py-6">
        {activeScreen === 'vocab' && (
          <div className="p-6 max-w-2xl mx-auto space-y-4">
            <h2 className="text-xl font-bold">คลังคำศัพท์ ({words.length} คำ)</h2>
            <div className="space-y-3">
              {words.map((item) => (
                <div
                  key={item.id}
                  className="bg-white border border-gray-200 rounded-2xl p-4 flex items-center justify-between"
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-lg">{item.word}</span>
                      <span className="text-xs text-gray-400">
                        ({item.partOfSpeech})
                      </span>
                    </div>
                    <p className="text-xs font-mono text-gray-500">{item.ipa}</p>
                    <p className="text-sm text-gray-700 mt-1">{item.meaning}</p>
                  </div>
                  <button
                    onClick={() => audioService.speakWord(item.word, 1.0)}
                    className="px-3 py-1.5 rounded-xl bg-[#FAF8F5] border border-gray-200 text-sm hover:bg-gray-100"
                  >
                    ฟัง
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeScreen === 'flashcard' && (
          <FlashcardView
            words={words}
            onMarkMastered={markMastered}
            onMarkLearning={markLearning}
          />
        )}

        {activeScreen === 'quiz' && <QuizView questions={quizDeck} />}
      </main>
    </div>
  );
}

export default App;
