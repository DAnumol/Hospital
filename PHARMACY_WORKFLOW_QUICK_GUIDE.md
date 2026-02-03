# PHARMACY-INVENTORY WORKFLOW - QUICK REFERENCE

## 🔄 Complete Flow

```
1. VENDOR → 2. PURCHASE ORDER → 3. APPROVE PO → 4. GOODS RECEIPT → 5. STOCK UPDATE → 6. PHARMACY DISPENSE
```

## 📋 Step-by-Step Guide

### Step 1: Create Vendor
**Page**: `/inventory/vendors`
- Add vendor details (name, contact, GST)
- Save vendor

### Step 2: Create Purchase Order
**Page**: `/inventory/purchase-orders`
- Click "Create PO"
- Select vendor
- Add items (inventory item + optional medicine link)
- Enter quantity and rate
- Submit (Status: Draft)

### Step 3: Approve Purchase Order
**Page**: `/inventory/purchase-orders`
- Find draft PO
- Click "Approve" button
- Status changes to "Approved"

### Step 4: Record Goods Receipt
**Page**: `/inventory/goods-receipt`
- Click "Record GRN"
- Select approved PO
- For each item:
  - Enter received quantity
  - Enter batch number
  - Select expiry date
  - Link medicine (if applicable)
  - Set purchase/selling rates
- Enter invoice details
- Submit

**What Happens**:
- ✅ GRN created
- ✅ Inventory stock increased
- ✅ Medicine batch created (if medicine linked)
- ✅ PO status → "Received"

### Step 5: Verify Stock
**Page**: `/pharmacy`
- Check medicine list
- Verify stock levels updated

### Step 6: Dispense Medicine
**Page**: `/pharmacy/dispense`
- Search patient (UHID/ID)
- Add medicines
- System auto-selects batch
- Complete dispense

**What Happens**:
- ✅ Sale created
- ✅ Batch stock reduced
- ✅ Patient receives medicine

---

## 🔑 Key Points

### Stock Management:
- **GRN increases stock**: `available_quantity += received_qty`
- **Dispense reduces stock**: `available_quantity -= dispensed_qty`
- **Validation**: Cannot dispense more than available

### Batch Selection:
- System auto-selects batch with earliest expiry
- Only active batches with stock > 0
- FIFO (First In, First Out)

### Traceability:
Every medicine batch tracks:
- Which vendor supplied it
- Which PO it came from
- Which GRN recorded it
- Which sales dispensed it

---

## 🛠️ Backend Changes Made

### Controllers Updated:
1. **PurchaseOrderController**:
   - `createPurchaseOrder`: Creates PO with items, calculates totals
   - `approvePurchaseOrder`: Approves draft POs
   - `getAllPurchaseOrders`: Returns POs with items

2. **GoodsReceiptNoteController**:
   - `createGRN`: Creates GRN, updates inventory, creates medicine batches

3. **PharmacySaleDetailController**:
   - `createSaleDetail`: Validates stock, reduces batch quantity

### Models Updated:
1. **MedicineBatch**: Added associations to PO and GRN
2. **GrnDetail**: Added associations to GRN and InventoryItem

### Routes Added:
- `PUT /api/purchase-orders/:id/approve` - Approve PO

---

## 🎨 Frontend Changes Made

### New Services:
1. **PurchaseOrderService.js** - PO operations
2. **GoodsReceiptNoteService.js** - GRN operations
3. **InventoryItemService.js** - Inventory operations

### Pages Updated:
1. **PurchaseOrders.jsx**:
   - Auto-generates PO number
   - Multi-item entry
   - Approve button
   - Links inventory items + medicines

2. **GoodsReceipt.jsx**:
   - Auto-generates GRN number
   - Loads PO items
   - Batch entry with expiry
   - Medicine linking
   - Pricing entry

3. **PharmacyDispense.jsx**:
   - Already working with batch selection
   - Stock validation

---

## 📊 Database Flow

### When GRN is Created:
```sql
-- 1. Create GRN
INSERT INTO goods_receipt_notes (...)

-- 2. Create GRN Details
INSERT INTO grn_details (...)

-- 3. Update Inventory Stock
UPDATE inventory_items 
SET current_stock = current_stock + received_quantity

-- 4. Create Medicine Batch
INSERT INTO medicine_batches (
  medicine_id, batch_number, expiry_date,
  received_quantity, available_quantity,
  vendor_id, po_id, grn_id
)

-- 5. Update PO Status
UPDATE purchase_orders 
SET status = 'Received'
```

### When Medicine is Dispensed:
```sql
-- 1. Create Sale
INSERT INTO pharmacy_sales (...)

-- 2. Create Sale Detail & Reduce Stock
INSERT INTO pharmacy_sale_details (...)
UPDATE medicine_batches 
SET available_quantity = available_quantity - quantity
WHERE batch_id = ?
```

---

## ✅ Testing Checklist

- [ ] Create vendor
- [ ] Create PO with items
- [ ] Approve PO
- [ ] Record GRN
- [ ] Verify inventory stock increased
- [ ] Verify medicine batch created
- [ ] Verify PO status = "Received"
- [ ] Dispense medicine
- [ ] Verify batch stock reduced
- [ ] Try to dispense more than available (should fail)

---

## 🚨 Common Issues & Solutions

### Issue: PO not showing in GRN dropdown
**Solution**: Make sure PO is approved (status = 'Approved')

### Issue: Stock not updating after GRN
**Solution**: Check if items array is properly sent with medicine_id

### Issue: Cannot dispense medicine
**Solution**: 
1. Check if medicine batch exists
2. Check if available_quantity > 0
3. Check if batch is active
4. Check if expiry_date > today

### Issue: Batch not created after GRN
**Solution**: Make sure medicine_id is provided in GRN items

---

## 📞 API Quick Reference

### Create PO:
```javascript
POST /api/purchase-orders
{
  po_number, vendor_id, po_date, expected_delivery_date,
  items: [{ item_id, medicine_id, quantity, rate }],
  created_by, hospital_id
}
```

### Approve PO:
```javascript
PUT /api/purchase-orders/:id/approve
{ approved_by }
```

### Create GRN:
```javascript
POST /api/goods-receipt-notes
{
  grn_number, po_id, vendor_id, received_date,
  invoice_number, invoice_date, received_by, hospital_id,
  items: [{
    item_id, medicine_id, ordered_quantity, received_quantity,
    batch_number, expiry_date, purchase_rate, selling_rate, mrp
  }]
}
```

### Dispense Medicine:
```javascript
POST /api/pharmacy-sales
{ patient_id, sale_date, total_amount, ... }

POST /api/pharmacy-sale-details
{ sale_id, medicine_id, batch_id, quantity, rate, ... }
```

---

## 🎯 Success Criteria

✅ Vendor → PO → GRN → Batch → Dispense flow works end-to-end
✅ Stock increases on GRN
✅ Stock decreases on dispense
✅ Cannot oversell (validation works)
✅ Batch tracking with expiry
✅ Full traceability maintained

---

**Status**: COMPLETE ✅
**Ready for Testing**: YES ✅
