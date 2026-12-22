// components/QuizView.tsx
import React, { useMemo, useRef, useState } from 'react';
import { ANGEL_GAMES, type AngelGameId, type QuizQuestionItem } from '../types/game';
import { audioService } from '../services/audioService';
import { FeatherLinkGame } from './games/FeatherLinkGame';
import { GlyphForgeGame } from './games/GlyphForgeGame';
import type { DiagnosticScoreSummary, QuizSectionMode } from './views/QuizSection';

export interface DiagnosticQuestionItem {
  id: string;
  section: 'grammar' | 'listening';
  prompt: string;
  options: string[];
  answerIndex: number;
  explanation?: string;
  audioUrl?: string; // เสียงคนจริง (ถ้ามีจะเล่นตัวนี้ก่อน)
  transcript?: string;
}

interface QuizViewProps {
  questions?: QuizQuestionItem[];
  onGoFlashcard?: () => void;
  darkMode?: boolean;
  mode?: QuizSectionMode;
  preferHumanAudio?: boolean;
  diagnosticQuestions?: DiagnosticQuestionItem[];
  onCompleteDiagnostic?: (summary: DiagnosticScoreSummary) => void;
}

const READY_GAMES: AngelGameId[] = ['seraph-pick', 'feather-link', 'glyph-forge'];

