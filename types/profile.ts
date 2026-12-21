export interface UserProfile {
  id?: string;
  username: string;
  fix_id: string;
  avatar?: string | null;
  pixie_dust?: number;
  current_streak?: number;
  last_checkin_date?: string | null;
  updated_at?: string | null;
}
