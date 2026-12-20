import { useState, useCallback } from 'react';
import {
  wordHelperService,
  type AutoFillResult,
} from '../services/wordHelperService';

export function useVocabSearch() {
  const [searchQuery, setSearchQuery] = useState('');
  const [aiSearching, setAiSearching] = useState(false);
  const [aiError, setAiError] = useState('');
  const [aiResult, setAiResult] = useState<(AutoFillResult & { word: string }) | null>(null);

  const handleAiLookup = useCallback(async (customQuery?: string) => {
    const q = (customQuery ?? searchQuery).trim();
    if (!q) return;

    setAiSearching(true);
    setAiError('');
    setAiResult(null);

    try {
      const res = await wordHelperService.autoFill(q);
      setAiResult({ word: q, ...res });
    } catch {
      setAiError('ค้นหาด้วย AI ไม่สำเร็จในขณะนี้ ลองใหม่อีกครั้งนะครับ');
    } finally {
      setAiSearching(false);
    }
  }, [searchQuery]);

  const clearSearch = useCallback(() => {
    setSearchQuery('');
    setAiResult(null);
    setAiError('');
  }, []);

  return {
    searchQuery,
    setSearchQuery,
    aiSearching,
    aiError,
    aiResult,
    handleAiLookup,
    clearSearch,
  };
}
