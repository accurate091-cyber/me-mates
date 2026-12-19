// services/supabaseClient.ts
import { createClient } from '@supabase/supabase-js';

const supabaseUrl =
  import.meta.env.VITE_SUPABASE_URL ||
  'https://qavfptqtanddwnctoxgw.supabase.co';

const supabaseKey =
  import.meta.env.VITE_SUPABASE_ANON_KEY ||
  import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY ||
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InFhdmZwdHF0YW5kZHduY3RveGd3Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTc1NTQ2NDUsImV4cCI6MjExMzEzMDY0NX0.zM69D_5z4ELNeF96M6_jOuw_beob0W42XNi1ZUXDSnU';

export const supabase = createClient(supabaseUrl, supabaseKey);
