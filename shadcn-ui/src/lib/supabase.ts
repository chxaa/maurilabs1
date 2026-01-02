import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://yhweqfgolxpfplnprbjj.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inlod2VxZmdvbHhwZnBsbnByYmpqIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjcyMjk2NzgsImV4cCI6MjA4MjgwNTY3OH0.umuQR_HUeCrXMvjtWHb9ZrJjC_FQJa3MzOvVB4CDx3o';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Database types
export interface User {
  id: string;
  email: string;
  role: 'admin' | 'editor' | 'public';
  created_at: string;
}

export interface Portfolio {
  id: string;
  title: string;
  description: string;
  image_url: string;
  live_url: string;
  category: string;
  created_at: string;
  updated_at: string;
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  content: string;
  excerpt: string;
  image_url: string;
  author_id: string;
  published: boolean;
  meta_title: string;
  meta_description: string;
  created_at: string;
  updated_at: string;
}

export interface ContactSubmission {
  id: string;
  name: string;
  email: string;
  business_type: string;
  message: string;
  created_at: string;
}