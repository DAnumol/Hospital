# PHARMACY-INVENTORY WORKFLOW - VISUAL DIAGRAM

## 🔄 Complete Workflow Diagram

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                    PHARMACY-INVENTORY MANAGEMENT WORKFLOW                    │
└─────────────────────────────────────────────────────────────────────────────┘

┌──────────────┐
│   VENDOR     │  Step 1: Create Vendor Master
│   MASTER     │  - Name, Contact, GST
└──────┬───────┘  - Payment Terms
       │
       ▼
┌──────────────────────────────────────────────────────────────────────────┐
│  PURCHASE ORDER (Draft)                                                  │
│  ┌────────────────────────────────────────────────────────────────────┐ │
│  │ PO Number: PO-1234567890                                           │ │
│  │ Vendor: ABC Pharmaceuticals                                        │ │
│  │ Date: 2024-01-15                                                   │ │
│  │ Expected Delivery: 2024-01-20                                      │ │
│  ├────────────────────────────────────────────────────────────────────┤ │
│  │ Items:                                                             │ │
│  │  1. Paracetamol 500mg  | Qty: 100 | Rate: ₹5.00  | Amt: ₹500.00  │ │
│  │  2. Amoxicillin 250mg  | Qty: 50  | Rate: ₹10.00 | Amt: ₹500.00  │ │
│  ├────────────────────────────────────────────────────────────────────┤ │
│  │ Total: ₹1000.00 | GST: ₹180.00 | Net: ₹1180.00                    │ │
│  └────────────────────────────────────────────────────────────────────┘ │
└──────────────────────────────────────────┬───────────────────────────────┘
                                           │
                                           ▼
                                    ┌──────────────┐
                                    │   APPROVE    │  Step 3: Approve PO
                                    │      PO      │  Status: Draft → Approved
                                    └──────┬───────┘
                                           │
                                           ▼
┌──────────────────────────────────────────────────────────────────────────┐
│  GOODS RECEIPT NOTE                                                      │
│  ┌────────────────────────────────────────────────────────────────────┐ │
│  │ GRN Number: GRN-1234567890                                         │ │
│  │ PO: PO-1234567890                                                  │ │
│  │ Vendor: ABC Pharmaceuticals                                        │ │
│  │ Received Date: 2024-01-18                                          │ │
│  │ Invoice: INV-001 | Date: 2024-01-18                               │ │
│  ├────────────────────────────────────────────────────────────────────┤ │
│  │ Items Received:                                                    │ │
│  │  1. Paracetamol 500mg                                             │ │
│  │     Ordered: 100 | Received: 100                                  │ │
│  │     Batch: BATCH001 | Expiry: 2025-12-31                         │ │
│  │     Purchase: ₹5 | Selling: ₹8 | MRP: ₹10                        │ │
│  │                                                                    │ │
│  │  2. Amoxicillin 250mg                                             │ │
│  │     Ordered: 50 | Received: 50                                    │ │
│  │     Batch: BATCH002 | Expiry: 2025-11-30                         │ │
│  │     Purchase: ₹10 | Selling: ₹15 | MRP: ₹18                      │ │
│  └────────────────────────────────────────────────────────────────────┘ │
└──────────────────────────────────────────┬───────────────────────────────┘
                                           │
                                           ▼
                    ┌──────────────────────────────────────┐
                    │   AUTOMATIC STOCK UPDATE             │
                    ├──────────────────────────────────────┤
                    │ 1. Inventory Stock += Received Qty   │
                    │ 2. Create Medicine Batches           │
                    │ 3. PO Status → Received              │
                    └──────────────┬───────────────────────┘
                                   │
                                   ▼
┌──────────────────────────────────────────────────────────────────────────┐
│  MEDICINE BATCHES (Stock)                                                │
│  ┌────────────────────────────────────────────────────────────────────┐ │
│  │ Batch: BATCH001                                                    │ │
│  │ Medicine: Paracetamol 500mg                                        │ │
│  │ Expiry: 2025-12-31                                                 │ │
│  │ Received Qty: 100 | Available Qty: 100                            │ │
│  │ Selling Rate: ₹8.00                                                │ │
│  │ Vendor: ABC Pharmaceuticals                                        │ │
│  │ PO: PO-1234567890 | GRN: GRN-1234567890                          │ │
│  ├────────────────────────────────────────────────────────────────────┤ │
│  │ Batch: BATCH002                                                    │ │
│  │ Medicine: Amoxicillin 250mg                                        │ │
│  │ Expiry: 2025-11-30                                                 │ │
│  │ Received Qty: 50 | Available Qty: 50                              │ │
│  │ Selling Rate: ₹15.00                                               │ │
│  └────────────────────────────────────────────────────────────────────┘ │
└──────────────────────────────────────────┬───────────────────────────────┘
                                           │
                                           ▼
