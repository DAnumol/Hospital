# 🚀 INVENTORY SYSTEM - QUICK START GUIDE

## Complete Data Entry Flow

---

## STEP 1: VENDOR (/inventory/vendors)
```
Click "Add Vendor"
├─ Vendor Name: ABC Medical Supplies
├─ Contact Person: John Doe
├─ Phone: 9876543210
├─ Email: abc@medical.com
└─ Address: 123 Main Street
```
**Result**: Vendor created ✅

---

## STEP 2: INVENTORY ITEM (/inventory)
```
Click "Add Item"
├─ Item Name: Surgical Gloves
├─ Category: Medical Supplies
├─ Unit: Box
├─ Rate Per Unit: ₹50        ← IMPORTANT: This auto-fills in PO
├─ Reorder Level: 10
└─ Current Stock: 0           ← Auto-updated by GRN
```
**Result**: Item created with stock = 0 ✅

---

## STEP 3: PURCHASE ORDER (/inventory/purchase-orders)
```
Click "Create PO"
├─ PO Number: PO-1234567890  ← Auto-generated
├─ Vendor: ABC Medical Supplies
├─ Expected Delivery: 2024-02-01
└─ Items:
    ├─ Item: Surgical Gloves
    ├─ Quantity: 100
    ├─ Rate: ₹50              ← Auto-filled from item!
    └─ Amount: ₹5,000         ← Auto-calculated!

Click "Save" → Status: Draft
Click "Approve" → Status: Approved ✅
```
**Result**: PO approved and ready for GRN ✅

---

## STEP 4: GOODS RECEIPT NOTE (/inventory/goods-receipt)
```
Click "Record GRN"
├─ GRN Number: GRN-1234567890  ← Auto-generated
├─ Purchase Order: PO-1234567890 - ABC Medical Supplies
├─ Received Date: 2024-01-25
├─ Invoice Number: INV-001
└─ Items (auto-loaded from PO):
    ├─ Item: Surgical Gloves
    ├─ Ordered: 100
    ├─ Received: 100
    ├─ Batch Number: BATCH-2024-001  ← REQUIRED
    ├─ Expiry Date: 2025-12-31       ← REQUIRED
    ├─ Purchase Rate: ₹50
    ├─ Selling Rate: ₹60
    └─ MRP: ₹65

Click "Save"
```

**Backend Auto-Actions**:
- ✅ Surgical Gloves `current_stock`: 0 → 100
- ✅ Medicine Batch created (if medicine linked)
- ✅ PO Status: Approved → Received

**Result**: Stock is now available! ✅

---

## STEP 5A: STOCK ISSUE (/inventory/issue-return)
```
Tab: "Issue to Department"
├─ Department: Operation Theater
├─ Issue Date: 2024-01-26
├─ Purpose: OT Daily Use
└─ Items:
    ├─ Item: Surgical Gloves
    └─ Quantity: 20

Click "Issue Items"
```

**Backend Auto-Action**:
- ✅ Surgical Gloves `current_stock`: 100 → 80

**Result**: Stock issued to department ✅

---

## STEP 5B: STOCK RETURN (/inventory/issue-return)
```
Tab: "Return from Department"
├─ Department: Operation Theater
├─ Return Date: 2024-01-27
├─ Reason: Excess stock
└─ Items:
    ├─ Item: Surgical Gloves
    └─ Quantity: 5

Click "Return Items"
```

**Backend Auto-Action**:
- ✅ Surgical Gloves `current_stock`: 80 → 85

**Result**: Stock returned to inventory ✅

---

## STEP 6: PHARMACY SALES (/pharmacy/sales)
```
(Only for medicine items)
├─ Patient: Select patient
├─ Medicine: Select medicine
├─ Batch: BATCH-2024-001 (Qty: 100)
├─ Quantity: 10
└─ Amount: Auto-calculated

Click "Save"
```

**Backend Auto-Action**:
- ✅ Batch available_quantity: 100 → 90

**Result**: Medicine dispensed ✅

---

## 📊 STOCK TRACKING EXAMPLE

### Surgical Gloves Stock Movement
```
Initial Stock:           0
  ↓
GRN Received:         +100  → Stock: 100
  ↓
Issue to OT:           -20  → Stock: 80
  ↓
Return from OT:         +5  → Stock: 85
  ↓
Final Stock:            85  ✅
```

**All updates are AUTOMATIC!** You don't manually change stock.

---

## ⚠️ IMPORTANT NOTES

