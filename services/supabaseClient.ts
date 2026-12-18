// services/supabaseClient.ts
import { createClient } from '@supabase/supabase-js';

const supabaseUrl =
  import.meta.env.VITE_SUPABASE_URL ||
  'https://qavfptqtanddwnctoxgw.supabase.co';
const supabaseKey =
  import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY ||
  'sb_publishable_gXTZb_idOXKIPwmcVeLH7w_ycGrHHRt';

export const supabase = createClient(supabaseUrl, supabaseKey);
