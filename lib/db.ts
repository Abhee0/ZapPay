import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://mock-url.supabase.co';
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'mock-key';

// Create a single supabase client for interacting with your database
export const supabase = createClient(supabaseUrl, supabaseKey);

// Define basic interface for Links
export interface PaymentLink {
  id: string;
  merchant: string;
  amount: number;
  description: string;
  created_at: string;
}

// Define basic interface for Payments
export interface Payment {
  id: string;
  link_id: string;
  tx_hash: string;
  status: 'pending' | 'completed' | 'failed';
  currency: 'BTC' | 'USDC';
  created_at: string;
}
