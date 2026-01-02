-- Remove role-based restrictions from RLS policies
-- This allows any authenticated user to manage portfolio and blog posts

BEGIN;

-- Drop existing restrictive policies
DROP POLICY IF EXISTS "allow_admin_editor_insert_portfolio" ON portfolio;
DROP POLICY IF EXISTS "allow_admin_editor_update_portfolio" ON portfolio;
DROP POLICY IF EXISTS "allow_admin_delete_portfolio" ON portfolio;
DROP POLICY IF EXISTS "allow_admin_editor_insert_posts" ON blog_posts;
DROP POLICY IF EXISTS "allow_admin_editor_update_posts" ON blog_posts;
DROP POLICY IF EXISTS "allow_admin_delete_posts" ON blog_posts;

-- Create new permissive policies for portfolio
CREATE POLICY "allow_authenticated_insert_portfolio" ON portfolio 
  FOR INSERT TO authenticated WITH CHECK (true);

CREATE POLICY "allow_authenticated_update_portfolio" ON portfolio 
  FOR UPDATE TO authenticated USING (true);

CREATE POLICY "allow_authenticated_delete_portfolio" ON portfolio 
  FOR DELETE TO authenticated USING (true);

-- Create new permissive policies for blog_posts
CREATE POLICY "allow_authenticated_insert_posts" ON blog_posts 
  FOR INSERT TO authenticated WITH CHECK (true);

CREATE POLICY "allow_authenticated_update_posts" ON blog_posts 
  FOR UPDATE TO authenticated USING (true);

CREATE POLICY "allow_authenticated_delete_posts" ON blog_posts 
  FOR DELETE TO authenticated USING (true);

COMMIT;

-- Verify policies
SELECT schemaname, tablename, policyname, permissive, roles, cmd, qual, with_check
FROM pg_policies
WHERE tablename IN ('portfolio', 'blog_posts')
ORDER BY tablename, policyname;