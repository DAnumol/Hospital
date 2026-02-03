# Hospital Management System - Complete Workflow Documentation

## Overview
This document describes the complete end-to-end workflow for inventory, pharmacy, and stock management in the Hospital Management System.

---

## 1. VENDOR MANAGEMENT

### Purpose
Manage suppliers who provide medicines and inventory items to the hospital.

### Model: `Vendor`
- **Primary Key**: `vendor_id`
- **Key Fields**: `vendor_code`, `vendor_name`, `contact_person`, `mobile`, `email`, `gst_number`
- **Associations**:
  - Has many `PurchaseOrder`
  - Has many `GoodsReceiptNote`
  - Has many `MedicineBatch`

### API Endpoints
- `POST /api/vendors` - Create vendor
- `GET /api/vendors` - Get all vendors
- `GET /api/vendors/:id` - Get vendor by ID
- `PUT /api/vendors/:id` - Update vendor
- `DELETE /api/vendors/:id` - Delete vendor

### Frontend Page
- **Path**: `/inventory/vendors`
- **Component**: `HMS/src/pages/inventory/Vendors.jsx`

---

## 2. INVENTORY ITEMS

### Purpose
Master data for all inventory items (medicines, consumables, equipment, etc.)

### Model: `InventoryItem`
- **Primary Key**: `item_id`
- **Key Fields**: `item_code`, `item_name`, `category_id`, `current_stock`, `reorder_level`, `rate_per_unit`
- **Associations**:
  - Belongs to `InventoryCategory`
  - Has many `PurchaseOrderDetail`
  - Has many `GrnDetail`
  - Has many `StockIssue`
  - Has many `StockReturn`

### Stock Management
- **Increased by**: Goods Receipt (GRN), Stock Return
- **Decreased by**: Stock Issue, Pharmacy Sales (for medicine batches)

### API Endpoints
- `POST /api/inventory-items` - Create item
- `GET /api/inventory-items` - Get all items
- `GET /api/inventory-items/:id` - Get item by ID
- `PUT /api/inventory-items/:id` - Update item
- `DELETE /api/inventory-items/:id` - Delete item

### Frontend Page
- **Path**: `/inventory`
- **Component**: `HMS/src/pages/inventory/Inventory.jsx`

---

## 3. PURCHASE ORDER WORKFLOW

### Purpose
Create purchase orders to order items from vendors.

### Models
- **PurchaseOrder**: Header (PO number, vendor, dates, totals, status)
- **PurchaseOrderDetail**: Line items (item, quantity, rate, amount)

### Workflow Steps

#### Step 1: Create Purchase Order (Draft)
1. Select vendor
2. Add multiple items with quantities and rates
3. System auto-calculates: `total_amount`, `gst_amount`, `net_amount`
4. PO number auto-generated: `PO-{timestamp}`
5. Status: `Draft`

#### Step 2: Approve Purchase Order
1. Authorized user approves PO
2. Status changes: `Draft` → `Approved`
3. `approved_by` field updated with user ID

#### Step 3: Send to Vendor
1. Status changes: `Approved` → `Sent`
2. PO sent to vendor (external process)

### Model: `PurchaseOrder`
- **Primary Key**: `po_id`
- **Key Fields**: `po_number`, `vendor_id`, `po_date`, `status`, `total_amount`, `gst_amount`, `net_amount`
- **Status Values**: `Draft`, `Approved`, `Sent`, `Received`, `Cancelled`
- **Associations**:
  - Belongs to `Vendor`
  - Has many `PurchaseOrderDetail`
  - Has many `GoodsReceiptNote`
  - Has many `MedicineBatch`

### API Endpoints
- `POST /api/purchase-orders` - Create PO
- `GET /api/purchase-orders` - Get all POs
- `GET /api/purchase-orders/:id` - Get PO by ID
- `PUT /api/purchase-orders/:id` - Update PO
- `PUT /api/purchase-orders/:id/approve` - Approve PO
- `DELETE /api/purchase-orders/:id` - Delete PO

### Frontend Page
- **Path**: `/inventory/purchase-orders`
- **Component**: `HMS/src/pages/inventory/PurchaseOrders.jsx`

---

## 4. GOODS RECEIPT NOTE (GRN) WORKFLOW

### Purpose
Record receipt of goods from vendor and update inventory/medicine stocks.

### Models
- **GoodsReceiptNote**: Header (GRN number, PO, vendor, dates)
- **GrnDetail**: Line items (item, ordered qty, received qty, batch, expiry)

### Workflow Steps

#### Step 1: Create GRN
1. Select approved/sent Purchase Order
2. Vendor and PO details auto-populated
3. Enter invoice number and date
4. For each item:
   - Enter received quantity
   - Enter batch number (for medicines)
   - Enter expiry date (for medicines)
   - Enter pricing (purchase rate, selling rate, MRP)
   - Link to medicine (if applicable)

