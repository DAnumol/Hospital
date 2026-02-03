# PHARMACY-INVENTORY WORKFLOW - STARTUP & TESTING GUIDE

## 🚀 Quick Start

### 1. Start Backend
```bash
cd hmsbackend
npm start
```
**Expected**: Server running on http://localhost:5000

### 2. Start Frontend
```bash
cd HMS
npm run dev
```
**Expected**: App running on http://localhost:5173

### 3. Login
- Open browser: http://localhost:5173
- Login with your credentials
- Navigate to inventory/pharmacy modules

---

## ✅ Complete Testing Workflow

### Test Case 1: Vendor to Pharmacy (Full Flow)

#### Step 1: Create Vendor
1. Navigate to: **Inventory → Vendor Management**
2. Click "Add Vendor"
3. Fill details:
   - Vendor Name: "ABC Pharmaceuticals"
   - Contact Person: "John Doe"
   - Mobile: "9876543210"
   - Email: "abc@pharma.com"
   - GST Number: "27AABCU9603R1ZM"
4. Click "Save"
5. ✅ Verify: Vendor appears in list

#### Step 2: Create Purchase Order
1. Navigate to: **Inventory → Purchase Orders**
2. Click "Create PO"
3. Fill form:
   - PO Number: Auto-generated (e.g., PO-1234567890)
   - Vendor: Select "ABC Pharmaceuticals"
   - Expected Delivery: Select future date
4. Add Items:
   - Click "Add Item"
   - Select Inventory Item (e.g., "Paracetamol 500mg")
   - Select Medicine (optional, link to medicine master)
   - Quantity: 100
   - Rate: 5.00
5. Add more items if needed
6. Click "OK"
7. ✅ Verify: PO created with status "Draft"

#### Step 3: Approve Purchase Order
1. In Purchase Orders list
2. Find your PO (status: Draft)
3. Click "Approve" button
4. ✅ Verify: Status changes to "Approved"

#### Step 4: Record Goods Receipt
1. Navigate to: **Inventory → Goods Receipt**
2. Click "Record GRN"
3. Fill form:
   - GRN Number: Auto-generated (e.g., GRN-1234567890)
   - Purchase Order: Select your approved PO
   - Received Date: Select today's date
   - Invoice Number: "INV-001"
   - Invoice Date: Select date
4. For each item (auto-loaded from PO):
   - Received Quantity: 100 (or adjust)
   - Link Medicine: Select medicine from dropdown
   - Batch Number: "BATCH001"
   - Expiry Date: Select future date (e.g., 2025-12-31)
   - Purchase Rate: 5.00
   - Selling Rate: 8.00
   - MRP: 10.00
5. Click "OK"
6. ✅ Verify: GRN created successfully

#### Step 5: Verify Stock Update
1. Navigate to: **Pharmacy → Pharmacy**
2. Search for your medicine
3. ✅ Verify: Stock shows updated quantity
4. Check database (optional):
   ```sql
   SELECT * FROM medicine_batches 
   WHERE batch_number = 'BATCH001';
   -- Should show available_quantity = 100
   ```

#### Step 6: Dispense Medicine
1. Navigate to: **Pharmacy → Dispense**
2. Search Patient:
   - Enter UHID or Patient ID
   - Click "Search Patient"
3. ✅ Verify: Patient details loaded
4. Add Medicine:
   - Click "Add Manual Item"
   - Select Medicine: Your medicine
   - Batch: Auto-selected (BATCH001)
   - Quantity: 10
   - Rate: Auto-filled (8.00)
5. ✅ Verify: Amount calculated correctly
6. Click "Complete Dispense"
7. ✅ Verify: Success message

#### Step 7: Verify Stock Reduction
1. Navigate to: **Pharmacy → Pharmacy**
2. Check medicine stock
3. ✅ Verify: Stock reduced by 10 (now 90)
4. Check database (optional):
   ```sql
   SELECT * FROM medicine_batches 
   WHERE batch_number = 'BATCH001';
   -- Should show available_quantity = 90
   ```

---

## 🧪 Edge Case Testing

### Test Case 2: Insufficient Stock
1. Try to dispense more than available quantity
2. ✅ Expected: Error message "Insufficient stock"

### Test Case 3: Multiple Batches
1. Create another GRN for same medicine with different batch
2. Dispense medicine
3. ✅ Verify: System selects batch with earliest expiry (FIFO)

