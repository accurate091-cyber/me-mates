// components/QuizView.tsx
import React, { useState } from 'react';
import { audioService } from '../services/audioService';

interface Word {
  id: string;
  word: string;
  ipa: string;
  meaning: string;
  partOfSpeech: string;
}

interface Props {
  questions: Word[];
}

export const QuizView: React.FC<Props> = ({ questions }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [queueRetry, setQueueRetry] = useState<Word[]>([]);

  const currentWord = questions[currentIndex];

  if (!currentWord) {
    return <div>จบการทดสอบแล้วครับ</div>;
  }

  const handleSelect = (option: string) => {
    if (isAnswered) return;
    setSelectedOption(option);
    setIsAnswered(true);

    // ตรวจคำตอบ
    if (option === currentWord.meaning) {
      audioService.speakWord('Correct'); // หรือเล่นเสียงยืนยัน
    } else {
      audioService.speakWord('Try again');
      // เพิ่มเข้าคิวทบทวนถ้าตอบผิด
      setQueueRetry((prev) => [...prev, currentWord]);
    }
  };

  const handleNext = () => {
    setSelectedOption(null);
    setIsAnswered(false);

    if (currentIndex + 1 < questions.length) {
      setCurrentIndex(currentIndex + 1);
    } else if (queueRetry.length > 0) {
      // ถ้ายังมีข้อผิด ให้วนลูปเฉพาะข้อผิด
      alert('มีบางคำที่ต้องทบทวน ระบบจะพาวนดูข้อที่ผิดครับ');
      // สามารถ reset state ด้วย queueRetry เพื่อเริ่มลูปใหม่
    }
  };

  return (
    <div className="p-6 max-w-2xl mx-auto space-y-6">
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-bold">{currentWord.word}</h2>
        <p className="text-gray-500 font-mono">{currentWord.ipa}</p>
        <button 
          onClick={() => audioService.speakWord(currentWord.word)}
          className="mt-2 px-4 py-2 bg-blue-100 text-blue-700 rounded-lg"
        >
          ฟังเสียงคำถาม
        </button>
      </div>

      <div className="grid grid-cols-1 gap-3">
        {/* ตัวอย่างตัวเลือก (ในระบบจริงจะสุ่ม choice จากคำอื่นมาผสม) */}
        {[currentWord.meaning, 'ความหมายลวง 1', 'ความหมายลวง 2'].map((option, idx) => (
          <button
            key={idx}
            onClick={() => handleSelect(option)}
            disabled={isAnswered}
            className={`p-4 rounded-xl border text-left transition-all ${
              selectedOption === option
                ? option === currentWord.meaning
                  ? 'bg-green-100 border-green-500'
                  : 'bg-red-100 border-red-500'
                : 'bg-white hover:bg-gray-50'
            }`}
          >
            {option}
          </button>
        ))}
      </div>

      {isAnswered && (
        <button
          onClick={handleNext}
          className="w-full py-3 bg-blue-600 text-white rounded-xl font-semibold"
        >
          {currentIndex + 1 < questions.length ? 'ข้อถัดไป' : 'ดูสรุปผล'}
        </button>
      )}
    </div>
  );
};