### 1. Rate Per Unit
- **Set in Inventory Item**: This is your standard rate
- **Auto-fills in PO**: Saves time
- **Can override in PO**: If vendor price differs

### 2. Current Stock
- **NEVER manually enter**: System manages automatically
- **Starts at 0**: For new items
- **Updated by**:
  - ✅ GRN (increases)
  - ✅ Stock Issue (decreases)
  - ✅ Stock Return (increases)

### 3. GRN Requirements
- **Must have approved PO**: Can't create GRN without PO
- **Batch & Expiry required**: For all items
- **Medicine linking optional**: Link if item is a medicine

### 4. Stock Issue/Return
- **Validates stock**: Can't issue more than available
- **Department required**: Must select department
- **Purpose/Reason**: Good for tracking

---

## 🔍 VERIFICATION CHECKLIST

After each step, verify:

### After Vendor Creation
- ✅ Vendor appears in vendor list
- ✅ Can select vendor in PO

### After Item Creation
- ✅ Item appears in inventory list
- ✅ Current stock shows 0
- ✅ Can select item in PO

### After PO Creation
- ✅ PO appears in PO list
- ✅ Status shows "Draft"
- ✅ Can approve PO

### After PO Approval
- ✅ Status changes to "Approved"
- ✅ Approve button disappears
- ✅ Can select PO in GRN

### After GRN Creation
- ✅ GRN appears in GRN list
- ✅ Go to inventory → Stock increased! ✅
- ✅ PO status changed to "Received"

### After Stock Issue
- ✅ Go to inventory → Stock decreased! ✅
- ✅ Issue appears in history

### After Stock Return
- ✅ Go to inventory → Stock increased! ✅
- ✅ Return appears in history

---

## 🎯 COMMON WORKFLOWS

### Daily Purchase Workflow
```
1. Create PO for needed items
2. Approve PO
3. When goods arrive → Create GRN
4. Stock automatically updated ✅
```

### Department Issue Workflow
```
1. Department requests items
2. Go to Issue/Return page
3. Issue items to department
4. Stock automatically reduced ✅
```

### Department Return Workflow
```
1. Department returns unused items
2. Go to Issue/Return page
3. Record return
4. Stock automatically increased ✅
```

### Pharmacy Dispensing Workflow
```
1. Patient prescription received
2. Go to Pharmacy Sales
3. Select medicine batch
4. Dispense to patient
5. Batch quantity automatically reduced ✅
```

---

## 🚨 TROUBLESHOOTING

### "Rate not auto-filling in PO"
- ✅ FIXED! Rate now auto-fills from inventory item
- Can still manually change if needed

### "Current stock shows 0"
- ✅ Normal for new items
- Create GRN to add stock

### "Can't issue stock - insufficient quantity"
- Check current stock in inventory
- Create GRN to receive more stock

### "Can't create GRN"
- Ensure PO is approved
- Check all required fields filled

### "Stock not updating"
- Backend automatically updates
- Refresh page to see changes
- Check browser console for errors

---

## 📱 NAVIGATION QUICK LINKS

```
Vendors:          /inventory/vendors
Items:            /inventory
Purchase Orders:  /inventory/purchase-orders
Goods Receipt:    /inventory/goods-receipt
Issue/Return:     /inventory/issue-return
Pharmacy Sales:   /pharmacy/sales
```

---

## ✅ SUCCESS INDICATORS

You'll know everything is working when:

1. ✅ Rate auto-fills when selecting item in PO
2. ✅ Amount auto-calculates in PO
3. ✅ Stock increases after GRN
4. ✅ Stock decreases after Issue
5. ✅ Stock increases after Return
6. ✅ PO status changes to "Received" after GRN
7. ✅ Can't issue more than available stock

**If all above work → System is perfect! 🎉**

---

## 🎓 TRAINING TIPS

### For New Users
1. Start with creating 1 vendor
2. Create 1 inventory item
3. Create 1 PO with 1 item
4. Approve the PO
5. Create GRN for that PO
6. Watch stock increase automatically!
7. Try issuing some stock
8. Watch stock decrease automatically!

### Key Concepts to Understand
- **PO = Order to vendor** (what you want to buy)
- **GRN = Goods received** (what you actually got)
- **Stock Issue = Give to department** (stock goes out)
- **Stock Return = Get back from department** (stock comes in)
- **Current Stock = Automatic** (never manual entry)

---

## 🎉 YOU'RE READY!

Follow the steps in order:
**Vendor → Item → PO → GRN → Issue/Return**

Everything else is automatic! 🚀
