-- Fix portfolio category to use lowercase enum values
-- The ENUM type 'portfolio_category' exists with lowercase values
-- We need to update the column to use this ENUM type

BEGIN;

-- First, drop the existing TEXT category column
ALTER TABLE portfolio DROP COLUMN IF EXISTS category;

-- Add category column using the existing ENUM type
ALTER TABLE portfolio ADD COLUMN category portfolio_category NOT NULL DEFAULT 'business';

COMMIT;

-- Verify the change
SELECT column_name, data_type, udt_name
FROM information_schema.columns
WHERE table_name = 'portfolio' AND column_name = 'category';