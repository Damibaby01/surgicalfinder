import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export interface DemoRequest {
  first_name: string;
  last_name: string;
  email: string;
  phone?: string;
  organization: string;
  role: string;
  facility_size: string;
  message?: string;
}

export async function submitDemoRequest(data: DemoRequest) {
  const { error } = await supabase.from('demo_requests').insert([data]);
  if (error) throw error;
}
