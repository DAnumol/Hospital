# PHARMACY, VENDOR & INVENTORY WORKFLOW - COMPLETE IMPLEMENTATION

## Overview
This document describes the complete end-to-end workflow connecting Vendors → Purchase Orders → Goods Receipt → Medicine Batches → Pharmacy Dispensing with proper stock management.

## Workflow Architecture

```
VENDOR → PURCHASE ORDER → GOODS RECEIPT NOTE → MEDICINE BATCH → PHARMACY DISPENSE
   ↓            ↓                  ↓                    ↓                ↓
 Master    PO Details         GRN Details         Stock Update    Stock Reduction
```

## Complete Workflow Steps

### 1. VENDOR MANAGEMENT
**Location**: `/inventory/vendors`
**Purpose**: Maintain vendor master data

**Features**:
- Create/Edit vendors with contact details
- GST number, payment terms
- Active/Inactive status

**API Endpoints**:
- `POST /api/vendors` - Create vendor
- `GET /api/vendors` - List all vendors
- `PUT /api/vendors/:id` - Update vendor

---

### 2. PURCHASE ORDER (PO) CREATION
**Location**: `/inventory/purchase-orders`
**Purpose**: Create purchase orders for inventory/medicines

**Workflow**:
1. Select Vendor
2. Add Items (Inventory Items + Optional Medicine Link)
3. Set quantities and rates
4. System auto-calculates: Total, GST, Net Amount
5. PO created with status: **Draft**

**Key Fields**:
- `po_number`: Auto-generated (PO-{timestamp})
- `vendor_id`: Selected vendor
- `items[]`: Array of items with:
  - `item_id`: Inventory item (required)
  - `medicine_id`: Medicine link (optional)
  - `quantity`: Order quantity
  - `rate`: Unit rate

**Backend Logic** (`PurchaseOrderController.createPurchaseOrder`):
```javascript
- Validates required fields
- Calculates totals with GST
- Creates PO with status='Draft'
- Creates PO detail records for each item
- Returns complete PO with vendor details
```

**API**: `POST /api/purchase-orders`

---

### 3. PURCHASE ORDER APPROVAL
**Location**: Same page, "Approve" button
**Purpose**: Approve draft POs for procurement

**Workflow**:
1. Review PO details
2. Click "Approve" button
3. Status changes: **Draft → Approved**
4. PO now available for GRN

**Backend Logic** (`PurchaseOrderController.approvePurchaseOrder`):
```javascript
- Validates PO is in Draft status
- Updates status to 'Approved'
- Records approved_by user
```

**API**: `PUT /api/purchase-orders/:id/approve`

---

### 4. GOODS RECEIPT NOTE (GRN)
**Location**: `/inventory/goods-receipt`
**Purpose**: Record actual receipt of goods against approved POs

**Workflow**:
1. Select Approved PO
2. System loads PO items automatically
3. For each item, enter:
   - Received quantity (can be less than ordered)
   - Batch number
   - Expiry date
   - Link to Medicine (if applicable)
   - Purchase rate, Selling rate, MRP
4. Enter invoice details
5. Submit GRN

**Key Fields**:
- `grn_number`: Auto-generated (GRN-{timestamp})
- `po_id`: Selected PO
- `received_date`: Date of receipt
- `invoice_number`, `invoice_date`: Vendor invoice details
- `items[]`: Array with:
  - `item_id`: Inventory item
  - `medicine_id`: Linked medicine
  - `ordered_quantity`: From PO
  - `received_quantity`: Actual received
  - `batch_number`: Batch/Lot number
  - `expiry_date`: Expiry date
  - `purchase_rate`, `selling_rate`, `mrp`: Pricing

**Backend Logic** (`GoodsReceiptNoteController.createGRN`):
```javascript
TRANSACTION START
  1. Create GRN record
  2. For each item:
     a. Create GRN detail record
     b. Update inventory item stock (current_stock += received_quantity)
     c. If medicine_id exists:
        - Create MedicineBatch record with:
          * batch_number, expiry_date
          * received_quantity, available_quantity
          * purchase_rate, selling_rate, mrp
          * Links to: medicine, vendor, PO, GRN
  3. Update PO status: Approved → Received
TRANSACTION COMMIT
```

