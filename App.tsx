import React, { useState, useEffect, useMemo } from 'react';
import { type ScreenMode } from './components/Navbar';
import { AppHeader, type HeaderScreenMode } from './components/AppHeader';
import { BottomNav } from './components/BottomNav';
import { useDailyCheckIn } from './src/hooks/useDailyCheckIn';
import { useStudyLogic } from './hooks/useStudyLogic';
import { useVocabSearch } from './hooks/useVocabSearch';
import { useIsLandscape } from './hooks/useIsLandscape';
import { useProfileSync } from './hooks/useProfileSync';
import { safeGetStorage, safeSetStorage } from './utils/storage';
import { renderHighlightedExample } from './utils/highlightExample';
import { FloatingNav } from './components/FloatingNav';
import { SettingsModal } from './components/SettingsModal';
import { audioService, type VoiceId } from './services/audioService';
import {
  THEMES,
  getThemeById,
  isDarkTheme,
  type ThemeId,
} from './themes';
import { VocabView as VocabSection } from './components/views/VocabView';
import { QuizSection, type QuizSectionMode } from './components/views/QuizSection';
import { FlashcardSection } from './components/views/FlashcardSection';
import { GuideSection } from './components/views/GuideSection';
import { HomeSection } from './components/views/HomeSection';
import { SpellingStudioView } from './components/views/SpellingStudioView';
import { PracticeHub, type PracticeTrack } from './components/PracticeHub';
import { FeatherLinkGame } from './components/games/FeatherLinkGame';
import type { QuizQuestionItem } from './types/game';
import { DailyCheckInModal } from './src/components/DailyCheckInModal';
import { ProfileModal } from './components/ProfileModal';

type FontSize = 'sm' | 'md' | 'lg';

interface DiagnosticScores {
  grammar?: number;
  listening?: number;
}

const FONT_SIZE_CLASS: Record<FontSize, string> = {
  sm: 'text-[14px]',
  md: 'text-[16px]',
  lg: 'text-[18px]',
};