const DEFAULT_DIAGNOSTIC_QUESTIONS: DiagnosticQuestionItem[] = [
  // Grammar (10 ข้อ)
  {
    id: 'g-1',
    section: 'grammar',
    prompt: 'She ____ to the lab before 8:00 a.m. every Monday.',
    options: ['go', 'goes', 'going', 'gone'],
    answerIndex: 1,
    explanation: 'ประธานเอกพจน์ (She) ใน Present Simple ต้องเติม -es เป็น goes',
  },
  {
    id: 'g-2',
    section: 'grammar',
    prompt: 'We need ____ accurate report before the audit.',
    options: ['a', 'an', 'the', 'many'],
    answerIndex: 1,
    explanation: 'accurate ขึ้นต้นด้วยเสียงสระ /æ/ จึงใช้ an',
  },
  {
    id: 'g-3',
    section: 'grammar',
    prompt: 'The new equipment ____ tested yesterday.',
    options: ['is', 'are', 'was', 'were'],
    answerIndex: 2,
    explanation: 'มีคำบอกเวลาอดีต (yesterday) และ equipment เป็นนามนับไม่ได้/เอกพจน์ ใช้ was',
  },
  {
    id: 'g-4',
    section: 'grammar',
    prompt: 'Please submit the form ____ Friday noon.',
    options: ['in', 'at', 'by', 'since'],
    answerIndex: 2,
    explanation: 'by + เวลา ใช้กับเส้นตายหรือกำหนดส่ง',
  },
  {
    id: 'g-5',
    section: 'grammar',
    prompt: 'There are too ____ typos in this draft.',
    options: ['much', 'many', 'little', 'amount'],
    answerIndex: 1,
    explanation: 'typos เป็นพหูพจน์นับได้ ใช้ many',
  },
  {
    id: 'g-6',
    section: 'grammar',
    prompt: 'If the sample ____ dry, we will run the test.',
    options: ['is', 'will be', 'was', 'being'],
    answerIndex: 0,
    explanation: 'First conditional: If + Present Simple, will + V.inf',
  },
  {
    id: 'g-7',
    section: 'grammar',
    prompt: 'They ____ on this formula since 2024.',
    options: ['work', 'worked', 'have worked', 'are working'],
    answerIndex: 2,
    explanation: 'since + ปี ใช้ Present Perfect (have worked)',
  },
  {
    id: 'g-8',
    section: 'grammar',
    prompt: 'The manager asked us ____ the shipment.',
    options: ['delay', 'to delay', 'delaying', 'delayed'],
    answerIndex: 1,
    explanation: 'ask someone to do something',
  },
  {
    id: 'g-9',
    section: 'grammar',
    prompt: 'This batch is ____ than the previous one.',
    options: ['stable', 'more stable', 'most stable', 'stably'],
    answerIndex: 1,
    explanation: 'เปรียบเทียบขั้นกว่า 2 สิ่งใช้ more + adj.',
  },
  {
    id: 'g-10',
    section: 'grammar',
    prompt: 'Neither the QA lead nor the staff ____ available.',
    options: ['is', 'am', 'has', 'be'],
    answerIndex: 0,
    explanation: 'โครงสร้าง Neither...nor กริยาผันตามบริบทที่ใกล้สุด',
  },
  // Listening (10 ข้อ)
  {
    id: 'l-1',
    section: 'listening',
    prompt: 'ฟังประโยคแล้วเลือกความหมายที่ตรงที่สุด',
    options: [
      'เลื่อนประชุมไปบ่ายสาม',
      'ยกเลิกการประชุมวันนี้',
      'ส่งไฟล์ให้ฝ่ายบัญชีแล้ว',
      'เปลี่ยนห้องประชุมใหม่',
    ],
    answerIndex: 0,
    audioUrl: '/me-mates/audio/l-1.mp3',
    transcript: 'Let us move the meeting to 3 p.m.',
    explanation: 'move the meeting to 3 p.m. = เลื่อนประชุมไปบ่ายสาม',
  },
  {
    id: 'l-2',
    section: 'listening',
    prompt: 'ฟังประโยคแล้วเลือกจุดประสงค์ของผู้พูด',
    options: [
      'ขอตรวจสอบเลขล็อต',
      'แจ้งว่าของหมดสต็อก',
      'ขอเลื่อนวันส่งมอบ',
      'ยืนยันที่อยู่จัดส่ง',
    ],
    answerIndex: 0,
    audioUrl: '/me-mates/audio/l-2.mp3',
    transcript: 'Could you double-check the batch number before shipping?',
    explanation: 'double-check the batch number = ตรวจสอบเลขล็อตซ้ำ',
  },
  {
    id: 'l-3',
    section: 'listening',
    prompt: 'ฟังประโยคแล้วเลือกคำตอบที่สอดคล้อง',
    options: ['ใช่ เสร็จเมื่อเช้านี้', 'อยู่ที่ชั้นสอง', 'ราคา 500 บาท', 'ขับรถไปเอง'],
    answerIndex: 0,
    audioUrl: '/me-mates/audio/l-3.mp3',
    transcript: 'Did you finish the stability report?',
    explanation: 'คำถาม Yes/No เรื่องรายงาน ตอบรับได้ตรงสุดคือเสร็จแล้ว',
  },
  {
    id: 'l-4',
    section: 'listening',
    prompt: 'ผู้พูดแนะนำให้ทำอะไร',
    options: [
      'เก็บตัวอย่างไว้ที่อุณหภูมิห้อง',
      'เปิดฝาทิ้งไว้ข้ามคืน',
      'ส่งคืนโรงงานทันที',
      'ผสมน้ำเพิ่ม 10%',
    ],
    answerIndex: 0,
    audioUrl: '/me-mates/audio/l-4.mp3',
    transcript: 'Keep the samples at room temperature until tomorrow.',
    explanation: 'at room temperature = ที่อุณหภูมิห้อง',
  },
  {
    id: 'l-5',
    section: 'listening',
    prompt: 'ฟังประโยคแล้วเลือกข้อที่ถูกต้อง',
    options: ['เหลือเวลาอีก 15 นาที', 'หมดเวลาแล้ว', 'เริ่มพรุ่งนี้เช้า', 'เลื่อนไปสัปดาห์หน้า'],
    answerIndex: 0,
    audioUrl: '/me-mates/audio/l-5.mp3',
    transcript: 'We still have fifteen minutes left before the deadline.',
    explanation: 'fifteen minutes left = เหลือเวลาอีก 15 นาที',
  },
  {
    id: 'l-6',
    section: 'listening',
    prompt: 'ผู้พูดกำลังแจ้งเรื่องอะไร',
    options: [
      'แนบเอกสาร SDS ไว้ในอีเมลแล้ว',
      'ยังหาไฟล์ไม่เจอ',
      'ขอเปลี่ยนรูปแบบตาราง',
      'ปิดระบบชั่วคราว',
    ],
    answerIndex: 0,
    audioUrl: '/me-mates/audio/l-6.mp3',
    transcript: 'I have attached the latest SDS file to this email.',
    explanation: 'attached the latest SDS file = แนบไฟล์ SDS ล่าสุดแล้ว',
  },
  {
    id: 'l-7',
    section: 'listening',
    prompt: 'ฟังประโยคแล้วเลือกสิ่งที่ต้องทำถัดไป',
    options: ['สอบเทียบเครื่องชั่งก่อน', 'ปิดสวิตช์หลักทันที', 'พิมพ์ใบเสร็จใหม่', 'โทรหาลูกค้า'],
    answerIndex: 0,
    audioUrl: '/me-mates/audio/l-7.mp3',
    transcript: 'Please calibrate the scale before weighing the pigment.',
    explanation: 'calibrate the scale = สอบเทียบเครื่องชั่ง',
  },
  {
    id: 'l-8',
    section: 'listening',
    prompt: 'ผู้พูดรู้สึกอย่างไรกับผลลัพธ์',
    options: ['พอใจและพร้อมอนุมัติ', 'กังวลเพราะค่าเพี้ยน', 'ไม่แน่ใจต้องรอซ้ำ', 'ผิดหวังกับเวลาส่ง'],
    answerIndex: 0,
    audioUrl: '/me-mates/audio/l-8.mp3',
    transcript: 'These results look solid; we can approve the batch.',
    explanation: 'results look solid + approve = ผลแน่นและพร้อมอนุมัติ',
  },
  {
    id: 'l-9',
    section: 'listening',
    prompt: 'ฟังประโยคแล้วเลือกตัวเลขที่เกี่ยวข้อง',
    options: ['2 รอบ', '5 รอบ', '10 รอบ', '20 รอบ'],
    answerIndex: 0,
    audioUrl: '/me-mates/audio/l-9.mp3',
    transcript: 'Let us repeat the filtration twice to be sure.',
    explanation: 'twice = 2 รอบ',
  },
  {
    id: 'l-10',
    section: 'listening',
    prompt: 'ข้อความนี้ต้องการสื่ออะไร',
    options: [
      'ทวนช้า ๆ ช่วยจับคำเชื่อมได้ง่ายขึ้น',
      'ห้ามฟังซ้ำเกินหนึ่งครั้ง',
      'ต้องแปลคำต่อคำเสมอ',
      'ข้ามพาร์ตฟังได้เลย',
    ],
    answerIndex: 0,
    audioUrl: '/me-mates/audio/l-10.mp3',
    transcript: 'Slowing down the audio helps you catch linking words.',
    explanation: 'catch linking words = จับคำเชื่อม',
  },
];

