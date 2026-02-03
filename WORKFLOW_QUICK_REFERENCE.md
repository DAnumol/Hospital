# Hospital Management System - Workflow Quick Reference

## Complete System Flow Diagram

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                              VENDOR MANAGEMENT                               │
│                                                                              │
│  Create/Manage Vendors                                                       │
│  ├─ vendor_id                                                                │
│  ├─ vendor_code, vendor_name                                                 │
│  └─ contact_person, mobile, email, gst_number                               │
│                                                                              │
│  Frontend: /inventory/vendors                                                │
│  API: POST/GET/PUT/DELETE /api/vendors                                       │
└─────────────────────────────────────────────────────────────────────────────┘
                                      ↓
┌─────────────────────────────────────────────────────────────────────────────┐
│                         INVENTORY ITEM MASTER                                │
│                                                                              │
│  Create/Manage Inventory Items                                               │
│  ├─ item_id, item_code, item_name                                           │
│  ├─ category_id, unit_of_measure                                            │
│  ├─ current_stock ← AUTO UPDATED                                            │
│  ├─ reorder_level                                                            │
│  └─ rate_per_unit                                                            │
│                                                                              │
│  Stock Increased By: GRN, Stock Return                                       │
│  Stock Decreased By: Stock Issue                                             │
│                                                                              │
│  Frontend: /inventory                                                        │
│  API: POST/GET/PUT/DELETE /api/inventory-items                               │
└─────────────────────────────────────────────────────────────────────────────┘
                                      ↓
┌─────────────────────────────────────────────────────────────────────────────┐
│                         PURCHASE ORDER WORKFLOW                              │
│                                                                              │
│  Step 1: CREATE PURCHASE ORDER (Draft)                                      │
│  ├─ Select vendor_id                                                         │
│  ├─ Add items (item_id, quantity, rate)                                     │
│  ├─ AUTO: Calculate total_amount, gst_amount, net_amount                    │
│  ├─ AUTO: Generate po_number (PO-{timestamp})                               │
│  └─ Status: Draft                                                            │
│                                                                              │
│  Step 2: APPROVE PURCHASE ORDER                                              │
│  ├─ Authorized user approves                                                 │
│  ├─ Status: Draft → Approved                                                 │
│  └─ approved_by: user_id                                                     │
│                                                                              │
│  Step 3: SEND TO VENDOR                                                      │
│  └─ Status: Approved → Sent                                                  │
│                                                                              │
│  Models: PurchaseOrder + PurchaseOrderDetail                                 │
│  Frontend: /inventory/purchase-orders                                        │
│  API: POST/GET/PUT /api/purchase-orders                                      │
│       PUT /api/purchase-orders/:id/approve                                   │
└─────────────────────────────────────────────────────────────────────────────┘
                                      ↓
┌─────────────────────────────────────────────────────────────────────────────┐
│                    GOODS RECEIPT NOTE (GRN) WORKFLOW                         │
│                                                                              │
│  Step 1: CREATE GRN                                                          │
│  ├─ Select po_id (approved/sent PO)                                         │
│  ├─ vendor_id auto-populated from PO                                        │
│  ├─ Enter invoice_number, invoice_date                                      │
│  ├─ For each item:                                                           │
│  │   ├─ Enter received_quantity                                             │
│  │   ├─ Enter batch_number (for medicines)                                  │
│  │   ├─ Enter expiry_date (for medicines)                                   │
│  │   ├─ Enter purchase_rate, selling_rate, mrp                              │
│  │   └─ Link medicine_id (if applicable)                                    │
│  └─ AUTO: Generate grn_number (GRN-{timestamp})                             │
│                                                                              │
│  Step 2: AUTOMATIC ACTIONS (Transaction-Safe)                                │
│  ├─ Create GrnDetail records                                                 │
│  ├─ Update InventoryItem.current_stock += received_quantity                 │
│  ├─ Create MedicineBatch (if medicine_id provided)                          │
│  │   ├─ batch_number, expiry_date                                           │
│  │   ├─ purchase_rate, selling_rate, mrp                                    │
│  │   ├─ received_quantity = available_quantity                              │
│  │   └─ Links: vendor_id, po_id, grn_id                                     │
│  └─ Update PurchaseOrder.status = "Received"                                │
│                                                                              │
│  Models: GoodsReceiptNote + GrnDetail                                        │
│  Frontend: /inventory/goods-receipt                                          │
│  API: POST/GET/PUT/DELETE /api/goods-receipt-notes                           │
└─────────────────────────────────────────────────────────────────────────────┘
                                      ↓
                    ┌─────────────────┴─────────────────┐
                    ↓                                   ↓