### Test Case 4: Partial Receipt
1. Create PO for 100 units
2. In GRN, receive only 80 units
3. ✅ Verify: Stock updated with 80 units only

### Test Case 5: Multiple Items in PO
1. Create PO with 3 different items
2. Approve PO
3. Record GRN for all items
4. ✅ Verify: All items stock updated

---

## 🔍 Verification Checklist

### Database Checks:

#### After PO Creation:
```sql
-- Check PO
SELECT * FROM purchase_orders WHERE po_number = 'PO-XXX';
-- Status should be 'Draft'

-- Check PO Details
SELECT * FROM purchase_order_details WHERE po_id = ?;
-- Should have all items
```

#### After PO Approval:
```sql
SELECT status FROM purchase_orders WHERE po_id = ?;
-- Status should be 'Approved'
```

#### After GRN:
```sql
-- Check GRN
SELECT * FROM goods_receipt_notes WHERE grn_number = 'GRN-XXX';

-- Check GRN Details
SELECT * FROM grn_details WHERE grn_id = ?;

-- Check Inventory Stock
SELECT current_stock FROM inventory_items WHERE item_id = ?;
-- Should be increased

-- Check Medicine Batch
SELECT * FROM medicine_batches WHERE grn_id = ?;
-- Should be created with correct quantities

-- Check PO Status
SELECT status FROM purchase_orders WHERE po_id = ?;
-- Status should be 'Received'
```

#### After Pharmacy Dispense:
```sql
-- Check Sale
SELECT * FROM pharmacy_sales WHERE sale_id = ?;

-- Check Sale Details
SELECT * FROM pharmacy_sale_details WHERE sale_id = ?;

-- Check Batch Stock
SELECT available_quantity FROM medicine_batches WHERE batch_id = ?;
-- Should be reduced
```

---

## 🐛 Troubleshooting

### Issue: PO not showing in GRN dropdown
**Check**:
- PO status is 'Approved'
- Query: `SELECT * FROM purchase_orders WHERE status = 'Approved'`

### Issue: Stock not updating after GRN
**Check**:
- GRN items array sent correctly
- Check backend logs for errors
- Verify transaction completed
- Query: `SELECT * FROM grn_details WHERE grn_id = ?`

### Issue: Medicine batch not created
**Check**:
- medicine_id provided in GRN items
- Check backend logs
- Query: `SELECT * FROM medicine_batches WHERE grn_id = ?`

### Issue: Cannot dispense medicine
**Check**:
- Medicine batch exists
- available_quantity > 0
- Batch is active (is_active = true)
- Expiry date is future
- Query: 
  ```sql
  SELECT * FROM medicine_batches 
  WHERE medicine_id = ? 
    AND available_quantity > 0 
    AND is_active = true 
    AND expiry_date > CURRENT_DATE;
  ```

### Issue: Stock not reducing on dispense
**Check**:
- batch_id provided in sale detail
- Check backend logs for transaction errors
- Verify PharmacySaleDetailController.createSaleDetail called

---

## 📊 Expected Results Summary

| Action | Expected Result |
|--------|----------------|
| Create PO | PO created with status 'Draft', PO details created |
| Approve PO | Status changes to 'Approved' |
| Record GRN | GRN created, inventory stock increased, medicine batch created, PO status → 'Received' |
| Dispense Medicine | Sale created, batch stock reduced |

---

## 🎯 Success Criteria

✅ Can create vendor
✅ Can create PO with multiple items
✅ Can approve PO
✅ Can record GRN
✅ Inventory stock increases after GRN
✅ Medicine batch created after GRN
✅ PO status changes to 'Received'
✅ Can dispense medicine
✅ Batch stock reduces after dispense
✅ Cannot dispense more than available
✅ Full traceability maintained

---

## 📞 Need Help?

### Check Logs:
**Backend**: Console where `npm start` is running
**Frontend**: Browser Developer Console (F12)

### Check API Responses:
1. Open Browser DevTools (F12)
2. Go to Network tab
3. Perform action
4. Check API request/response

### Check Database:
```bash
# Connect to your database
mysql -u root -p hms_db

# Or use your database client
```

---

## 🎉 All Set!

If all tests pass, your pharmacy-inventory workflow is:
- ✅ Fully functional
- ✅ Stock management working
- ✅ Transactions safe
- ✅ Ready for production use

---

**Happy Testing! 🚀**
