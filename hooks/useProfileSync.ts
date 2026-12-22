import { useState, useEffect } from 'react';
import { supabase } from '../services/supabaseClient';
import { safeGetStorage, safeSetStorage } from '../utils/storage';
import { THEMES, type ThemeId } from '../themes';

interface UseProfileSyncParams {
  themeId: ThemeId;
  setThemeId: (themeId: ThemeId) => void;
  checkInFixId?: string | null;
}

export function useProfileSync({
  themeId,
  setThemeId,
  checkInFixId,
}: UseProfileSyncParams) {
  const [username, setUsername] = useState<string>(() => {
    return safeGetStorage('me-mates-username') || 'ผู้เรียน';
  });

  const [avatarId, setAvatarId] = useState<string>(() => {
    return safeGetStorage('me-mates-avatar') || 'cat';
  });

  const [isRegistered, setIsRegistered] = useState<boolean>(() => {
    return safeGetStorage('me-mates-registered') === 'true';
  });

  const [cachedFixId, setCachedFixId] = useState<string | null>(() => {
    return safeGetStorage('me-mates-fix-id');
  });

  useEffect(() => {
    safeSetStorage('me-mates-username', username);
  }, [username]);

  useEffect(() => {
    safeSetStorage('me-mates-avatar', avatarId);
  }, [avatarId]);

  useEffect(() => {
    if (checkInFixId) {
      setCachedFixId(checkInFixId);
      safeSetStorage('me-mates-fix-id', checkInFixId);
    }
  }, [checkInFixId]);

  const effectiveFixId = checkInFixId || cachedFixId;
  const hasProfile = Boolean(isRegistered || effectiveFixId);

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

  return {
    username,
    setUsername,
    avatarId,
    isRegistered,
    effectiveFixId,
    hasProfile,
    handleSaveProfile,
    handleRestoreByFixId,
  };
}
