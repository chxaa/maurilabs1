-- Fix portfolio table schema
-- This adds the category column if it doesn't exist

-- First, check if the column exists and add it if missing
DO $$ 
BEGIN
    IF NOT EXISTS (
        SELECT 1 
        FROM information_schema.columns 
        WHERE table_name = 'portfolio' 
        AND column_name = 'category'
    ) THEN
        ALTER TABLE portfolio ADD COLUMN category TEXT NOT NULL DEFAULT 'Other';
    END IF;
END $$;

-- Also ensure updated_at exists
DO $$ 
BEGIN
    IF NOT EXISTS (
        SELECT 1 
        FROM information_schema.columns 
        WHERE table_name = 'portfolio' 
        AND column_name = 'updated_at'
    ) THEN
        ALTER TABLE portfolio ADD COLUMN updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL;
    END IF;
END $$;

-- Update existing rows to have a category if they don't
UPDATE portfolio SET category = 'Other' WHERE category IS NULL OR category = '';

-- Create index for category if it doesn't exist
CREATE INDEX IF NOT EXISTS portfolio_category_idx ON portfolio(category);