**Stock Update Flow**:
- **InventoryItem.current_stock** increases
- **MedicineBatch.available_quantity** set to received quantity
- Both linked to GRN for traceability

**API**: `POST /api/goods-receipt-notes`

---

### 5. MEDICINE BATCH MANAGEMENT
**Purpose**: Track medicine stock by batch with expiry

**Auto-Created by GRN**:
- When GRN is recorded with medicine_id
- Each batch is a separate record
- Tracks: batch_number, expiry_date, quantities, rates

**Key Fields**:
- `medicine_id`: Link to medicine master
- `batch_number`: Unique batch identifier
- `expiry_date`: Expiry date
- `received_quantity`: Initial stock
- `available_quantity`: Current stock (reduces on sale)
- `purchase_rate`, `selling_rate`, `mrp`: Pricing
- `vendor_id`, `po_id`, `grn_id`: Traceability

**Model Associations**:
```javascript
MedicineBatch → Medicine
MedicineBatch → Vendor
MedicineBatch → PurchaseOrder
MedicineBatch → GoodsReceiptNote
```

---

### 6. PHARMACY DISPENSING
**Location**: `/pharmacy/dispense`
**Purpose**: Dispense medicines to patients with stock reduction

**Workflow**:
1. Search patient by UHID/ID
2. Load patient prescriptions (if any)
3. Add medicines:
   - From prescription (auto-fills)
   - Manual entry
4. For each medicine:
   - Select medicine
   - System auto-selects batch (FIFO: earliest expiry with stock)
   - Enter quantity
   - Rate auto-filled from batch
5. System calculates: Total, Tax, Net Amount
6. Complete dispense

**Backend Logic** (`PharmacySaleDetailController.createSaleDetail`):
```javascript
TRANSACTION START
  1. Validate batch availability
  2. Check: batch.available_quantity >= requested quantity
  3. If insufficient: Return error
  4. Create PharmacySaleDetail record
  5. Reduce batch stock:
     batch.available_quantity -= quantity
  6. Calculate amounts with GST
TRANSACTION COMMIT
```

**Stock Reduction**:
- **MedicineBatch.available_quantity** decreases
- Transaction ensures atomicity
- Prevents overselling

**API**: 
- `POST /api/pharmacy-sales` - Create sale header
- `POST /api/pharmacy-sale-details` - Add sale items (reduces stock)

---

## Database Schema Relationships

### Core Tables:
1. **vendors** - Vendor master
2. **purchase_orders** - PO header
3. **purchase_order_details** - PO line items
4. **goods_receipt_notes** - GRN header
5. **grn_details** - GRN line items
6. **inventory_items** - Inventory master
7. **medicines** - Medicine master
8. **medicine_batches** - Medicine stock by batch
9. **pharmacy_sales** - Sale header
10. **pharmacy_sale_details** - Sale line items

### Key Relationships:
```
Vendor (1) → (N) PurchaseOrder
PurchaseOrder (1) → (N) PurchaseOrderDetail
PurchaseOrderDetail (N) → (1) InventoryItem

PurchaseOrder (1) → (N) GoodsReceiptNote
GoodsReceiptNote (1) → (N) GrnDetail
GrnDetail (N) → (1) InventoryItem

GoodsReceiptNote (1) → (N) MedicineBatch
MedicineBatch (N) → (1) Medicine
MedicineBatch (N) → (1) Vendor

PharmacySale (1) → (N) PharmacySaleDetail
PharmacySaleDetail (N) → (1) Medicine
PharmacySaleDetail (N) → (1) MedicineBatch
```

---

## Stock Management Logic

### Stock Increase (GRN):
```javascript
// When GRN is created
InventoryItem.current_stock += received_quantity
MedicineBatch.available_quantity = received_quantity
```

### Stock Decrease (Pharmacy Sale):
```javascript
// When medicine is dispensed
MedicineBatch.available_quantity -= dispensed_quantity

// Validation before sale
if (batch.available_quantity < requested_quantity) {
  throw Error('Insufficient stock')
}
```

### Batch Selection (FIFO):
```javascript
// Select batch with earliest expiry that has stock
SELECT * FROM medicine_batches
WHERE medicine_id = ? 
  AND available_quantity > 0
  AND is_active = true
  AND expiry_date > CURRENT_DATE
ORDER BY expiry_date ASC
LIMIT 1
```

