export interface UserProfile {
  username: string;
  fix_id: string;
  pixie_dust?: number;
  current_streak?: number;
  last_checkin_date?: string | null;
}
