# 🛏️ Bed Management - Simple Setup Guide

## ✅ What I Did

Created a **simple table-based Bed Management page** that connects to your backend.

---

## 📋 Backend Structure (Already Complete)

Your backend has these endpoints:
```
GET    /api/beds       → Get all beds
POST   /api/beds       → Create bed
PUT    /api/beds/:id   → Update bed
DELETE /api/beds/:id   → Delete bed
```

**Backend Response Example:**
```json
{
  "success": true,
  "data": [
    {
      "bed_id": 1,
      "ward_id": 1,
      "room_number": "101",
      "bed_number": "A1",
      "bed_type": "General",
      "status": "Available",
      "charge_per_day": "500.00",
      "ward": {
        "ward_id": 1,
        "ward_name": "General Ward"
      }
    }
  ]
}
```

---

## 🎨 Frontend Features

The new `BedManagement.jsx` has:

1. **Table View** - Shows all beds in a clean table
2. **Add Bed** - Button to create new bed
3. **Edit Bed** - Edit button for each bed
4. **Delete Bed** - Delete button for each bed
5. **Status Colors** - Green (Available), Blue (Occupied), Orange (Under Maintenance)

---

## 🚀 How to Test

### Step 1: Start Backend
```bash
cd hmsbackend
npm start
```

### Step 2: Start Frontend
```bash
cd HMS
npm run dev
```

### Step 3: Navigate to Bed Management
- Login to your app
- Go to: **Bed Management** (in menu)
- URL: `http://localhost:5173/beds/management`

---

## 📊 How It Works

### 1. **View Beds**
- Page loads → Calls `GET /api/beds`
- Shows all beds in table

### 2. **Add Bed**
- Click "Add Bed" button
- Fill form:
  - Ward (dropdown from wards)
  - Room Number (optional)
  - Bed Number (required)
  - Bed Type (General/Oxygen/Ventilator)
  - Status (Available/Occupied/Under Maintenance)
  - Charge Per Day (required)
- Click OK → Calls `POST /api/beds`

### 3. **Edit Bed**
- Click edit icon on any bed
- Modify fields
- Click OK → Calls `PUT /api/beds/:id`

### 4. **Delete Bed**
- Click delete icon
- Confirm → Calls `DELETE /api/beds/:id`

---

## 🗂️ Files Structure

```
Frontend:
├── HMS/src/
│   ├── services/
│   │   ├── BedService.js          ✅ Already exists
│   │   └── index.js               ✅ Already exports bedService
│   └── pages/beds/
│       └── BedManagement.jsx      ✅ NEW - Simple table design

Backend:
├── hmsbackend/src/
│   ├── controllers/
│   │   └── BedController.js       ✅ Complete
│   ├── routes/
│   │   └── bedRoutes.js           ✅ Complete
│   └── app.js                     ✅ Routes registered
```

---

## 🔧 Important Notes

### 1. Hospital ID
The code uses `hospital_id: 1` by default. If you have multiple hospitals, you need to:
- Get hospital_id from user context
- Or add hospital selection in form

**Current code (line 72):**
```javascript
const data = {
  ...values,
  hospital_id: 1 // ⚠️ Change this if needed
};
```

### 2. Bed Types (Backend Enum)
- `General`
- `Oxygen`
- `Ventilator`

### 3. Bed Status (Backend Enum)
- `Available`
- `Occupied`
- `Under Maintenance`

---

## 🐛 Troubleshooting

### Problem: Blank Page
**Solution**: Check browser console (F12) for errors

### Problem: No Wards in Dropdown
**Solution**: Create wards first in Ward Management

### Problem: API Error
**Solution**: 
1. Check backend is running
2. Check Network tab in browser
3. Verify token is valid

---

## 📝 Sample Data (SQL)

If you need test data:

```sql
-- Insert sample beds
INSERT INTO beds (ward_id, room_number, bed_number, bed_type, status, charge_per_day, hospital_id, is_active, createdAt, updatedAt)
VALUES 
(1, '101', 'A1', 'General', 'Available', 500.00, 1, true, NOW(), NOW()),
(1, '101', 'A2', 'General', 'Available', 500.00, 1, true, NOW(), NOW()),
(1, '102', 'B1', 'Oxygen', 'Available', 800.00, 1, true, NOW(), NOW());
```

---

## ✅ Summary

**What You Get:**
- ✅ Simple table view of all beds
- ✅ Add/Edit/Delete functionality
- ✅ Connected to your backend
- ✅ Clean, minimal design
- ✅ Status colors
- ✅ Ward dropdown

**What You Need:**
- ✅ Backend running
- ✅ Frontend running
- ✅ Wards created (for dropdown)
- ✅ Login with proper role (ADMIN/NURSE/RECEPTIONIST)

**Route:** `/beds/management`

---

That's it! Simple and clean. 🎉
