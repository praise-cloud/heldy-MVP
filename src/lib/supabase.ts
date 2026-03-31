import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.EXPO_PUBLIC_SUPABASE_URL || '';
const supabaseAnonKey = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY || '';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type User = {
  id: string;
  email: string;
  created_at: string;
};

export type Document = {
  id: string;
  user_id: string;
  name: string;
  type: string;
  file_url: string;
  created_at: string;
  updated_at: string;
};

export type Provider = {
  id: string;
  user_id: string;
  name: string;
  specialty: string;
  phone: string;
  email: string;
  address: string;
  notes: string;
  created_at: string;
  updated_at: string;
};

export type EmergencyContact = {
  id: string;
  user_id: string;
  name: string;
  relationship: string;
  phone: string;
  email: string;
  notes: string;
  created_at: string;
  updated_at: string;
};

export type Share = {
  id: string;
  user_id: string;
  document_id: string;
  token: string;
  expires_at: string;
  created_at: string;
};

export type WalletSubscription = {
  id: string;
  user_id: string;
  plan: 'free' | 'basic' | 'premium';
  status: 'active' | 'cancelled' | 'expired';
  start_date: string;
  end_date: string;
  created_at: string;
  updated_at: string;
};