#### Step 2: Automatic Stock Updates (Transaction-Safe)
When GRN is created, system automatically:

1. **Creates GRN Details**
   - Records ordered vs received quantities
   - Stores batch and expiry information

2. **Updates Inventory Stock**
   - `InventoryItem.current_stock += received_quantity`

3. **Creates Medicine Batches** (if medicine_id provided)
   - Creates new `MedicineBatch` record
   - Fields: `batch_number`, `expiry_date`, `purchase_rate`, `selling_rate`, `mrp`
   - `received_quantity` = `available_quantity` (initially)
   - Links to: `vendor_id`, `po_id`, `grn_id`

4. **Updates PO Status**
   - `PurchaseOrder.status` changes to `Received`

### Model: `GoodsReceiptNote`
- **Primary Key**: `grn_id`
- **Key Fields**: `grn_number`, `po_id`, `vendor_id`, `received_date`, `invoice_number`
- **Associations**:
  - Belongs to `PurchaseOrder`
  - Belongs to `Vendor`
  - Has many `GrnDetail`
  - Has many `MedicineBatch`

### API Endpoints
- `POST /api/goods-receipt-notes` - Create GRN (with auto stock update)
- `GET /api/goods-receipt-notes` - Get all GRNs
- `GET /api/goods-receipt-notes/:id` - Get GRN by ID
- `PUT /api/goods-receipt-notes/:id` - Update GRN
- `DELETE /api/goods-receipt-notes/:id` - Delete GRN

### Frontend Page
- **Path**: `/inventory/goods-receipt`
- **Component**: `HMS/src/pages/inventory/GoodsReceipt.jsx`

---

## 5. MEDICINE BATCH MANAGEMENT

### Purpose
Track medicine batches with batch numbers, expiry dates, and stock levels.

### Model: `MedicineBatch`
- **Primary Key**: `batch_id`
- **Key Fields**: 
  - `medicine_id`, `batch_number`, `expiry_date`
  - `purchase_rate`, `selling_rate`, `mrp`
  - `received_quantity`, `available_quantity`
  - `vendor_id`, `po_id`, `grn_id` (traceability)
- **Associations**:
  - Belongs to `Medicine`
  - Belongs to `Vendor`
  - Belongs to `PurchaseOrder`
  - Belongs to `GoodsReceiptNote`
  - Has many `PharmacySaleDetail`

### Stock Management
- **Created by**: Goods Receipt Note (GRN)
- **Decreased by**: Pharmacy Sales
- **Traceability**: Links to vendor, PO, and GRN for complete audit trail

---

## 6. PHARMACY SALES WORKFLOW

### Purpose
Dispense medicines to patients and automatically reduce stock.

### Models
- **PharmacySale**: Header (patient, prescription, totals, payment)
- **PharmacySaleDetail**: Line items (medicine, batch, quantity, rate)

### Workflow Steps

#### Step 1: Create Pharmacy Sale
1. Select patient (optional)
2. Select prescription (optional)
3. Choose visit type: OPD, IPD, or Walk-in

#### Step 2: Add Sale Details (Transaction-Safe)
For each medicine:
1. Select medicine
2. Select batch (with available quantity check)
3. Enter quantity
4. System validates: `batch.available_quantity >= quantity`
5. If valid:
   - Creates `PharmacySaleDetail`
   - **Automatically reduces**: `MedicineBatch.available_quantity -= quantity`
6. If insufficient stock: Transaction rolls back with error

### Model: `PharmacySale`
- **Primary Key**: `sale_id`
- **Key Fields**: `patient_id`, `prescription_id`, `sale_date`, `total_amount`, `net_amount`, `payment_mode`
- **Associations**:
  - Belongs to `Patient`
  - Belongs to `OpdPrescription`
  - Has many `PharmacySaleDetail`

### Model: `PharmacySaleDetail`
- **Primary Key**: `sale_detail_id`
- **Key Fields**: `sale_id`, `medicine_id`, `batch_id`, `quantity`, `rate`, `amount`
- **Associations**:
  - Belongs to `PharmacySale`
  - Belongs to `Medicine`
  - Belongs to `MedicineBatch`

### API Endpoints
- `POST /api/pharmacy-sales` - Create sale
- `POST /api/pharmacy-sale-details` - Add sale detail (with auto stock reduction)
- `GET /api/pharmacy-sales` - Get all sales
- `GET /api/pharmacy-sale-details` - Get sale details

### Frontend Pages
- **Path**: `/pharmacy/sales`
- **Component**: `HMS/src/pages/pharmacy/PharmacySales.jsx`

---

