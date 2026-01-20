import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export interface Cause {
  id: string;
  title: string;
  description: string;
  icon: string;
  goal_amount: number;
  current_amount: number;
  created_at: string;
}

export interface Donation {
  donor_name: string;
  donor_email: string;
  amount: number;
  cause_id?: string;
  message?: string;
  is_anonymous: boolean;
}