┌──────────────────────────────────────┐  ┌────────────────────────────────────┐
│     MEDICINE BATCH MANAGEMENT        │  │    INVENTORY STOCK MOVEMENTS       │
│                                      │  │                                    │
│  Created by: GRN                     │  │  STOCK ISSUE (to departments)      │
│  ├─ medicine_id                      │  │  ├─ Select department_id           │
│  ├─ batch_number, expiry_date        │  │  ├─ Select item_id                 │
│  ├─ purchase_rate, selling_rate, mrp │  │  ├─ Enter quantity                 │
│  ├─ received_quantity                │  │  └─ AUTO: Reduce current_stock     │
│  ├─ available_quantity ← AUTO UPDATED│  │                                    │
│  └─ Traceability:                    │  │  STOCK RETURN (from departments)   │
│      ├─ vendor_id                    │  │  ├─ Select department_id           │
│      ├─ po_id                        │  │  ├─ Select item_id                 │
│      └─ grn_id                       │  │  ├─ Enter quantity                 │
│                                      │  │  └─ AUTO: Increase current_stock   │
│  Used by: Pharmacy Sales             │  │                                    │
│                                      │  │  Models: StockIssue, StockReturn   │
│  Frontend: /pharmacy/medicines       │  │  Frontend: /inventory/issue-return │
│  API: GET /api/medicine-batches      │  │  API: POST/GET /api/stock-issues   │
└──────────────────────────────────────┘  │       POST/GET /api/stock-returns  │
                    ↓                     └────────────────────────────────────┘
┌─────────────────────────────────────────────────────────────────────────────┐
│                        PHARMACY SALES WORKFLOW                               │
│                                                                              │
│  Step 1: CREATE PHARMACY SALE                                                │
│  ├─ Select patient_id (optional)                                            │
│  ├─ Select prescription_id (optional)                                       │
│  ├─ Choose visit_type: OPD, IPD, Walk-in                                    │
│  └─ Enter payment details                                                    │
│                                                                              │
│  Step 2: ADD SALE DETAILS (Transaction-Safe)                                 │
│  For each medicine:                                                          │
│  ├─ Select medicine_id                                                       │
│  ├─ Select batch_id                                                          │
│  ├─ Enter quantity                                                           │
│  ├─ VALIDATE: batch.available_quantity >= quantity                          │
│  ├─ If valid:                                                                │
│  │   ├─ Create PharmacySaleDetail                                           │
│  │   └─ AUTO: Reduce MedicineBatch.available_quantity -= quantity           │
│  └─ If insufficient: Rollback with error                                    │
│                                                                              │
│  Models: PharmacySale + PharmacySaleDetail                                   │
│  Frontend: /pharmacy/sales                                                   │
│  API: POST/GET /api/pharmacy-sales                                           │
│       POST/GET /api/pharmacy-sale-details                                    │
└─────────────────────────────────────────────────────────────────────────────┘
```

---

## Stock Movement Summary

### Inventory Items (current_stock)

```
INCREASE:                          DECREASE:
├─ Goods Receipt Note (GRN)       ├─ Stock Issue
└─ Stock Return                   └─ (Not by Pharmacy Sales)
```

### Medicine Batches (available_quantity)

```
INCREASE:                          DECREASE:
└─ Goods Receipt Note (GRN)       └─ Pharmacy Sales
   (creates new batch)
```

---

## Transaction Safety Matrix

| Operation | Transaction | Auto Update | Rollback on Error |
|-----------|-------------|-------------|-------------------|
| Create GRN | ✓ | Inventory + Medicine Batch | ✓ |
| Pharmacy Sale Detail | ✓ | Medicine Batch | ✓ |
| Stock Issue | ✓ | Inventory | ✓ |
| Stock Return | ✓ | Inventory | ✓ |

---

## Model Relationships

```
Vendor
├─ hasMany → PurchaseOrder
├─ hasMany → GoodsReceiptNote
└─ hasMany → MedicineBatch

PurchaseOrder
├─ belongsTo → Vendor
├─ hasMany → PurchaseOrderDetail
├─ hasMany → GoodsReceiptNote
└─ hasMany → MedicineBatch

GoodsReceiptNote
├─ belongsTo → PurchaseOrder
├─ belongsTo → Vendor
├─ hasMany → GrnDetail
└─ hasMany → MedicineBatch