## 7. STOCK ISSUE WORKFLOW

### Purpose
Issue inventory items to departments (e.g., OT, wards, labs).

### Model: `StockIssue`
- **Primary Key**: `issue_id`
- **Key Fields**: `issue_date`, `department_id`, `item_id`, `quantity`, `purpose`, `issued_by`
- **Associations**:
  - Belongs to `Department`
  - Belongs to `InventoryItem`
  - Belongs to `User` (issued_by)

### Workflow Steps (Transaction-Safe)

1. Select department
2. Select inventory item
3. Enter quantity
4. System validates: `InventoryItem.current_stock >= quantity`
5. If valid:
   - Creates `StockIssue` record
   - **Automatically reduces**: `InventoryItem.current_stock -= quantity`
6. If insufficient stock: Transaction rolls back with error

### API Endpoints
- `POST /api/stock-issues` - Create stock issue (with auto stock reduction)
- `GET /api/stock-issues` - Get all stock issues
- `GET /api/stock-issues/:id` - Get stock issue by ID
- `PUT /api/stock-issues/:id` - Update stock issue
- `DELETE /api/stock-issues/:id` - Delete stock issue

### Frontend Page
- **Path**: `/inventory/issue-return`
- **Component**: `HMS/src/pages/inventory/InventoryIssueReturn.jsx`

---

## 8. STOCK RETURN WORKFLOW

### Purpose
Return inventory items from departments back to main inventory.

### Model: `StockReturn`
- **Primary Key**: `return_id`
- **Key Fields**: `return_date`, `department_id`, `item_id`, `quantity`, `reason`, `returned_by`
- **Associations**:
  - Belongs to `Department`
  - Belongs to `InventoryItem`
  - Belongs to `User` (returned_by)

### Workflow Steps (Transaction-Safe)

1. Select department
2. Select inventory item
3. Enter quantity
4. Enter reason for return
5. System:
   - Creates `StockReturn` record
   - **Automatically increases**: `InventoryItem.current_stock += quantity`

### API Endpoints
- `POST /api/stock-returns` - Create stock return (with auto stock increase)
- `GET /api/stock-returns` - Get all stock returns
- `GET /api/stock-returns/:id` - Get stock return by ID
- `PUT /api/stock-returns/:id` - Update stock return
- `DELETE /api/stock-returns/:id` - Delete stock return

### Frontend Page
- **Path**: `/inventory/issue-return`
- **Component**: `HMS/src/pages/inventory/InventoryIssueReturn.jsx`

---

## COMPLETE WORKFLOW DIAGRAM

```
┌─────────────────────────────────────────────────────────────────────┐
│                         VENDOR MANAGEMENT                            │
│  Create/Manage Vendors → vendor_id used in PO, GRN, Medicine Batch  │
└─────────────────────────────────────────────────────────────────────┘
                                    ↓
┌─────────────────────────────────────────────────────────────────────┐
│                      INVENTORY ITEM MASTER                           │
│  Create/Manage Items → item_id used in PO, GRN, Stock Issue/Return  │
│  Tracks: current_stock, reorder_level, rate_per_unit                │
└─────────────────────────────────────────────────────────────────────┘
                                    ↓
┌─────────────────────────────────────────────────────────────────────┐
│                    PURCHASE ORDER (PO) CREATION                      │
│  1. Create PO (Draft) → Select vendor, add items                    │
│  2. Approve PO → Status: Draft → Approved                           │
│  3. Send to Vendor → Status: Approved → Sent                        │
└─────────────────────────────────────────────────────────────────────┘
                                    ↓
┌─────────────────────────────────────────────────────────────────────┐
│              GOODS RECEIPT NOTE (GRN) - STOCK IN                     │
│  1. Create GRN → Link to PO, enter received quantities              │
│  2. AUTO: Update InventoryItem.current_stock (+)                    │
│  3. AUTO: Create MedicineBatch (if medicine)                        │
│  4. AUTO: Update PO status → Received                               │
└─────────────────────────────────────────────────────────────────────┘
                                    ↓
                    ┌───────────────┴───────────────┐
                    ↓                               ↓
┌──────────────────────────────────┐  ┌────────────────────────────────┐
│     STOCK ISSUE - STOCK OUT      │  │  PHARMACY SALES - STOCK OUT    │
│  1. Issue to Department          │  │  1. Dispense to Patient        │
│  2. AUTO: Reduce current_stock   │  │  2. AUTO: Reduce batch qty     │
└──────────────────────────────────┘  └────────────────────────────────┘
                    ↓
┌──────────────────────────────────┐
│    STOCK RETURN - STOCK IN       │
│  1. Return from Department       │
│  2. AUTO: Increase current_stock │
└──────────────────────────────────┘
```

---

## STOCK TRACKING SUMMARY