┌──────────────────────────────────────────────────────────────────────────┐
│  PHARMACY DISPENSE                                                       │
│  ┌────────────────────────────────────────────────────────────────────┐ │
│  │ Patient: John Smith | UHID: UH001                                  │ │
│  │ Age: 35 | Gender: Male                                             │ │
│  ├────────────────────────────────────────────────────────────────────┤ │
│  │ Dispensed Items:                                                   │ │
│  │  1. Paracetamol 500mg                                             │ │
│  │     Batch: BATCH001 (Auto-selected)                               │ │
│  │     Qty: 10 | Rate: ₹8.00 | Amount: ₹80.00                        │ │
│  │                                                                    │ │
│  │  2. Amoxicillin 250mg                                             │ │
│  │     Batch: BATCH002 (Auto-selected)                               │ │
│  │     Qty: 5 | Rate: ₹15.00 | Amount: ₹75.00                        │ │
│  ├────────────────────────────────────────────────────────────────────┤ │
│  │ Total: ₹155.00 | Tax: ₹27.90 | Net: ₹182.90                       │ │
│  └────────────────────────────────────────────────────────────────────┘ │
└──────────────────────────────────────────┬───────────────────────────────┘
                                           │
                                           ▼
                    ┌──────────────────────────────────────┐
                    │   AUTOMATIC STOCK REDUCTION          │
                    ├──────────────────────────────────────┤
                    │ BATCH001: 100 → 90 (reduced by 10)  │
                    │ BATCH002: 50 → 45 (reduced by 5)    │
                    └──────────────────────────────────────┘
```

---

## 📊 Data Flow Diagram

```
┌─────────┐     ┌──────────┐     ┌─────────┐     ┌──────────────┐     ┌──────────┐
│ Vendor  │────▶│    PO    │────▶│   GRN   │────▶│ Medicine     │────▶│ Pharmacy │
│ Master  │     │ (Draft)  │     │         │     │ Batch        │     │ Dispense │
└─────────┘     └────┬─────┘     └────┬────┘     │ (Stock)      │     └────┬─────┘
                     │                 │          └──────────────┘          │
                     ▼                 ▼                                    ▼
                ┌─────────┐       ┌─────────┐                         ┌─────────┐
                │   PO    │       │  Stock  │                         │  Stock  │
                │ Details │       │ Increase│                         │ Decrease│
                └─────────┘       └─────────┘                         └─────────┘
                     │                 │                                    │
                     ▼                 ▼                                    ▼
                ┌─────────┐       ┌─────────┐                         ┌─────────┐
                │ Approve │       │   GRN   │                         │  Sale   │
                │   PO    │       │ Details │                         │ Details │
                └─────────┘       └─────────┘                         └─────────┘
```

---

## 🔄 State Transitions

### Purchase Order States:
```
┌───────┐   Approve   ┌──────────┐   GRN Created   ┌──────────┐
│ Draft │────────────▶│ Approved │────────────────▶│ Received │
└───────┘             └──────────┘                 └──────────┘
```

### Stock States:
```
┌─────────────┐   GRN   ┌──────────────┐   Dispense   ┌──────────────┐
│ No Stock    │────────▶│ Stock Added  │─────────────▶│ Stock Reduced│
│ (Qty: 0)    │         │ (Qty: 100)   │              │ (Qty: 90)    │
└─────────────┘         └──────────────┘              └──────────────┘
```

---

## 🗂️ Database Relationships

```
┌──────────┐
│ Vendors  │
└────┬─────┘
     │ 1:N
     ▼
┌──────────────────┐
│ Purchase Orders  │
└────┬─────────────┘
     │ 1:N
     ▼