export function App() {
  const [activeScreen, setActiveScreen] = useState<HeaderScreenMode>('home');
  const [quizMode, setQuizMode] = useState<QuizSectionMode>('mastered');
  const [practiceTrack, setPracticeTrack] = useState<PracticeTrack | null>(null);
  const isLandscape = useIsLandscape();

  const [themeId, setThemeId] = useState<ThemeId>(() => {
    const saved = safeGetStorage('me-mates-theme') as ThemeId | null;
    return THEMES.some((t) => t.id === saved)
      ? (saved as ThemeId)
      : 'celestial-prism';
  });

  const [profileOpen, setProfileOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [fontSize, setFontSize] = useState<FontSize>(() => {
    const saved = safeGetStorage('me-mates-font-size') as FontSize | null;
    return saved === 'sm' || saved === 'md' || saved === 'lg' ? saved : 'md';
  });
  const [selectedVoice, setSelectedVoice] = useState<VoiceId>(() => {
    return audioService.getVoice();
  });
  const [audioError, setAudioError] = useState<string | null>(null);

  const [diagnosticScores, setDiagnosticScores] = useState<DiagnosticScores>(() => {
    const saved = safeGetStorage('me-mates-diagnostic-scores');
    if (!saved) return {};
    try {
      const parsed = JSON.parse(saved) as DiagnosticScores;
      return {
        grammar: typeof parsed.grammar === 'number' ? parsed.grammar : undefined,
        listening: typeof parsed.listening === 'number' ? parsed.listening : undefined,
      };
    } catch {
      return {};
    }
  });

  const initialUsername = useMemo(
    () => safeGetStorage('me-mates-username') || 'ผู้เรียน',
    []
  );
  const checkIn = useDailyCheckIn(initialUsername);

  const {
    username,
    setUsername,
    avatarId,
    isRegistered,
    effectiveFixId,
    hasProfile,
    handleSaveProfile,
    handleRestoreByFixId,
  } = useProfileSync({
    themeId,
    setThemeId,
    checkInFixId: checkIn.fixId,
  });

  const {
    words,
    markMastered,
    markLearning,
    addCustomWord,
    deleteCustomWord,
  } = useStudyLogic(username);

  const {
    searchQuery,
    setSearchQuery,
    aiSearching,
    aiError,
    aiResult,
    handleAiLookup,
    clearSearch,
  } = useVocabSearch();

  const [aiSavedNotice, setAiSavedNotice] = useState('');

  useEffect(() => {
    safeSetStorage('me-mates-theme', themeId);
  }, [themeId]);

  useEffect(() => {
    safeSetStorage('me-mates-font-size', fontSize);
  }, [fontSize]);

  useEffect(() => {
    safeSetStorage('me-mates-diagnostic-scores', JSON.stringify(diagnosticScores));
  }, [diagnosticScores]);

  useEffect(() => {
    audioService.setVoice(selectedVoice);
  }, [selectedVoice]);

  useEffect(() => {
    audioService.stop();
  }, [activeScreen, practiceTrack]);

  useEffect(() => {
    return () => {
      audioService.stop();
    };
  }, []);

  useEffect(() => {
    let timer: number | undefined;
    audioService.setOnError((msg) => {
      setAudioError(msg);
      if (timer) window.clearTimeout(timer);
      timer = window.setTimeout(() => setAudioError(null), 4000);
    });
    return () => {
      if (timer) window.clearTimeout(timer);
      audioService.setOnError(undefined);
    };
  }, []);

  const masteredWords = useMemo(
    () => words.filter((w) => w.status === 'mastered'),
    [words]
  );

  const gameQuestions = useMemo<QuizQuestionItem[]>(() => {
    const source = masteredWords.length >= 2 ? masteredWords : words;
    return source.map((w, idx) => ({
      id: (w as { id?: string }).id ?? `${w.word}-${idx}`,
      word: w.word,
      meaning: w.meaning,
      partOfSpeech: w.partOfSpeech,
    }));
  }, [masteredWords, words]);

  const theme = getThemeById(themeId);
  const darkMode = isDarkTheme(themeId);

  const showBottomBar = !isLandscape;

  const stats = useMemo(() => {
    const mastered = words.filter((w) => w.status === 'mastered').length;
    const learning = words.filter((w) => w.status === 'learning').length;
    const newCount = words.filter((w) => w.status === 'new').length;
    return { total: words.length, mastered, learning, newCount };
  }, [words]);

  const filteredWords = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return words;
    return words.filter((item) => {
      const inWord = item.word.toLowerCase().includes(q);
      const inMeaning = item.meaning.toLowerCase().includes(q);
      const inIpa = (item.ipa || '').toLowerCase().includes(q);
      const inPos = (item.partOfSpeech || '').toLowerCase().includes(q);
      const inFamily = (item.wordFamily || []).some((f) =>
        f.toLowerCase().includes(q)
      );
      return inWord || inMeaning || inIpa || inPos || inFamily;
    });
  }, [words, searchQuery]);

  const handleNavigate = (screen: HeaderScreenMode) => {
    audioService.stop();
    if (screen === 'profile') {
      setProfileOpen(true);
      return;
    }
    if (screen === 'practice') {
      setPracticeTrack(null);
      setActiveScreen('practice');
      return;
    }
    setPracticeTrack(null);
    if (screen === 'quiz') {
      setQuizMode('diagnostic');
    } else if (screen === 'flashcard') {
      setQuizMode('mastered');
    }
    setActiveScreen(screen);
  };

  const handleSaveAiResult = () => {
    if (!aiResult) return;
    addCustomWord({
      word: aiResult.word,
      partOfSpeech: aiResult.partOfSpeech,
      ipa: aiResult.ipa,
      meaning: aiResult.meaning || aiResult.word,
      example: aiResult.example || undefined,
      wordFamily: aiResult.wordFamily.length > 0 ? aiResult.wordFamily : undefined,
    });
    setAiSavedNotice(`บันทึกคำว่า "${aiResult.word}" เข้าคลังคำศัพท์แล้ว ✨`);
  };

  const isAlreadyInDeck = aiResult
    ? words.some((w) => w.word.toLowerCase() === aiResult.word.toLowerCase())
    : false;

  const handleVoiceChange = (voice: VoiceId) => {
    setSelectedVoice(voice);
    audioService.setVoice(voice);
  };

  return (
    <div
      data-font-size={fontSize}
      className={`app-shell w-full overflow-x-hidden transition-all duration-300 text-[#2D3142] ${FONT_SIZE_CLASS[fontSize]} ${theme.bg} ${
        darkMode ? 'dark-soft' : ''
      }`}
    >
      <AppHeader
        isLandscape={isLandscape}
        username={username}
        avatarId={avatarId}
        streak={checkIn.currentStreak}
        pixieDust={checkIn.pixieDust}
        stats={stats}
        darkMode={darkMode}
        activeScreen={activeScreen}
        themes={THEMES}
        themeId={themeId}
        onThemeChange={setThemeId}
        onUsernameChange={setUsername}
        onNavigate={handleNavigate}
        onOpenProfile={() => setProfileOpen(true)}
      />

      <main
        className={`mx-auto w-full max-w-3xl flex-1 px-3 py-4 ${
          showBottomBar ? 'pb-28' : 'pb-6'
        }`}
      >
        {activeScreen === 'home' && (
          <HomeSection
            username={username}
            words={words}
            stats={stats}
            streak={checkIn.currentStreak}
            pixieDust={checkIn.pixieDust}
            darkMode={darkMode}
            theme={theme}
            onNavigate={handleNavigate}
            isProfileReady={hasProfile}
            diagnosticConfig={{
              grammarQuestions: 10,
              listeningQuestions: 10,
              preferHumanAudio: true,
              mascotId: 'earth-wichianmaat',
            }}
            diagnosticScores={diagnosticScores}
            onOpenProfile={() => setProfileOpen(true)}
          />
        )}

        {activeScreen === 'vocab' && (
          <VocabSection
            words={words}
            filteredWords={filteredWords}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            aiSearching={aiSearching}
            aiError={aiError}
            aiResult={aiResult}
            aiSavedNotice={aiSavedNotice}
            handleAiLookup={() => handleAiLookup()}
            handleSaveAiResult={handleSaveAiResult}
            clearSearch={clearSearch}
            isAlreadyInDeck={isAlreadyInDeck}
            addCustomWord={addCustomWord}
            deleteCustomWord={deleteCustomWord}
            darkMode={darkMode}
            theme={theme}
            renderHighlightedExample={renderHighlightedExample}
          />
        )}

        {activeScreen === 'flashcard' && (
          <FlashcardSection
            words={words}
            onMarkMastered={markMastered}
            onMarkLearning={markLearning}
          />
        )}

        {activeScreen === 'practice' && practiceTrack === null && (
          <PracticeHub
            darkMode={darkMode}
            onBackHome={() => handleNavigate('home')}
            onSelectTrack={(track) => setPracticeTrack(track)}
          />
        )}

        {activeScreen === 'practice' && practiceTrack === 'game' && (
          <div className="space-y-4">
            <button
              type="button"
              onClick={() => setPracticeTrack(null)}
              className="cursor-pointer rounded-full border border-black/10 bg-white/80 px-3 py-1 text-xs font-semibold"
            >
              ← เลือกโหมดฝึกฝน
            </button>
            <FeatherLinkGame
              questions={gameQuestions}
              onGoFlashcard={() => handleNavigate('flashcard')}
              onBackHub={() => setPracticeTrack(null)}
            />
          </div>
        )}

        {activeScreen === 'practice' && practiceTrack === 'spelling' && (
          <div className="space-y-4">
            <button
              type="button"
              onClick={() => setPracticeTrack(null)}
              className="cursor-pointer rounded-full border border-black/10 bg-white/80 px-3 py-1 text-xs font-semibold"
            >
              ← เลือกโหมดฝึกฝน
            </button>
            <SpellingStudioView
              words={words}
              isDarkMode={darkMode}
              theme={theme}
            />
          </div>
        )}

        {activeScreen === 'practice' &&
          (practiceTrack === 'grammar' || practiceTrack === 'listening') && (
            <div className="space-y-4">
              <button
                type="button"
                onClick={() => setPracticeTrack(null)}
                className="cursor-pointer rounded-full border border-black/10 bg-white/80 px-3 py-1 text-xs font-semibold"
              >
                ← เลือกโหมดฝึกฝน
              </button>
              <QuizSection
                questions={masteredWords}
                onGoFlashcard={() => handleNavigate('flashcard')}
                darkMode={darkMode}
                mode={practiceTrack === 'listening' ? 'listening' : 'diagnostic'}
                preferHumanAudio={true}
                onCompleteDiagnostic={(summary) => {
                  setDiagnosticScores({
                    grammar: summary.grammar,
                    listening: summary.listening,
                  });
                }}
              />
            </div>
          )}

        {activeScreen === 'quiz' && (
          <QuizSection
            questions={masteredWords}
            onGoFlashcard={() => handleNavigate('flashcard')}
            darkMode={darkMode}
            mode={quizMode}
            preferHumanAudio={true}
            onCompleteDiagnostic={(summary) => {
              setDiagnosticScores({
                grammar: summary.grammar,
                listening: summary.listening,
              });
            }}
          />
        )}

        {activeScreen === 'spelling' && (
          <SpellingStudioView
            words={words}
            isDarkMode={darkMode}
            theme={theme}
          />
        )}

        {['ipa', 'tense', 'pos'].includes(activeScreen) && (
          <GuideSection
            activeScreen={activeScreen}
            theme={theme}
            darkMode={darkMode}
            onNavigate={handleNavigate}
          />
        )}
      </main>

      {audioError && (
        <div
          className={`fixed left-1/2 z-50 -translate-x-1/2 rounded-full bg-rose-600 px-4 py-1.5 text-xs font-semibold text-white shadow-lg ${
            showBottomBar ? 'bottom-20' : 'bottom-5'
          }`}
        >
          เล่นเสียง Azure ไม่สำเร็จ: {audioError}
        </div>
      )}

      <div
        className={`fixed right-4 z-40 ${
          showBottomBar ? 'bottom-20' : 'bottom-5'
        }`}
      >
        <FloatingNav onSelect={handleNavigate} />
      </div>

      {showBottomBar && (
        <BottomNav
          activeScreen={activeScreen as ScreenMode}
          onScreenChange={handleNavigate}
          onOpenSettings={() => setSettingsOpen(true)}
        />
      )}

      <SettingsModal
        isOpen={settingsOpen}
        username={username}
        avatarId={avatarId}
        fixId={effectiveFixId}
        selectedVoice={selectedVoice}
        themes={THEMES}
        themeId={themeId}
        fontSize={fontSize}
        isDarkMode={darkMode}
        onUsernameChange={(name) => handleSaveProfile({ username: name, avatarId })}
        onAvatarChange={(nextAvatar) =>
          handleSaveProfile({ username, avatarId: nextAvatar })
        }
        onVoiceChange={handleVoiceChange}
        onThemeChange={setThemeId}
        onFontSizeChange={setFontSize}
        onOpenProfile={() => setProfileOpen(true)}
        onClose={() => setSettingsOpen(false)}
      />

      <DailyCheckInModal
        isOpen={checkIn.isOpen}
        isClaiming={checkIn.isClaiming}
        currentStreak={checkIn.currentStreak}
        claimResult={checkIn.claimResult}
        error={checkIn.error}
        onClaim={checkIn.claimCheckIn}
        onClose={checkIn.closeModal}
      />

      <ProfileModal
        isOpen={profileOpen}
        username={username}
        avatarId={avatarId}
        isRegistered={isRegistered}
        streak={checkIn.currentStreak}
        pixieDust={checkIn.pixieDust}
        fixId={effectiveFixId}
        onSave={handleSaveProfile}
        onRestoreByFixId={handleRestoreByFixId}
        onClose={() => setProfileOpen(false)}
      />
    </div>
  );
}

export default App;