### Inventory Items (current_stock)
- **Increased by**:
  - Goods Receipt Note (GRN)
  - Stock Return
- **Decreased by**:
  - Stock Issue

### Medicine Batches (available_quantity)
- **Increased by**:
  - Goods Receipt Note (GRN) - creates new batch
- **Decreased by**:
  - Pharmacy Sales

---

## TRANSACTION SAFETY

All critical operations are wrapped in database transactions:

1. **GRN Creation**: Creates GRN + GRN Details + Updates Inventory + Creates Medicine Batches + Updates PO Status
2. **Pharmacy Sale Detail**: Creates Sale Detail + Reduces Medicine Batch Quantity
3. **Stock Issue**: Creates Stock Issue + Reduces Inventory Stock
4. **Stock Return**: Creates Stock Return + Increases Inventory Stock

If any step fails, entire transaction rolls back automatically.

---

## TRACEABILITY

### Medicine Batch Traceability
Every medicine batch tracks:
- `vendor_id` - Which vendor supplied it
- `po_id` - Which purchase order it came from
- `grn_id` - Which goods receipt note recorded it
- `batch_number` - Manufacturer's batch number
- `expiry_date` - Expiry date

### Audit Trail
All models have:
- `createdAt` - When record was created
- `updatedAt` - When record was last modified
- `is_active` - Soft delete flag

---

## FRONTEND NAVIGATION

### Main Inventory Page
- **Path**: `/inventory`
- **Quick Access Buttons**:
  - Purchase Orders → `/inventory/purchase-orders`
  - Goods Receipt → `/inventory/goods-receipt`
  - Vendors → `/inventory/vendors`

### All Inventory Routes
- `/inventory` - Inventory items list
- `/inventory/purchase-orders` - Purchase orders
- `/inventory/goods-receipt` - Goods receipt notes
- `/inventory/vendors` - Vendor management
- `/inventory/issue-return` - Stock issue and return

### Pharmacy Routes
- `/pharmacy/sales` - Pharmacy sales
- `/pharmacy/medicines` - Medicine master

---

## API SERVICES (Frontend)

All services located in `HMS/src/services/`:

- `inventoryItemService.js` - Inventory items CRUD
- `inventoryCategoryService.js` - Inventory categories
- `vendorService.js` - Vendor management
- `purchaseOrderService.js` - Purchase orders + approve
- `goodsReceiptNoteService.js` - GRN operations
- `pharmacySaleService.js` - Pharmacy sales
- `pharmacySaleDetailService.js` - Sale details
- `medicineBatchService.js` - Medicine batches
- `stockIssueService.js` - Stock issues
- `stockReturnService.js` - Stock returns

---

## VALIDATION RULES

### Purchase Order
- PO number must be unique
- Vendor must exist
- Items must have quantity > 0 and rate > 0

### Goods Receipt Note
- GRN number must be unique
- PO must exist and be approved/sent
- Received quantity must be > 0

### Pharmacy Sales
- Batch must have sufficient available_quantity
- Quantity must be > 0

### Stock Issue
- Inventory item must have sufficient current_stock
- Quantity must be > 0

### Stock Return
- Quantity must be > 0
- Item must exist

---

## DATABASE MODELS SUMMARY

| Model | Primary Key | Key Relationships |
|-------|-------------|-------------------|
| Vendor | vendor_id | → PurchaseOrder, GoodsReceiptNote, MedicineBatch |
| InventoryItem | item_id | → PurchaseOrderDetail, GrnDetail, StockIssue, StockReturn |
| PurchaseOrder | po_id | → PurchaseOrderDetail, GoodsReceiptNote, MedicineBatch |
| PurchaseOrderDetail | po_detail_id | → PurchaseOrder, InventoryItem |
| GoodsReceiptNote | grn_id | → PurchaseOrder, Vendor, GrnDetail, MedicineBatch |
| GrnDetail | grn_detail_id | → GoodsReceiptNote, InventoryItem |
| Medicine | medicine_id | → MedicineBatch, PharmacySaleDetail |
| MedicineBatch | batch_id | → Medicine, Vendor, PurchaseOrder, GoodsReceiptNote, PharmacySaleDetail |
| PharmacySale | sale_id | → PharmacySaleDetail, Patient, Prescription |
| PharmacySaleDetail | sale_detail_id | → PharmacySale, Medicine, MedicineBatch |
| StockIssue | issue_id | → InventoryItem, Department, User |
| StockReturn | return_id | → InventoryItem, Department, User |

---

## CONCLUSION

The system provides a complete, integrated workflow from vendor management through purchase orders, goods receipt, inventory management, pharmacy dispensing, and stock issue/return. All stock movements are automatically tracked with transaction safety and complete traceability.
