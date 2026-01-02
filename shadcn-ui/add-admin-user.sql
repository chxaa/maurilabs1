-- Add admin user to the users table
-- This script adds your email as an admin user

-- First, get your auth user ID from Supabase Auth
-- Then insert into users table with admin role

-- Option 1: If you know your auth.users ID, replace 'YOUR_AUTH_USER_ID' with it
-- INSERT INTO users (id, email, role) 
-- VALUES ('YOUR_AUTH_USER_ID', 'chagen.moorghen01@gmail.com', 'admin')
-- ON CONFLICT (email) DO UPDATE SET role = 'admin';

-- Option 2: Automatic insertion using auth.users (RECOMMENDED)
-- This will automatically get your user ID from the auth system
INSERT INTO users (id, email, role)
SELECT 
  id,
  email,
  'admin'
FROM auth.users
WHERE email = 'chagen.moorghen01@gmail.com'
ON CONFLICT (email) 
DO UPDATE SET role = 'admin';

-- Verify the user was added
SELECT id, email, role, created_at FROM users WHERE email = 'chagen.moorghen01@gmail.com';