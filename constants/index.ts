export * from './theme';

export const SUPABASE_URL = process.env.EXPO_PUBLIC_SUPABASE_URL || '';
export const SUPABASE_ANON_KEY = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY || '';

export const APP_NAME = 'Next Workout';
export const COUNTRY_CODE = '+91';

export const SLOT_TIMES = {
  morning: ['6 am', '7 am', '8 am', '9 am', '10 am', '11 am'],
  evening: ['5 pm', '6 pm', '7 pm', '8 pm', '9 pm'],
} as const;
