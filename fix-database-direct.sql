-- ========================================
-- Hospital MS - Direct Database Fix
-- ========================================
-- Run this in MySQL if the batch script fails

USE hospital_db;

-- Check current structure
SELECT 'Checking grn_details table structure...' AS Status;
DESCRIBE grn_details;

-- Add grn_id column if it doesn't exist
SELECT 'Adding grn_id column...' AS Status;
ALTER TABLE grn_details 
ADD COLUMN IF NOT EXISTS grn_id INT NOT NULL 
AFTER grn_detail_id;

-- Verify the fix
SELECT 'Verifying fix...' AS Status;
DESCRIBE grn_details;

SELECT '✓ Fix completed successfully!' AS Status;
