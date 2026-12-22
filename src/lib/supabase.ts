import {createClient, SupabaseClient} from '@supabase/supabase-js';

declare const __SUPABASE_URL__: string | undefined;
declare const __SUPABASE_ANON_KEY__: string | undefined;

const fallbackUrl =
  typeof __SUPABASE_URL__ !== 'undefined' ? __SUPABASE_URL__ : '';
const fallbackAnonKey =
  typeof __SUPABASE_ANON_KEY__ !== 'undefined' ? __SUPABASE_ANON_KEY__ : '';

export const supabaseUrl = (
  import.meta.env.VITE_SUPABASE_URL ||
  fallbackUrl ||
  ''
).trim();
export const supabaseAnonKey = (
  import.meta.env.VITE_SUPABASE_ANON_KEY ||
  fallbackAnonKey ||
  ''
).trim();

const hasValidHttpUrl = /^https?:\/\/.+/i.test(supabaseUrl);

export const isSupabaseConfigured = Boolean(hasValidHttpUrl && supabaseAnonKey);

export const supabase: SupabaseClient | null = isSupabaseConfigured
  ? createClient(supabaseUrl, supabaseAnonKey, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true,
      },
    })
  : null;
