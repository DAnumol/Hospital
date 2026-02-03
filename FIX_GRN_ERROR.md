# FIX: Unknown column 'grn_id' in 'field list'

## Problem
The `grn_details` table is missing the `grn_id` column in the database.

## Solution

### Option 1: Run Migrations (Recommended)
```bash
cd hmsbackend
npm run migrate
```

### Option 2: Manual SQL Fix
Run this SQL in your MySQL database:

```sql
-- Check current structure
DESCRIBE grn_details;

-- If grn_id column is missing, add it:
ALTER TABLE grn_details 
ADD COLUMN grn_id INT NOT NULL 
AFTER grn_detail_id;

-- Add foreign key constraint
ALTER TABLE grn_details
ADD CONSTRAINT fk_grn_details_grn
FOREIGN KEY (grn_id) REFERENCES goods_receipt_notes(grn_id)
ON DELETE CASCADE ON UPDATE CASCADE;
```

### Option 3: Recreate Table
If table structure is completely wrong:

```sql
-- Backup existing data first!
-- DROP TABLE IF EXISTS grn_details;

CREATE TABLE grn_details (
  grn_detail_id INT PRIMARY KEY AUTO_INCREMENT,
  grn_id INT NOT NULL,
  item_id INT NOT NULL,
  ordered_quantity INT NOT NULL,
  received_quantity INT NOT NULL,
  batch_number VARCHAR(50),
  expiry_date DATE,
  hospital_id INT NOT NULL,
  is_active BOOLEAN DEFAULT TRUE,
  createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
  updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (grn_id) REFERENCES goods_receipt_notes(grn_id) ON DELETE CASCADE,
  FOREIGN KEY (item_id) REFERENCES inventory_items(item_id) ON DELETE CASCADE,
  FOREIGN KEY (hospital_id) REFERENCES hospitals(id) ON DELETE CASCADE
);
```

## Verify Fix
After running the fix, verify:

```sql
DESCRIBE grn_details;
```

You should see:
- grn_detail_id (PK)
- grn_id (INT)
- item_id (INT)
- ordered_quantity (INT)
- received_quantity (INT)
- batch_number (VARCHAR)
- expiry_date (DATE)
- hospital_id (INT)
- is_active (BOOLEAN)
- createdAt (DATETIME)
- updatedAt (DATETIME)

## Test
After fixing, try creating a GRN again from the frontend.