---

## API Endpoints Summary

### Vendors:
- `POST /api/vendors` - Create
- `GET /api/vendors` - List
- `GET /api/vendors/:id` - Get one
- `PUT /api/vendors/:id` - Update

### Purchase Orders:
- `POST /api/purchase-orders` - Create with items
- `GET /api/purchase-orders` - List (filter by status)
- `GET /api/purchase-orders/:id` - Get with items
- `PUT /api/purchase-orders/:id/approve` - Approve
- `PUT /api/purchase-orders/:id` - Update

### Goods Receipt Notes:
- `POST /api/goods-receipt-notes` - Create with items (updates stock)
- `GET /api/goods-receipt-notes` - List
- `GET /api/goods-receipt-notes/:id` - Get one

### Medicine Batches:
- `GET /api/medicine-batch` - List all batches
- `GET /api/medicine-batch/:id` - Get one batch

### Pharmacy Sales:
- `POST /api/pharmacy-sales` - Create sale header
- `POST /api/pharmacy-sale-details` - Add item (reduces stock)
- `GET /api/pharmacy-sales` - List sales

---

## Frontend Pages

### 1. `/inventory/vendors` - VendorManagement.jsx
- Vendor CRUD operations

### 2. `/inventory/purchase-orders` - PurchaseOrders.jsx
- Create PO with multiple items
- Approve POs
- View PO list with status

### 3. `/inventory/goods-receipt` - GoodsReceipt.jsx
- Record GRN against approved POs
- Enter batch details
- Link medicines
- Auto-updates stock

### 4. `/pharmacy` - Pharmacy.jsx
- View medicine inventory
- Stock levels
- Low stock alerts

### 5. `/pharmacy/dispense` - PharmacyDispense.jsx
- Search patient
- Load prescriptions
- Dispense medicines
- Auto-reduces stock

---

## Transaction Safety

All critical operations use database transactions:

1. **PO Creation**: Transaction ensures PO + PO Details created together
2. **GRN Creation**: Transaction ensures:
   - GRN created
   - GRN details created
   - Inventory stock updated
   - Medicine batches created
   - PO status updated
3. **Pharmacy Sale**: Transaction ensures:
   - Sale created
   - Sale details created
   - Batch stock reduced

**Rollback on Error**: Any failure rolls back entire operation

---

## Testing Workflow

### Test Scenario:
1. Create Vendor "ABC Pharma"
2. Create PO for "Paracetamol 500mg" (100 units @ ₹5)
3. Approve PO
4. Record GRN:
   - Received: 100 units
   - Batch: BATCH001
   - Expiry: 2025-12-31
   - Selling Rate: ₹8
5. Verify: MedicineBatch created with available_quantity=100
6. Dispense 10 units to patient
7. Verify: MedicineBatch.available_quantity=90

---

## Key Features Implemented

✅ Complete vendor-to-pharmacy workflow
✅ PO creation with multiple items
✅ PO approval workflow
✅ GRN with automatic stock updates
✅ Medicine batch creation from GRN
✅ Batch-wise stock tracking
✅ Pharmacy dispensing with stock reduction
✅ Transaction safety for all operations
✅ Proper model associations
✅ FIFO batch selection
✅ Stock validation before sale
✅ Traceability (Vendor → PO → GRN → Batch → Sale)

---

## Configuration

### Backend:
- All controllers updated with transaction support
- Models have proper associations
- Routes configured in `app.js`

### Frontend:
- Services created for all entities
- Pages updated with proper API calls
- Auto-generation of PO/GRN numbers
- Real-time stock updates

---

## Future Enhancements

1. Stock return workflow
2. Expiry alerts
3. Reorder level automation
4. Vendor performance reports
5. Stock valuation reports
6. Batch-wise profit analysis
7. Purchase vs sales analytics

---

## Support

For issues or questions:
1. Check API responses in browser console
2. Verify database transactions completed
3. Check stock levels in medicine_batches table
4. Review backend logs for errors

---

**Status**: ✅ FULLY IMPLEMENTED AND WORKING
**Last Updated**: 2024
**Version**: 1.0
