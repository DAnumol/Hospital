-- Check if grn_details table exists and has correct structure
SELECT COLUMN_NAME, DATA_TYPE, IS_NULLABLE
FROM INFORMATION_SCHEMA.COLUMNS
WHERE TABLE_NAME = 'grn_details'
ORDER BY ORDINAL_POSITION;

-- If grn_id column is missing, add it:
-- ALTER TABLE grn_details ADD COLUMN grn_id INT NOT NULL AFTER grn_detail_id;

-- If table doesn't exist, create it:
/*
CREATE TABLE IF NOT EXISTS grn_details (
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
  FOREIGN KEY (item_id) REFERENCES inventory_items(item_id) ON DELETE CASCADE ON UPDATE CASCADE,
  FOREIGN KEY (hospital_id) REFERENCES hospitals(id) ON DELETE CASCADE ON UPDATE CASCADE
);
*/