InventoryItem
├─ hasMany → PurchaseOrderDetail
├─ hasMany → GrnDetail
├─ hasMany → StockIssue
└─ hasMany → StockReturn

Medicine
├─ hasMany → MedicineBatch
└─ hasMany → PharmacySaleDetail

MedicineBatch
├─ belongsTo → Medicine
├─ belongsTo → Vendor
├─ belongsTo → PurchaseOrder
├─ belongsTo → GoodsReceiptNote
└─ hasMany → PharmacySaleDetail

PharmacySale
└─ hasMany → PharmacySaleDetail

PharmacySaleDetail
├─ belongsTo → PharmacySale
├─ belongsTo → Medicine
└─ belongsTo → MedicineBatch

StockIssue
├─ belongsTo → InventoryItem
├─ belongsTo → Department
└─ belongsTo → User

StockReturn
├─ belongsTo → InventoryItem
├─ belongsTo → Department
└─ belongsTo → User
```

---

## Frontend Routes

```
/inventory
├─ /inventory/purchase-orders
├─ /inventory/goods-receipt
├─ /inventory/vendors
└─ /inventory/issue-return

/pharmacy
├─ /pharmacy/sales
└─ /pharmacy/medicines
```

---

## API Endpoints Summary

### Vendors
- POST /api/vendors - Create
- GET /api/vendors - List all
- GET /api/vendors/:id - Get one
- PUT /api/vendors/:id - Update
- DELETE /api/vendors/:id - Delete

### Inventory Items
- POST /api/inventory-items - Create
- GET /api/inventory-items - List all
- GET /api/inventory-items/:id - Get one
- PUT /api/inventory-items/:id - Update
- DELETE /api/inventory-items/:id - Delete

### Purchase Orders
- POST /api/purchase-orders - Create
- GET /api/purchase-orders - List all
- GET /api/purchase-orders/:id - Get one
- PUT /api/purchase-orders/:id - Update
- PUT /api/purchase-orders/:id/approve - Approve
- DELETE /api/purchase-orders/:id - Delete

### Goods Receipt Notes
- POST /api/goods-receipt-notes - Create (auto updates stock)
- GET /api/goods-receipt-notes - List all
- GET /api/goods-receipt-notes/:id - Get one
- PUT /api/goods-receipt-notes/:id - Update
- DELETE /api/goods-receipt-notes/:id - Delete

### Pharmacy Sales
- POST /api/pharmacy-sales - Create
- GET /api/pharmacy-sales - List all
- POST /api/pharmacy-sale-details - Add detail (auto reduces stock)
- GET /api/pharmacy-sale-details - List all

### Stock Issue/Return
- POST /api/stock-issues - Create (auto reduces stock)
- GET /api/stock-issues - List all
- POST /api/stock-returns - Create (auto increases stock)
- GET /api/stock-returns - List all

---

## Validation Rules

### Purchase Order
- ✓ PO number unique
- ✓ Vendor exists
- ✓ Items: quantity > 0, rate > 0

### Goods Receipt Note
- ✓ GRN number unique
- ✓ PO exists and approved/sent
- ✓ Received quantity > 0

### Pharmacy Sales
- ✓ Batch exists
- ✓ Batch has sufficient stock
- ✓ Quantity > 0

### Stock Issue
- ✓ Item exists
- ✓ Item has sufficient stock
- ✓ Quantity > 0

### Stock Return
- ✓ Item exists
- ✓ Quantity > 0

---

## Quick Test Scenario

1. Create Vendor → vendor_id = 1
2. Create Inventory Item → item_id = 1, current_stock = 0
3. Create Medicine → medicine_id = 1
4. Create PO → po_id = 1, status = "Draft"
5. Approve PO → status = "Approved"
6. Create GRN → grn_id = 1
   - Verify: item current_stock = 100
   - Verify: medicine_batch created with available_quantity = 100
   - Verify: PO status = "Received"
7. Create Pharmacy Sale Detail
   - Verify: batch available_quantity = 90 (if sold 10)
8. Create Stock Issue (qty = 20)
   - Verify: item current_stock = 80
9. Create Stock Return (qty = 5)
   - Verify: item current_stock = 85

---

## Key Features

✓ Complete end-to-end workflow
✓ Automatic stock management
✓ Transaction safety (rollback on errors)
✓ Complete traceability (vendor → PO → GRN → batch → sale)
✓ Validation prevents overselling
✓ Audit trail with timestamps
✓ Soft delete support (is_active flag)
✓ Multi-item support in PO and GRN
✓ Batch tracking with expiry dates
✓ Department-wise stock issue/return
