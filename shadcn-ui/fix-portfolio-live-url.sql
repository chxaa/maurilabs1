-- Add live_url column to portfolio table if it doesn't exist
-- This fixes the "Could not find the 'live_url' column" error

BEGIN;

-- Add live_url column if it doesn't exist
DO $$ 
BEGIN
    IF NOT EXISTS (
        SELECT 1 
        FROM information_schema.columns 
        WHERE table_name = 'portfolio' 
        AND column_name = 'live_url'
    ) THEN
        ALTER TABLE portfolio ADD COLUMN live_url TEXT;
    END IF;
END $$;

COMMIT;

-- Verify the column was added
SELECT column_name, data_type, is_nullable
FROM information_schema.columns
WHERE table_name = 'portfolio'
ORDER BY ordinal_position;