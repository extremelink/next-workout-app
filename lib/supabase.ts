import { createClient, SupabaseClient } from '@supabase/supabase-js';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { SUPABASE_URL, SUPABASE_ANON_KEY } from '../constants';
import { Database } from './database.types';

// Demo mode for AUTH only (set to true until Twilio/SMS provider is configured)
// Data will still be fetched from real Supabase
export const isAuthDemoMode = true;

// Legacy flag - true when no Supabase credentials at all
export const isDemoMode = !SUPABASE_URL || !SUPABASE_ANON_KEY;

// Create a mock client for demo mode or real client with credentials
export const supabase: SupabaseClient<Database> = isDemoMode
  ? createClient<Database>(
      'https://demo.supabase.co',
      'demo-key',
      { auth: { storage: AsyncStorage, persistSession: false } }
    )
  : createClient<Database>(SUPABASE_URL, SUPABASE_ANON_KEY, {
      auth: {
        storage: AsyncStorage,
        autoRefreshToken: true,
        persistSession: true,
        detectSessionInUrl: false,
      },
    });
