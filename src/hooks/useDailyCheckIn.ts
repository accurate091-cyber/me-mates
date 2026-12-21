import { useEffect, useState, useCallback } from 'react';
import { supabase } from '../../services/supabaseClient';

export interface CheckInResult {
  already_claimed: boolean;
  new_streak: number;
  base_reward: number;
  bonus_reward: number;
  total_reward: number;
  new_pixie_dust: number;
}

function getTodayLocalDate(): string {
  // ใช้ timezone Asia/Bangkok (+07:00) ให้ตรงกับ SQL ใน Supabase
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Bangkok',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(new Date());
}

export function useDailyCheckIn(username: string | null) {
  const [isOpen, setIsOpen] = useState(false);
  const [isClaiming, setIsClaiming] = useState(false);
  const [currentStreak, setCurrentStreak] = useState(0);
  const [pixieDust, setPixieDust] = useState(0);
  const [fixId, setFixId] = useState<string | null>(null);
  const [claimResult, setClaimResult] = useState<CheckInResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!username) return;

    const checkStatus = async () => {
      const { data, error: fetchError } = await supabase
        .from('user_profiles')
        .select('fix_id, pixie_dust, current_streak, last_checkin_date')
        .eq('username', username)
        .maybeSingle();

      if (fetchError) {
        console.error('Failed to check daily status:', fetchError);
        return;
      }

      if (!data) return;

      setFixId(data.fix_id ?? null);
      setPixieDust(data.pixie_dust ?? 0);
      setCurrentStreak(data.current_streak ?? 0);

      const today = getTodayLocalDate();
      if (data.last_checkin_date !== today) {
        setIsOpen(true); // วันนี้ยังไม่เคยเช็กอิน → เด้ง Pop-up
      }
    };

    checkStatus();
  }, [username]);

  const claimCheckIn = useCallback(async () => {
    if (!username || isClaiming) return;
    setIsClaiming(true);
    setError(null);

    const { data, error: rpcError } = await supabase.rpc('claim_daily_checkin', {
      p_username: username,
    });

    setIsClaiming(false);

    if (rpcError) {
      setError('ไม่สามารถรับ Pixie Dust ได้ กรุณาลองใหม่อีกครั้ง');
      console.error(rpcError);
      return;
    }

    const row = Array.isArray(data) ? data[0] : data;
    if (row) {
      setClaimResult(row);
      setCurrentStreak(row.new_streak);
      setPixieDust(row.new_pixie_dust);
    }
  }, [username, isClaiming]);

  const closeModal = useCallback(() => {
    setIsOpen(false);
    setClaimResult(null);
  }, []);

  return {
    isOpen,
    isClaiming,
    currentStreak,
    pixieDust,
    fixId,
    claimResult,
    error,
    claimCheckIn,
    closeModal,
  };
}