┌──────────────────────┐
│ PO Details           │
└────┬─────────────────┘
     │ N:1
     ▼
┌──────────────────┐
│ Inventory Items  │
└──────────────────┘

┌──────────────────┐
│ Purchase Orders  │
└────┬─────────────┘
     │ 1:N
     ▼
┌──────────────────┐
│ Goods Receipt    │
│ Notes            │
└────┬─────────────┘
     │ 1:N
     ▼
┌──────────────────┐
│ GRN Details      │
└────┬─────────────┘
     │ Creates
     ▼
┌──────────────────┐
│ Medicine Batches │◀────┐
└────┬─────────────┘     │
     │ N:1               │ N:1
     ▼                   │
┌──────────────────┐     │
│ Medicines        │     │
└──────────────────┘     │
                         │
┌──────────────────┐     │
│ Pharmacy Sales   │     │
└────┬─────────────┘     │
     │ 1:N               │
     ▼                   │
┌──────────────────┐     │
│ Sale Details     │─────┘
└──────────────────┘
```

---

## 🎯 Key Integration Points

### 1. PO → GRN Integration
```
PO Items ──────────────▶ GRN Items
  │                        │
  ├─ item_id ─────────────┼─ item_id
  ├─ quantity ────────────┼─ ordered_quantity
  └─ rate ────────────────┼─ purchase_rate
```

### 2. GRN → Medicine Batch Integration
```
GRN Items ─────────────▶ Medicine Batch
  │                        │
  ├─ medicine_id ─────────┼─ medicine_id
  ├─ batch_number ────────┼─ batch_number
  ├─ expiry_date ─────────┼─ expiry_date
  ├─ received_quantity ───┼─ available_quantity
  ├─ selling_rate ────────┼─ selling_rate
  └─ grn_id ──────────────┼─ grn_id
```

### 3. Medicine Batch → Pharmacy Sale Integration
```
Medicine Batch ────────▶ Sale Detail
  │                        │
  ├─ batch_id ────────────┼─ batch_id
  ├─ medicine_id ─────────┼─ medicine_id
  ├─ selling_rate ────────┼─ rate
  └─ available_quantity ──┼─ (validates quantity)
```

---

## 📈 Stock Movement Tracking

```
Time ────────────────────────────────────────────────────────▶

Stock
Level
  │
100│         ┌─────────────────────────────┐
  │         │   GRN Received              │
  │         │   +100 units                │
  │         │                             │
 90│         │                             └─────────────────┐
  │         │                                                │ Dispense
  │         │                                                │ -10 units
  │         │                                                │
 80│         │                                                └─────────┐
  │         │                                                          │ Dispense
  │         │                                                          │ -10 units
  │         │                                                          │
  0├─────────┴──────────────────────────────────────────────────────────┴────▶
    Day 1   Day 2                                           Day 3      Day 4
            (GRN)                                        (Dispense)  (Dispense)
```

---

## 🎨 User Interface Flow

```
┌─────────────────────────────────────────────────────────────────┐
│                        MAIN MENU                                │
├─────────────────────────────────────────────────────────────────┤
│  Inventory                    │  Pharmacy                       │
│  ├─ Vendors                   │  ├─ Pharmacy Dashboard          │
│  ├─ Purchase Orders           │  ├─ Dispense Medicine           │
│  ├─ Goods Receipt             │  ├─ Medicine List               │
│  └─ Inventory Items           │  └─ Sales Report                │
└─────────────────────────────────────────────────────────────────┘
         │                                    │
         ▼                                    ▼
┌──────────────────┐              ┌──────────────────┐
│ Create PO        │              │ Search Patient   │
│ ├─ Select Vendor │              │ ├─ Enter UHID    │
│ ├─ Add Items     │              │ ├─ Load Details  │
│ └─ Submit        │              │ ├─ Add Medicines │
└────────┬─────────┘              │ └─ Dispense      │
         │                        └──────────────────┘
         ▼
┌──────────────────┐
│ Approve PO       │
└────────┬─────────┘
         │
         ▼
┌──────────────────┐
│ Record GRN       │
│ ├─ Select PO     │
│ ├─ Enter Batches │
│ └─ Submit        │
└──────────────────┘
```

---

**Visual Guide Complete! 🎨**