function shuffleArray<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function normalizeQuestions(questions?: QuizQuestionItem[]): QuizQuestionItem[] {
  return (questions ?? [])
    .map((q, idx) => {
      const anyQ = q as unknown as Record<string, unknown>;
      const resolvedMeaning =
        q.meaning ||
        (typeof anyQ.correctMeaning === 'string' ? anyQ.correctMeaning : '') ||
        (typeof anyQ.thai === 'string' ? anyQ.thai : '') ||
        (typeof anyQ.definition === 'string' ? anyQ.definition : '') ||
        (typeof anyQ.translation === 'string' ? anyQ.translation : '') ||
        q.answer ||
        '';

      const resolvedWord =
        q.word ||
        (typeof anyQ.term === 'string' ? anyQ.term : '') ||
        '';

      const rawOptions = Array.isArray(q.options)
        ? q.options.filter(
            (opt): opt is string => typeof opt === 'string' && opt.trim().length > 0
          )
        : [];

      return {
        ...q,
        id: q.id || `q-${idx}`,
        word: resolvedWord.trim(),
        meaning: resolvedMeaning.trim(),
        answer: (q.answer || resolvedMeaning).trim(),
        options: rawOptions.length > 0 ? rawOptions : undefined,
      };
    })
    .filter((q) => q.word.length > 0 && q.meaning.length > 0);
}

