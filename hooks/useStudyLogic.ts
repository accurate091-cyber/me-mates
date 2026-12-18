// hooks/useStudyLogic.ts
import { useState, useMemo, useEffect } from 'react';
import { vocabService, type Word } from '../services/vocabService';
import { supabase } from '../services/supabaseClient';

const STATUS_KEY = 'me-mates-word-status';
const CUSTOM_WORDS_KEY = 'me-mates-custom-words';

type StatusMap = Record<string, Word['status']>;

function loadSavedStatus(): StatusMap {
  try {
    const raw = localStorage.getItem(STATUS_KEY);
    return raw ? (JSON.parse(raw) as StatusMap) : {};
  } catch {
    return {};
  }
}

function loadCustomWords(): Word[] {
  try {
    const raw = localStorage.getItem(CUSTOM_WORDS_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? (parsed as Word[]) : [];
  } catch {
    return [];
  }
}

export function useStudyLogic(username: string) {
  const safeUser = username.trim() || 'ผู้เรียน';

  const [statusMap, setStatusMap] = useState<StatusMap>(() => loadSavedStatus());
  const [customWords, setCustomWords] = useState<Word[]>(() => loadCustomWords());
  const [isSyncing, setIsSyncing] = useState(false);

  // เก็บแคชลงเครื่องไว้เสมอ
  useEffect(() => {
    try {
      localStorage.setItem(STATUS_KEY, JSON.stringify(statusMap));
    } catch {
      // ข้ามหากบันทึกไม่ได้
    }
  }, [statusMap]);

  useEffect(() => {
    try {
      localStorage.setItem(CUSTOM_WORDS_KEY, JSON.stringify(customWords));
    } catch {
      // ข้ามหากบันทึกไม่ได้
    }
  }, [customWords]);

  // โหลดข้อมูลล่าสุดจาก Supabase เมื่อเปิดเว็บหรือเปลี่ยนชื่อผู้ใช้
  useEffect(() => {
    let isCancelled = false;

    async function loadFromSupabase() {
      setIsSyncing(true);
      try {
        const [wordsRes, progressRes] = await Promise.all([
          supabase
            .from('custom_words')
            .select('*')
            .eq('username', safeUser)
            .order('created_at', { ascending: false }),
          supabase
            .from('word_progress')
            .select('word_id, status')
            .eq('username', safeUser),
        ]);

        if (isCancelled) return;

        if (!wordsRes.error && wordsRes.data) {
          const remoteWords: Word[] = wordsRes.data.map((row: any) => ({
            id: row.id,
            word: row.word,
            partOfSpeech: row.part_of_speech,
            ipa: row.ipa || '',
            meaning: row.meaning,
            example: row.example || undefined,
            wordFamily: Array.isArray(row.word_family)
              ? row.word_family
              : undefined,
            status: 'new',
          }));
          setCustomWords(remoteWords);
        }

        if (!progressRes.error && progressRes.data) {
          const remoteStatus: StatusMap = {};
          progressRes.data.forEach((row: any) => {
            remoteStatus[row.word_id] = row.status;
          });
          setStatusMap(remoteStatus);
        }
      } catch (err) {
        console.error('Supabase sync error:', err);
      } finally {
        if (!isCancelled) setIsSyncing(false);
      }
    }

    loadFromSupabase();

    return () => {
      isCancelled = true;
    };
  }, [safeUser]);

  const words = useMemo<Word[]>(() => {
    const merged = [...customWords, ...vocabService.getWords()];
    return merged.map((w) => ({
      ...w,
      status: statusMap[w.id] ?? w.status,
    }));
  }, [customWords, statusMap]);

  const updateWordStatus = async (id: string, status: Word['status']) => {
    setStatusMap((prev) => ({
      ...prev,
      [id]: status,
    }));

    const { error } = await supabase.from('word_progress').upsert({
      username: safeUser,
      word_id: id,
      status,
      updated_at: new Date().toISOString(),
    });

    if (error) {
      console.error('Failed to update word status:', error.message);
    }
  };

  const markMastered = (id: string) => updateWordStatus(id, 'mastered');
  const markLearning = (id: string) => updateWordStatus(id, 'learning');

  const addCustomWord = async (newWord: Omit<Word, 'id' | 'status'>) => {
    const id = `custom-${Date.now()}`;
    const wordObj: Word = {
      ...newWord,
      id,
      status: 'new',
    };

    setCustomWords((prev) => [wordObj, ...prev]);

    const { error } = await supabase.from('custom_words').insert({
      id,
      username: safeUser,
      word: wordObj.word,
      part_of_speech: (wordObj as any).partOfSpeech ?? 'n.',
      ipa: wordObj.ipa ?? '',
      meaning: wordObj.meaning,
      example: wordObj.example ?? null,
      word_family: (wordObj as any).wordFamily ?? null,
    });

    if (error) {
      console.error('Failed to add custom word:', error.message);
    }
  };

  const deleteCustomWord = async (id: string) => {
    setCustomWords((prev) => prev.filter((w) => w.id !== id));

    await Promise.all([
      supabase
        .from('custom_words')
        .delete()
        .eq('id', id)
        .eq('username', safeUser),
      supabase
        .from('word_progress')
        .delete()
        .eq('word_id', id)
        .eq('username', safeUser),
    ]);
  };

  const resetProgress = async () => {
    setStatusMap({});

    const { error } = await supabase
      .from('word_progress')
      .delete()
      .eq('username', safeUser);

    if (error) {
      console.error('Failed to reset progress:', error.message);
    }
  };

  const quizDeck = useMemo(() => vocabService.getQuizDeck(words), [words.length]);

  return {
    words,
    quizDeck,
    isSyncing,
    markMastered,
    markLearning,
    addCustomWord,
    deleteCustomWord,
    resetProgress,
  };
}
