-- RUN THIS IN YOUR MYSQL DATABASE

-- Step 1: Check if grn_id column exists
DESCRIBE grn_details;

-- Step 2: Add grn_id column if missing
ALTER TABLE grn_details 
ADD COLUMN grn_id INT NOT NULL 
AFTER grn_detail_id;

-- Step 3: Verify the fix
DESCRIBE grn_details;

-- You should now see grn_id column in the table structure
