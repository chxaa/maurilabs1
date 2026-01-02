-- Fix portfolio category column type
-- Change from ENUM to TEXT to allow flexible category values

BEGIN;

-- Drop the existing category column if it's an ENUM
ALTER TABLE portfolio DROP COLUMN IF EXISTS category;

-- Add category column as TEXT (not ENUM)
ALTER TABLE portfolio ADD COLUMN category TEXT NOT NULL DEFAULT 'Business';

-- Update any existing rows to have a valid category
UPDATE portfolio SET category = 'Business' WHERE category IS NULL OR category = '';

COMMIT;

-- Verify the change
SELECT column_name, data_type, is_nullable
FROM information_schema.columns
WHERE table_name = 'portfolio'
ORDER BY ordinal_position;