export function QuizView({
  questions,
  onGoFlashcard,
  darkMode = false,
  mode = 'mastered',
  preferHumanAudio = true,
  diagnosticQuestions = DEFAULT_DIAGNOSTIC_QUESTIONS,
  onCompleteDiagnostic,
}: QuizViewProps) {
  const [selectedGame, setSelectedGame] = useState<AngelGameId | 'diagnostic' | null>(
    mode === 'diagnostic' ? 'diagnostic' : null
  );
  const [roundSeed, setRoundSeed] = useState(0);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [pickedOption, setPickedOption] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  // State สำหรับโหมด Diagnostic 10+10
  const [diagIndex, setDiagIndex] = useState(0);
  const [diagAnswers, setDiagAnswers] = useState<Record<string, number>>({});
  const [diagFinished, setDiagFinished] = useState(false);
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [audioSource, setAudioSource] = useState<'idle' | 'human' | 'fallback'>('idle');
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const normalizedPool = useMemo(() => normalizeQuestions(questions), [questions]);

  const deck = useMemo(() => {
    return shuffleArray(normalizedPool).slice(0, 10);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [normalizedPool, roundSeed]);

  const currentQuestion = deck[currentIndex];
  const currentDiag = diagnosticQuestions[diagIndex];

  const choices = useMemo(() => {
    if (!currentQuestion) return [];

    if (currentQuestion.options && currentQuestion.options.length >= 2) {
      return shuffleArray(Array.from(new Set(currentQuestion.options)));
    }

    const distractors = shuffleArray(
      normalizedPool
        .filter(
          (q) =>
            q.id !== currentQuestion.id &&
            q.meaning.toLowerCase() !== currentQuestion.meaning.toLowerCase()
        )
        .map((q) => q.meaning)
    ).slice(0, 3);

    return shuffleArray(Array.from(new Set([currentQuestion.meaning, ...distractors])));
  }, [currentQuestion, normalizedPool]);

  const stopAudio = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
    setIsPlayingAudio(false);
  };

  const playListeningAudio = async (item: DiagnosticQuestionItem, rate = 1.0) => {
    if (item.section !== 'listening' || isPlayingAudio) return;
    stopAudio();
    setIsPlayingAudio(true);

    try {
      if (preferHumanAudio && item.audioUrl) {
        const played = await new Promise<boolean>((resolve) => {
          const el = new Audio(item.audioUrl);
          audioRef.current = el;
          el.playbackRate = rate;
          el.onended = () => resolve(true);
          el.onerror = () => resolve(false);
          el.play().catch(() => resolve(false));
        });
        if (played) {
          setAudioSource('human');
          return;
        }
      }

      if (item.transcript) {
        setAudioSource('fallback');
        await audioService.speakWord(item.transcript, rate);
      }
    } finally {
      setIsPlayingAudio(false);
    }
  };

  const startGame = (gameId: AngelGameId) => {
    if (!READY_GAMES.includes(gameId)) return;
    setSelectedGame(gameId);
    setRoundSeed((prev) => prev + 1);
    setCurrentIndex(0);
    setPickedOption(null);
    setScore(0);
    setFinished(false);
  };

  const startDiagnostic = () => {
    stopAudio();
    setSelectedGame('diagnostic');
    setDiagIndex(0);
    setDiagAnswers({});
    setDiagFinished(false);
    setAudioSource('idle');
  };

  const finishDiagnostic = () => {
    stopAudio();
    const grammar = diagnosticQuestions
      .filter((q) => q.section === 'grammar')
      .reduce((acc, q) => acc + (diagAnswers[q.id] === q.answerIndex ? 1 : 0), 0);
    const listening = diagnosticQuestions
      .filter((q) => q.section === 'listening')
      .reduce((acc, q) => acc + (diagAnswers[q.id] === q.answerIndex ? 1 : 0), 0);
    setDiagFinished(true);
    onCompleteDiagnostic?.({
      grammar,
      listening,
      total: grammar + listening,
    });
  };

  const handlePick = (option: string) => {
    if (pickedOption || !currentQuestion) return;
    setPickedOption(option);
    if (option === currentQuestion.meaning) {
      setScore((prev) => prev + 1);
    }
  };

  const handleNext = () => {
    if (currentIndex + 1 >= deck.length) {
      setFinished(true);
    } else {
      setCurrentIndex((prev) => prev + 1);
      setPickedOption(null);
    }
  };

  const cardSurface = darkMode
    ? 'bg-[#FBF7EE]/95 border-[#E3D7BE] text-[#2D2A24]'
    : 'bg-white/95 border-purple-100';

  if (selectedGame === null) {
    return (
      <div className="px-6 max-w-2xl mx-auto space-y-4">
        <div className={`border rounded-2xl p-5 shadow-sm space-y-1 ${cardSurface}`}>
          <span className="inline-block text-[11px] px-2.5 py-0.5 rounded-full font-bold bg-purple-50 text-purple-700">
            Angel Arcade
          </span>
          <h2 className="text-xl font-extrabold text-[#2D3142]">เลือกโหมดเกม</h2>
          <p className="text-xs text-gray-500">
            เปิดเล่นแล้ว 3 โหมด (Seraph Pick, Feather Link, Glyph Forge) · พร้อมเล่น {normalizedPool.length} คำ
          </p>
        </div>

        {/* การ์ดทางลัดเข้าแบบทดสอบ 10+10 */}
        <button
          type="button"
          onClick={startDiagnostic}
          className={`w-full border rounded-2xl p-4 text-left transition-all shadow-sm space-y-1 ${cardSurface} hover:border-purple-400`}
        >
          <div className="flex items-center justify-between gap-2">
            <span className="text-base font-extrabold text-[#2D3142]">
              ทดสอบเบื้องต้น (10 Grammar + 10 Listening)
            </span>
            <span className="text-[10px] px-2 py-0.5 rounded-full font-bold bg-amber-100 text-amber-800">
              Diagnostic
            </span>
          </div>
          <p className="text-xs text-gray-600">
            เน้นเสียงคนจริงในพาร์ตฟัง (มีเสียงสำรอง TTS อัตโนมัติ) พร้อมสรุปคะแนนแยก 2 พาร์ต
          </p>
        </button>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {ANGEL_GAMES.map((game) => {
            const isReady = READY_GAMES.includes(game.id);
            return (
              <button
                key={game.id}
                type="button"
                disabled={!isReady}
                onClick={() => startGame(game.id)}
                className={`border rounded-2xl p-4 text-left transition-all space-y-1.5 ${
                  isReady
                    ? `${cardSurface} hover:border-purple-400 shadow-sm`
                    : 'bg-gray-50/80 border-gray-200 opacity-70 cursor-not-allowed'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-base font-extrabold text-[#2D3142]">
                    {game.title}
                  </span>
                  <span
                    className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${
                      isReady
                        ? 'bg-emerald-50 text-emerald-700'
                        : 'bg-gray-200 text-gray-600'
                    }`}
                  >
                    {isReady ? 'พร้อมเล่น' : 'เร็ว ๆ นี้'}
                  </span>
                </div>
                <p className="text-xs text-gray-600">{game.tagline}</p>
                <p className="text-[11px] text-gray-400">{game.modeLabel}</p>
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  if (selectedGame === 'diagnostic') {
    const grammarCount = diagnosticQuestions.filter((q) => q.section === 'grammar').length;
    const listeningCount = diagnosticQuestions.filter((q) => q.section === 'listening').length;
    const grammarScore = diagnosticQuestions
      .filter((q) => q.section === 'grammar')
      .reduce((acc, q) => acc + (diagAnswers[q.id] === q.answerIndex ? 1 : 0), 0);
    const listeningScore = diagnosticQuestions
      .filter((q) => q.section === 'listening')
      .reduce((acc, q) => acc + (diagAnswers[q.id] === q.answerIndex ? 1 : 0), 0);

    return (
      <div className="px-6 max-w-2xl mx-auto space-y-4">
        <div className="flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => {
              stopAudio();
              setSelectedGame(null);
            }}
            className="px-3 py-1.5 rounded-xl border border-gray-200 bg-white text-xs font-bold text-[#2D3142]"
          >
            ← เลือกเกมอื่น
          </button>
          <span className="text-xs font-bold text-purple-700">
            Diagnostic · {Object.keys(diagAnswers).length}/{diagnosticQuestions.length}
          </span>
        </div>

        {diagFinished || !currentDiag ? (
          <div className={`border rounded-2xl p-6 text-center space-y-4 shadow-sm ${cardSurface}`}>
            <h3 className="text-xl font-extrabold text-[#2D3142]">สรุปผลทดสอบเบื้องต้น</h3>
            <div className="grid grid-cols-3 gap-2.5">
              <div className="rounded-xl border border-black/10 p-3 bg-white/80">
                <p className="text-[11px] text-gray-500">รวม</p>
                <p className="text-xl font-black text-[#2D3142]">
                  {grammarScore + listeningScore}/{diagnosticQuestions.length}
                </p>
              </div>
              <div className="rounded-xl border border-black/10 p-3 bg-white/80">
                <p className="text-[11px] text-gray-500">Grammar</p>
                <p className="text-xl font-black text-[#1E7A45]">
                  {grammarScore}/{grammarCount}
                </p>
              </div>
              <div className="rounded-xl border border-black/10 p-3 bg-white/80">
                <p className="text-[11px] text-gray-500">Listening</p>
                <p className="text-xl font-black text-[#92600A]">
                  {listeningScore}/{listeningCount}
                </p>
              </div>
            </div>
            <div className="flex items-center justify-center gap-2">
              <button
                type="button"
                onClick={startDiagnostic}
                className="px-4 py-2 rounded-xl bg-[#2D3142] text-white text-xs font-bold"
              >
                ทำใหม่อีกครั้ง
              </button>
              <button
                type="button"
                onClick={() => setSelectedGame(null)}
                className="px-4 py-2 rounded-xl border border-gray-200 bg-white text-xs font-bold text-[#2D3142]"
              >
                กลับหน้าเกม
              </button>
            </div>
          </div>
        ) : (
          <div className={`border rounded-2xl p-6 shadow-sm space-y-4 ${cardSurface}`}>
            <div className="flex items-center justify-between text-xs text-gray-500">
              <span className="px-2.5 py-0.5 rounded-full font-bold bg-purple-50 text-purple-700">
                {currentDiag.section === 'grammar' ? 'Grammar' : 'Listening'}
              </span>
              <span>
                ข้อ {diagIndex + 1} / {diagnosticQuestions.length}
              </span>
            </div>

            <h3 className="text-base sm:text-lg font-extrabold text-[#2D3142] leading-snug">
              {currentDiag.prompt}
            </h3>

            {currentDiag.section === 'listening' && (
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  disabled={isPlayingAudio}
                  onClick={() => playListeningAudio(currentDiag, 1.0)}
                  className="px-3.5 py-1.5 rounded-xl border border-purple-100 bg-purple-50 text-xs font-bold text-purple-700 disabled:opacity-50"
                >
                  {isPlayingAudio ? 'กำลังเล่น...' : '🔊 ฟังเสียง (1.0x)'}
                </button>
                <button
                  type="button"
                  disabled={isPlayingAudio}
                  onClick={() => playListeningAudio(currentDiag, 0.6)}
                  className="px-3 py-1.5 rounded-xl border border-gray-200 bg-white text-xs font-semibold text-gray-600 disabled:opacity-50"
                >
                  🐢 ช้า (0.6x)
                </button>
                {audioSource !== 'idle' && (
                  <span className="text-[11px] text-gray-500">
                    {audioSource === 'human' ? 'เสียงคนจริง' : 'เสียงสำรอง (TTS)'}
                  </span>
                )}
              </div>
            )}

            <div className="grid grid-cols-1 gap-2.5">
              {currentDiag.options.map((opt, idx) => {
                const isSelected = diagAnswers[currentDiag.id] === idx;
                return (
                  <button
                    key={opt}
                    type="button"
                    onClick={() =>
                      setDiagAnswers((prev) => ({ ...prev, [currentDiag.id]: idx }))
                    }
                    className={`w-full text-left px-4 py-3 rounded-xl border text-sm transition-all ${
                      isSelected
                        ? 'border-purple-400 bg-purple-50 text-purple-900 font-bold'
                        : 'border-gray-200 bg-white hover:border-purple-300 text-[#2D3142]'
                    }`}
                  >
                    {String.fromCharCode(65 + idx)}. {opt}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center justify-between pt-1">
              <button
                type="button"
                disabled={diagIndex === 0}
                onClick={() => {
                  stopAudio();
                  setDiagIndex((i) => Math.max(0, i - 1));
                }}
                className="px-3.5 py-2 rounded-xl border border-gray-200 bg-white text-xs font-bold disabled:opacity-40"
              >
                ← ก่อนหน้า
              </button>

              {diagIndex < diagnosticQuestions.length - 1 ? (
                <button
                  type="button"
                  onClick={() => {
                    stopAudio();
                    setDiagIndex((i) => Math.min(diagnosticQuestions.length - 1, i + 1));
                  }}
                  className="px-4 py-2 rounded-xl bg-[#2D3142] text-white text-xs font-bold"
                >
                  ข้อถัดไป →
                </button>
              ) : (
                <button
                  type="button"
                  onClick={finishDiagnostic}
                  className="px-4 py-2 rounded-xl bg-[#1E7A45] text-white text-xs font-bold"
                >
                  ส่งคำตอบและดูผล
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="px-6 max-w-2xl mx-auto space-y-4">
      <div className="flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => setSelectedGame(null)}
          className="px-3 py-1.5 rounded-xl border border-gray-200 bg-white text-xs font-bold text-[#2D3142]"
        >
          ← เลือกเกมอื่น
        </button>
        {selectedGame === 'seraph-pick' && (
          <span className="text-xs font-bold text-purple-700">
            Seraph Pick · {score}/{deck.length}
          </span>
        )}
      </div>

      {selectedGame === 'feather-link' ? (
        <FeatherLinkGame
          key={roundSeed}
          questions={normalizedPool}
          onGoFlashcard={onGoFlashcard}
          onBackHub={() => setSelectedGame(null)}
        />
      ) : selectedGame === 'glyph-forge' ? (
        <GlyphForgeGame
          key={roundSeed}
          questions={normalizedPool}
          onGoFlashcard={onGoFlashcard}
          onBackHub={() => setSelectedGame(null)}
        />
      ) : deck.length === 0 ? (
        <div className={`border rounded-2xl p-6 text-center space-y-3 shadow-sm ${cardSurface}`}>
          <h3 className="text-lg font-extrabold text-[#2D3142]">
            ยังไม่มีโจทย์พร้อมเล่นในรอบนี้
          </h3>
          <p className="text-xs text-gray-600">
            ข้อมูล <code>questions</code> ที่ส่งเข้ามาจาก <code>App.tsx</code> ยังว่างหรือไม่มีคำแปลครบ
          </p>
          <div className="flex items-center justify-center gap-2 pt-1">
            <button
              type="button"
              onClick={() => setSelectedGame(null)}
              className="px-4 py-2 rounded-xl bg-[#2D3142] text-white text-xs font-bold"
            >
              กลับไปเลือกเกมอื่น
            </button>
            {onGoFlashcard && (
              <button
                type="button"
                onClick={onGoFlashcard}
                className="px-4 py-2 rounded-xl border border-gray-200 bg-white text-xs font-bold text-[#2D3142]"
              >
                ไปหน้าแฟลชการ์ด
              </button>
            )}
          </div>
        </div>
      ) : finished || !currentQuestion ? (
        <div className={`border rounded-2xl p-6 text-center space-y-3 shadow-sm ${cardSurface}`}>
          <h3 className="text-xl font-extrabold text-[#2D3142]">จบรอบนี้แล้ว</h3>
          <p className="text-sm text-gray-600">
            ทำได้ {score} จาก {deck.length} ข้อ
          </p>
          <div className="flex items-center justify-center gap-2 pt-1">
            <button
              type="button"
              onClick={() => startGame('seraph-pick')}
              className="px-4 py-2 rounded-xl bg-[#2D3142] text-white text-xs font-bold"
            >
              เล่นอีกรอบ
            </button>
            {onGoFlashcard && (
              <button
                type="button"
                onClick={onGoFlashcard}
                className="px-4 py-2 rounded-xl border border-gray-200 bg-white text-xs font-bold text-[#2D3142]"
              >
                กลับไปทวนแฟลชการ์ด
              </button>
            )}
          </div>
        </div>
      ) : (
        <div className={`border rounded-2xl p-6 shadow-sm space-y-4 ${cardSurface}`}>
          <div className="flex items-center justify-between text-xs text-gray-500">
            <span>
              ข้อ {currentIndex + 1} / {deck.length}
            </span>
            <span>{currentQuestion.partOfSpeech || 'vocab'}</span>
          </div>

          <div className="text-center space-y-2 py-2">
            <h3 className="text-3xl font-black text-[#2D3142]">{currentQuestion.word}</h3>
            {currentQuestion.ipa && (
              <p className="text-xs font-mono text-gray-500">{currentQuestion.ipa}</p>
            )}
            <button
              type="button"
              onClick={() => audioService.speakWord(currentQuestion.word, 1.0)}
              className="px-3 py-1 rounded-xl border border-purple-100 bg-purple-50 text-xs font-bold text-purple-700"
            >
              🔊 ฟังเสียง
            </button>
          </div>

          <div className="grid grid-cols-1 gap-2.5">
            {choices.map((option) => {
              const isPicked = pickedOption === option;
              const isRight = option === currentQuestion.meaning;
              let style =
                'border-gray-200 bg-white hover:border-purple-300 text-[#2D3142]';
              if (pickedOption) {
                if (isRight) {
                  style =
                    'border-emerald-400 bg-emerald-50 text-emerald-800 font-bold';
                } else if (isPicked) {
                  style = 'border-rose-300 bg-rose-50 text-rose-700';
                }
              }
              return (
                <button
                  key={option}
                  type="button"
                  disabled={Boolean(pickedOption)}
                  onClick={() => handlePick(option)}
                  className={`w-full text-left px-4 py-3 rounded-xl border text-sm transition-all ${style}`}
                >
                  {option}
                </button>
              );
            })}
          </div>

          {pickedOption && (
            <div className="flex justify-end pt-1">
              <button
                type="button"
                onClick={handleNext}
                className="px-4 py-2 rounded-xl bg-[#2D3142] text-white text-xs font-bold"
              >
                {currentIndex + 1 >= deck.length ? 'ดูสรุปผล' : 'ข้อถัดไป →'}
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
