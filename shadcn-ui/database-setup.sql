-- WebDesign Agency Database Setup
-- Run this SQL in your Supabase SQL Editor

BEGIN;

-- Create users table with role field
CREATE TABLE IF NOT EXISTS users (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  role TEXT NOT NULL DEFAULT 'public' CHECK (role IN ('admin', 'editor', 'public')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- Create portfolio table
CREATE TABLE IF NOT EXISTS portfolio (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  image_url TEXT NOT NULL,
  live_url TEXT,
  category TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- Create blog_posts table
CREATE TABLE IF NOT EXISTS blog_posts (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  content TEXT NOT NULL,
  excerpt TEXT NOT NULL,
  image_url TEXT NOT NULL,
  author_id UUID REFERENCES users(id),
  published BOOLEAN DEFAULT false,
  meta_title TEXT,
  meta_description TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- Create indexes for query optimization
CREATE INDEX IF NOT EXISTS portfolio_category_idx ON portfolio(category);
CREATE INDEX IF NOT EXISTS portfolio_created_idx ON portfolio(created_at DESC);
CREATE INDEX IF NOT EXISTS blog_posts_slug_idx ON blog_posts(slug);
CREATE INDEX IF NOT EXISTS blog_posts_published_idx ON blog_posts(published);
CREATE INDEX IF NOT EXISTS blog_posts_created_idx ON blog_posts(created_at DESC);

-- Setup Row Level Security (RLS)
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE portfolio ENABLE ROW LEVEL SECURITY;
ALTER TABLE blog_posts ENABLE ROW LEVEL SECURITY;

-- Users policies
CREATE POLICY "allow_read_all_users" ON users FOR SELECT USING (true);
CREATE POLICY "allow_admin_manage_users" ON users FOR ALL TO authenticated 
  USING ((SELECT role FROM users WHERE id = auth.uid()) = 'admin');

-- Portfolio policies
CREATE POLICY "allow_read_all_portfolio" ON portfolio FOR SELECT USING (true);
CREATE POLICY "allow_admin_editor_insert_portfolio" ON portfolio FOR INSERT TO authenticated 
  WITH CHECK ((SELECT role FROM users WHERE id = auth.uid()) IN ('admin', 'editor'));
CREATE POLICY "allow_admin_editor_update_portfolio" ON portfolio FOR UPDATE TO authenticated 
  USING ((SELECT role FROM users WHERE id = auth.uid()) IN ('admin', 'editor'));
CREATE POLICY "allow_admin_delete_portfolio" ON portfolio FOR DELETE TO authenticated 
  USING ((SELECT role FROM users WHERE id = auth.uid()) = 'admin');

-- Blog posts policies
CREATE POLICY "allow_read_published_posts" ON blog_posts FOR SELECT USING (published = true OR auth.uid() IS NOT NULL);
CREATE POLICY "allow_admin_editor_insert_posts" ON blog_posts FOR INSERT TO authenticated 
  WITH CHECK ((SELECT role FROM users WHERE id = auth.uid()) IN ('admin', 'editor'));
CREATE POLICY "allow_admin_editor_update_posts" ON blog_posts FOR UPDATE TO authenticated 
  USING ((SELECT role FROM users WHERE id = auth.uid()) IN ('admin', 'editor'));
CREATE POLICY "allow_admin_delete_posts" ON blog_posts FOR DELETE TO authenticated 
  USING ((SELECT role FROM users WHERE id = auth.uid()) = 'admin');

-- Insert sample admin user (you'll need to create this user in Supabase Auth first)
-- Replace with your actual admin email
INSERT INTO users (email, role) 
VALUES ('chagen.moorghen01@gmail.com', 'admin')
ON CONFLICT (email) DO UPDATE SET role = 'admin';

-- Insert sample portfolio items
INSERT INTO portfolio (title, description, image_url, live_url, category) VALUES
('Modern Business Website', 'A sleek and professional website for a growing tech startup, featuring responsive design and modern UI elements.', 'https://mgx-backend-cdn.metadl.com/generate/images/433140/2026-01-01/764e526b-48f5-49c7-9cdb-bfc5e0f8544b.png', 'https://example.com', 'Business'),
('E-commerce Platform', 'Full-featured online store with product catalog, shopping cart, and secure checkout process.', 'https://mgx-backend-cdn.metadl.com/generate/images/433140/2026-01-01/acaa3934-19b2-4971-a17a-6ded680c6062.png', 'https://example.com', 'E-commerce'),
('High-Converting Landing Page', 'Marketing-focused landing page designed to maximize conversions and lead generation.', 'https://mgx-backend-cdn.metadl.com/generate/images/433140/2026-01-01/a4161588-3ff4-421f-bb80-83686ad0fe60.png', 'https://example.com', 'Landing Page')
ON CONFLICT DO NOTHING;

-- Insert sample blog posts
INSERT INTO blog_posts (title, slug, content, excerpt, image_url, published, meta_title, meta_description) VALUES
('Top Web Design Trends for 2026', 'top-web-design-trends-2026', 'Discover the latest web design trends that are shaping the digital landscape in 2026. From immersive 3D experiences to minimalist interfaces, learn what''s hot in modern web design.

## 1. Dark Mode Dominance
Dark mode continues to be a favorite among users and designers alike. It reduces eye strain and creates a sleek, modern aesthetic.

## 2. Micro-Animations
Subtle animations enhance user experience by providing visual feedback and making interfaces feel more alive and responsive.

## 3. AI-Powered Personalization
Websites are becoming smarter, using AI to deliver personalized content and experiences to each visitor.

## 4. Sustainable Web Design
Eco-friendly design practices are gaining traction, with developers focusing on reducing carbon footprints through optimized code and efficient hosting.

## 5. Voice User Interface (VUI)
Voice commands are becoming more integrated into web experiences, making sites more accessible and user-friendly.', 
'Explore the cutting-edge web design trends that will dominate 2026, from dark mode to AI-powered personalization.', 
'https://mgx-backend-cdn.metadl.com/generate/images/433140/2026-01-01/6b1bb239-6346-4846-abcc-1c7ff09caa3e.png', 
true, 
'Top Web Design Trends for 2026 | Web Design Agency', 
'Discover the latest web design trends shaping 2026. Learn about dark mode, micro-animations, AI personalization, and more.')
ON CONFLICT DO NOTHING;

COMMIT;