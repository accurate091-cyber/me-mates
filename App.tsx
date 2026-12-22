import React, { useState, useEffect, useMemo } from 'react';
import { Navbar, type ScreenMode } from './components/Navbar';
import { BottomNav } from './components/BottomNav';
import { useDailyCheckIn } from './src/hooks/useDailyCheckIn';
import { useStudyLogic } from './hooks/useStudyLogic';
import { useVocabSearch } from './hooks/useVocabSearch';
import { useIsLandscape } from './hooks/useIsLandscape';
import { safeGetStorage, safeSetStorage } from './utils/storage';
import { renderHighlightedExample } from './utils/highlightExample';
import { supabase } from './services/supabaseClient';
import { FloatingNav } from './components/FloatingNav';
import { SettingsMenu } from './components/Navbar/SettingsMenu';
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

// เอา 'flashcard' ออก เพื่อให้ Bottom Bar แสดงปกติในแนวตั้งเหมือนหน้าโฮม
const BOTTOM_BAR_HIDDEN_SCREENS: ScreenMode[] = ['quiz', 'spelling'];

export function App() {
  const [activeScreen, setActiveScreen] = useState<ScreenMode>('home');
  const [quizMode, setQuizMode] = useState<QuizSectionMode>('mastered');
  const isLandscape = useIsLandscape();

  const [themeId, setThemeId] = useState<ThemeId>(() => {
    const saved = safeGetStorage('me-mates-theme') as ThemeId | null;
    return THEMES.some((t) => t.id === saved)
      ? (saved as ThemeId)
      : 'celestial-prism';
  });

  const [username, setUsername] = useState<string>(() => {
    return safeGetStorage('me-mates-username') || 'ผู้เรียน';
  });
  const [cachedFixId, setCachedFixId] = useState<string | null>(() => {
    return safeGetStorage('me-mates-fix-id');
  });
  const [profileOpen, setProfileOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [avatarId, setAvatarId] = useState<string>(
    () => safeGetStorage('me-mates-avatar') || 'cat'
  );
  const [isRegistered, setIsRegistered] = useState<boolean>(
    () => safeGetStorage('me-mates-registered') === 'true'
  );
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

  useEffect(() => {
    safeSetStorage('me-mates-username', username);
  }, [username]);

  useEffect(() => {
    safeSetStorage('me-mates-theme', themeId);
  }, [themeId]);

  useEffect(() => {
    safeSetStorage('me-mates-avatar', avatarId);
  }, [avatarId]);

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

  const {
    words,
    markMastered,
    markLearning,
    addCustomWord,
    deleteCustomWord,
  } = useStudyLogic(username);

  const checkIn = useDailyCheckIn(username);

  // ซิงก์ fixId จาก useDailyCheckIn ลง localStorage และใช้เป็น fallback เสมอ
  const effectiveFixId = checkIn.fixId || cachedFixId;

  useEffect(() => {
    if (checkIn.fixId) {
      setCachedFixId(checkIn.fixId);
      safeSetStorage('me-mates-fix-id', checkIn.fixId);
    }
  }, [checkIn.fixId]);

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

  const masteredWords = useMemo(
    () => words.filter((w) => w.status === 'mastered'),
    [words]
  );

  const theme = getThemeById(themeId);
  const darkMode = isDarkTheme(themeId);

  const showBottomBar =
    !BOTTOM_BAR_HIDDEN_SCREENS.includes(activeScreen) && !isLandscape;
  const showTopNav = !showBottomBar || isLandscape;
  const hasProfile = Boolean(isRegistered || effectiveFixId);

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

  const handleNavigate = (screen: ScreenMode) => {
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

  const handleSaveProfile = async ({
    username: newName,
    avatarId: newAvatar,
  }: {
    username: string;
    avatarId: string;
  }) => {
    const prevName = username;
    const currentFixId = effectiveFixId;

    setUsername(newName);
    setAvatarId(newAvatar);
    setIsRegistered(true);
    safeSetStorage('me-mates-avatar', newAvatar);
    safeSetStorage('me-mates-registered', 'true');

    if (currentFixId) {
      const { error } = await supabase
        .from('user_profiles')
        .update({ username: newName, theme_id: themeId })
        .eq('fix_id', currentFixId);

      if (error) {
        console.error('Failed to rename profile by fix_id:', error);
        setUsername(prevName);
      }
      return;
    }

    const { data, error } = await supabase
      .from('user_profiles')
      .upsert(
        { username: newName, theme_id: themeId },
        { onConflict: 'username', ignoreDuplicates: false }
      )
      .select('fix_id')
      .maybeSingle();

    if (error) {
      console.error('Failed to sync profile to Supabase:', error);
      return;
    }

    if (data?.fix_id) {
      setCachedFixId(data.fix_id);
      safeSetStorage('me-mates-fix-id', data.fix_id);
    }
  };

  const handleRestoreByFixId = async (fixIdInput: string) => {
    const { data, error } = await supabase
      .from('user_profiles')
      .select('username, theme_id, fix_id')
      .eq('fix_id', fixIdInput)
      .maybeSingle();

    if (error) {
      console.error('Failed to restore profile by fix_id:', error);
      return { ok: false, message: 'เกิดข้อผิดพลาดในการเชื่อมต่อ กรุณาลองใหม่' };
    }

    if (!data) {
      return { ok: false, message: 'ไม่พบโปรไฟล์ที่ใช้ Fix ID นี้' };
    }

    setUsername(data.username);
    setIsRegistered(true);
    safeSetStorage('me-mates-registered', 'true');
    safeSetStorage('me-mates-username', data.username);

    if (data.fix_id) {
      setCachedFixId(data.fix_id);
      safeSetStorage('me-mates-fix-id', data.fix_id);
    }

    if (data.theme_id && THEMES.some((t) => t.id === data.theme_id)) {
      setThemeId(data.theme_id as ThemeId);
    }

    return { ok: true, message: `กู้คืนโปรไฟล์ "${data.username}" สำเร็จแล้ว!` };
  };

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
      <div className={`top-nav w-full ${showTopNav ? 'is-visible' : ''}`}>
        <Navbar
          activeScreen={activeScreen}
          onScreenChange={handleNavigate}
          themes={THEMES}
          themeId={themeId}
          onThemeChange={setThemeId}
          username={username}
          onUsernameChange={setUsername}
          avatarId={avatarId}
          stats={stats}
          onOpenProfile={() => setProfileOpen(true)}
        />
      </div>

      <main className={`flex-1 py-4 ${showBottomBar ? 'pb-20' : 'pb-6'}`}>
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

      <FloatingNav onSelect={handleNavigate} />

      {showBottomBar && (
        <div className="bottom-nav">
          <BottomNav
            activeScreen={activeScreen}
            onScreenChange={handleNavigate}
            onOpenSettings={() => setSettingsOpen(true)}
          />
        </div>
      )}

      {settingsOpen && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/45 p-3 backdrop-blur-[2px]"
          onClick={() => setSettingsOpen(false)}
        >
          <div
            className="w-full max-w-md max-h-[85vh] overflow-y-auto rounded-3xl bg-[#F7F3EA] p-4 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-2 flex items-center justify-between px-1">
              <h2 className="text-base font-extrabold text-[#2D3142]">ตั้งค่า</h2>
              <button
                type="button"
                onClick={() => {
                  setSettingsOpen(false);
                  setProfileOpen(true);
                }}
                className="rounded-full border border-black/10 bg-white px-3 py-1 text-xs font-semibold text-[#2D3142]"
              >
                ซิงก์ / กู้คืน Fix ID
              </button>
            </div>

            <SettingsMenu
              username={username}
              onUsernameChange={(name) => handleSaveProfile({ username: name, avatarId })}
              avatarId={avatarId}
              onAvatarChange={(nextAvatar) => handleSaveProfile({ username, avatarId: nextAvatar })}
              fixId={effectiveFixId}
              selectedVoice={selectedVoice}
              onVoiceChange={handleVoiceChange}
              themes={THEMES}
              themeId={themeId}
              onThemeChange={setThemeId}
              fontSize={fontSize}
              onFontSizeChange={setFontSize}
              isDarkMode={darkMode}
              onClose={() => setSettingsOpen(false)}
            />
          </div>
        </div>
      )}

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
