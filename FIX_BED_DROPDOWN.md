# 🛏️ Fix Bed Dropdown - No Beds Found

## ❌ Problem
You have **wards** but **no beds** in the database.

Your wards table shows:
- General Ward A: `total_beds: 50, available_beds: 40`
- ICU: `total_beds: 30, available_beds: 25`

But these are just numbers! You need actual bed records in the `beds` table.

---

## ✅ Solution

### Step 1: Add Beds to Database
```bash
# Run the SQL script
mysql -u root -p hospital_db < add_beds_for_wards.sql
```

Or copy-paste this SQL in your MySQL client:

```sql
-- Add beds for General Ward A (ward_id = 1)
INSERT INTO beds (ward_id, room_number, bed_number, bed_type, status, charge_per_day, hospital_id, is_active, createdAt, updatedAt)
VALUES 
(1, '101', 'A1', 'General', 'Available', 500.00, 1, true, NOW(), NOW()),
(1, '101', 'A2', 'General', 'Available', 500.00, 1, true, NOW(), NOW()),
(1, '102', 'B1', 'General', 'Available', 500.00, 1, true, NOW(), NOW()),
(1, '102', 'B2', 'General', 'Available', 500.00, 1, true, NOW(), NOW());

-- Add beds for ICU (ward_id = 2)
INSERT INTO beds (ward_id, room_number, bed_number, bed_type, status, charge_per_day, hospital_id, is_active, createdAt, updatedAt)
VALUES 
(2, '201', 'ICU-1', 'Ventilator', 'Available', 2000.00, 1, true, NOW(), NOW()),
(2, '201', 'ICU-2', 'Ventilator', 'Available', 2000.00, 1, true, NOW(), NOW()),
(2, '202', 'ICU-3', 'Oxygen', 'Available', 1500.00, 1, true, NOW(), NOW());
```

### Step 2: Verify Beds
```sql
SELECT COUNT(*) FROM beds;
-- Should show: 7 (or more)

SELECT * FROM beds;
-- Should show all beds with ward_id, room_number, bed_number, etc.
```

### Step 3: Test in Frontend
1. Refresh the admission form page
2. Select "General Ward A" from Ward dropdown
3. Bed dropdown should now show: **"Bed (4 available)"**
4. You'll see options like: "Room 101 - Bed A1 (General)"

---

## 🎯 Quick Test

After adding beds, check console logs:
```javascript
Beds from API: [
  {
    bed_id: 1,
    ward_id: 1,
    room_number: "101",
    bed_number: "A1",
    bed_type: "General",
    status: "Available",
    charge_per_day: "500.00",
    ward: {
      ward_id: 1,
      ward_name: "General Ward A"
    }
  },
  ...
]
```

When you select ward, you'll see:
```javascript
Selected Ward ID: 1
Filtered Beds: [4 beds]
```

---

## 📝 Alternative: Use Bed Management UI

Instead of SQL, you can add beds through the UI:

1. Go to **Bed Management** page
2. Click **"Add Bed"** button (if you added it)
3. Fill form:
   - Ward: General Ward A
   - Room: 101
   - Bed Number: A1
   - Type: General
   - Status: Available
   - Charge: 500
4. Click **Add**

Repeat for multiple beds.

---

## 🔍 Why This Happened

Your ward table has `total_beds` and `available_beds` columns, but these are just metadata. The actual beds need to be in the `beds` table with proper relationships:

```
wards table:
- ward_id: 1
- ward_name: "General Ward A"
- total_beds: 50  ← Just a number

beds table:  ← NEEDS ACTUAL RECORDS
- bed_id: 1
- ward_id: 1  ← Links to ward
- bed_number: "A1"
- status: "Available"
```

---

## ✅ After Adding Beds

The bed dropdown will show:
- **Label**: "Bed (4 available)"
- **Options**: 
  - Room 101 - Bed A1 (General)
  - Room 101 - Bed A2 (General)
  - Room 102 - Bed B1 (General)
  - Room 102 - Bed B2 (General)

**Problem solved!** 🎉
