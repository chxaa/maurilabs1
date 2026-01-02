# Storage Policy Fix Instructions

## Issue
You're getting "new row violates row-level security policy" errors when trying to upload images.

## Solution
Run the SQL script below in your Supabase SQL Editor to fix the storage policies:

### Steps:

1. Go to your Supabase Dashboard
2. Click on **SQL Editor** in the left sidebar
3. Click **New Query**
4. Copy and paste the entire content from `storage-setup-fix.sql`
5. Click **Run** or press `Ctrl+Enter`

This will:
- Drop the old restrictive storage policies
- Create new policies that allow authenticated users to upload images to both buckets
- Fix the RLS (Row Level Security) issues

After running this script, you should be able to:
- ✅ Upload images in Portfolio Manager
- ✅ Upload images in Blog Manager
- ✅ Create new portfolio projects
- ✅ Create new blog posts

## What Changed

**Portfolio Manager:**
- Removed `client` and `year` fields (they don't exist in database)
- Added `live_url` field (optional) which matches the database schema
- Fixed error handling with better logging

**Storage Policies:**
- Simplified the policies to allow any authenticated user to upload
- Removed overly restrictive conditions that were blocking uploads

## Test It

1. Login to your admin dashboard
2. Try creating a new portfolio project with an image upload
3. Try creating a new blog post with an image upload
4. Both should work without errors now!