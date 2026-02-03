# 🔬 Radiology Module - Quick Reference Guide

## 🎯 Quick Start

### Backend is Already Connected ✅
All radiology services are properly connected to the backend API endpoints:
- `/api/radiology-tests` - Test master management
- `/api/radiology-orders` - Order management
- `/api/radiology-imaging` - Imaging capture
- `/api/radiology-reports` - Report generation

### Frontend Services Updated ✅
All services now properly handle backend responses:
- `RadiologyOrderService.js` - Enhanced with filtering methods
- `RadiologyTestService.js` - Hospital-aware operations
- `RadiologyImagingService.js` - Image upload support
- `RadiologyReportService.js` - Report submission

---

## 📋 Testing Checklist

### 1. Test Master Setup
```bash
# Navigate to: http://localhost:5173/radiology/tests
```
- [ ] Click "Add Test" button
- [ ] Fill in test details:
  - Test Code: XRAY-CHEST
  - Test Name: Chest X-Ray PA View
  - Modality: X-Ray
  - Body Part: Chest
  - Duration: 15 minutes
  - Charge: ₹500
- [ ] Click Save
- [ ] Verify test appears in list

### 2. Create Radiology Order
```bash
# From OPD Consultation or directly
# Navigate to: http://localhost:5173/radiology/orders
```
- [ ] Create new order with:
  - Patient ID: (existing patient)
  - UHID: UH001234
  - Test: Select from dropdown
  - Clinical Info: "Chest pain"
  - Status: Ordered
- [ ] Verify order appears with status "Ordered"

### 3. Schedule Appointment
- [ ] Find order with status "Ordered"
- [ ] Click "Schedule" button
- [ ] Select date and time
- [ ] Click OK
- [ ] Verify status changes to "Scheduled"

### 4. Capture Imaging
- [ ] Find order with status "Scheduled"
- [ ] Click "Capture" button
- [ ] Upload test images
- [ ] Add technical notes
- [ ] Click "Save & Complete Imaging"
- [ ] Verify status changes to "In Progress"

### 5. Complete Review
- [ ] Find order with status "In Progress"
- [ ] Click "Complete" button
- [ ] Verify status changes to "Completed"

### 6. Generate Report
- [ ] Find order with status "Completed"
- [ ] Click "Report" button
- [ ] View report details
- [ ] Print/Download report

---

## 🔄 Status Flow Reference

```
┌─────────┐    ┌───────────┐    ┌─────────────┐    ┌───────────┐    ┌──────────┐
│ Ordered │ -> │ Scheduled │ -> │ In Progress │ -> │ Completed │ -> │ Reported │
└─────────┘    └───────────┘    └─────────────┘    └───────────┘    └──────────┘
   Doctor      Receptionist       Technologist      Radiologist     Radiologist
```

---

## 🔌 API Endpoints Summary

| Method | Endpoint | Purpose |
|--------|----------|---------|
| GET | `/api/radiology-tests` | Get all tests |
| POST | `/api/radiology-tests` | Create test |
| PUT | `/api/radiology-tests/:id` | Update test |
| GET | `/api/radiology-orders` | Get all orders |
| POST | `/api/radiology-orders` | Create order |
| PUT | `/api/radiology-orders/:id` | Update order/schedule |
| POST | `/api/radiology-imaging` | Save imaging data |
| POST | `/api/radiology-reports` | Create report |

---

## 🗄️ Database Tables

### radiology_tests
- Primary Key: `rad_test_id`
- Stores: Test catalog (X-Ray, CT, MRI, etc.)

### radiology_orders
- Primary Key: `rad_order_id`
- Foreign Keys: `patient_id`, `rad_test_id`, `ordered_by`
- Stores: All radiology orders

### radiology_imaging
- Primary Key: `imaging_id`
- Foreign Key: `rad_order_id`
- Stores: Captured images and technical notes

### radiology_reports
- Primary Key: `rad_report_id`
- Foreign Key: `rad_order_id`
- Stores: Radiologist findings and impressions

---

## 🎨 Frontend Routes

| Route | Component | Purpose |
|-------|-----------|---------|
| `/radiology` | Radiology.jsx | Dashboard |
| `/radiology/tests` | RadiologyTestMaster.jsx | Test catalog |
| `/radiology/orders` | RadiologyOrders.jsx | Order management |
| `/radiology/imaging/:orderId` | RadiologyImaging.jsx | Image capture |
| `/radiology/report/:orderId` | RadiologyReport.jsx | Report view |

---

## 💡 Common Use Cases

### Use Case 1: Doctor Orders X-Ray
```javascript
// POST /api/radiology-orders
{
  "patient_id": 123,
  "uhid": "UH001234",
  "visit_type": "OPD",
  "visit_id": 456,
  "rad_test_id": 5,
  "test_name": "Chest X-Ray PA View",
  "modality": "X-Ray",
  "clinical_info": "Chest pain",
  "ordered_by": 10,
  "order_date": "2024-01-15T10:30:00",
  "status": "Ordered",
  "hospital_id": 1
}
```

### Use Case 2: Receptionist Schedules
```javascript
// PUT /api/radiology-orders/789
{
  "scheduled_date": "2024-01-15",
  "scheduled_time": "14:00:00",
  "status": "Scheduled"
}
```

### Use Case 3: Technologist Captures Images
```javascript
// POST /api/radiology-imaging
{
  "rad_order_id": 789,
  "imaging_date": "2024-01-15 14:15:00",
  "technologist_id": 25,
  "images_path": "image1.jpg,image2.jpg",
  "technical_notes": "Good quality",
  "hospital_id": 1
}

// PUT /api/radiology-orders/789
{
  "status": "In Progress"
}
```

### Use Case 4: Radiologist Creates Report
```javascript
// POST /api/radiology-reports
{
  "rad_order_id": 789,
  "findings": "Bilateral lung fields are clear...",
  "impression": "Normal chest X-ray",
  "reported_by": 15,
  "report_date": "2024-01-15T14:45:00",
  "hospital_id": 1
}

// PUT /api/radiology-orders/789
{
  "status": "Reported"
}
```

---

## 🐛 Debugging Tips

### Check Backend Connection
```bash
# Test if backend is running
curl http://localhost:3000/api/radiology-tests

# Should return: {"success": true, "data": [...]}
```

### Check Frontend Service
```javascript
// Open browser console
import { radiologyOrderService } from '@services';
radiologyOrderService.getAll().then(console.log);
```

### Common Issues

**Issue:** Orders not loading
- **Solution:** Check if backend is running on port 3000
- **Solution:** Verify CORS is enabled in backend

**Issue:** Cannot create order
- **Solution:** Ensure patient_id and rad_test_id exist
- **Solution:** Check hospital_id matches logged-in user

**Issue:** Images not uploading
- **Solution:** Check file size and format
- **Solution:** Verify upload directory permissions

---

## 📊 Sample Data for Testing

### Sample Radiology Tests
```sql
INSERT INTO radiology_tests VALUES
(1, 'XRAY-CHEST', 'Chest X-Ray PA View', 'X-Ray', 'Chest', false, 'No preparation needed', 15, 500.00, 1, true),
(2, 'CT-HEAD', 'CT Scan Head Plain', 'CT Scan', 'Head', false, 'Remove metal objects', 30, 3500.00, 1, true),
(3, 'MRI-SPINE', 'MRI Spine with Contrast', 'MRI', 'Spine', true, 'Fasting 4 hours', 45, 8000.00, 1, true),
(4, 'USG-ABD', 'Ultrasound Abdomen', 'Ultrasound', 'Abdomen', false, 'Fasting 6 hours', 20, 1200.00, 1, true);
```

---

## 🎓 Training Guide

### For Doctors
1. Learn to create orders during consultation
2. Understand when to order which test
3. Review reports in patient records

### For Receptionists
1. Master the scheduling interface
2. Learn to manage appointment slots
3. Handle patient queries about timing

### For Technologists
1. Understand image capture workflow
2. Learn proper image upload procedures
3. Know when to add technical notes

### For Radiologists
1. Master the reporting interface
2. Learn structured reporting format
3. Understand status transitions

---

## 🔒 Security Notes

- All endpoints require authentication
- Hospital-level data isolation enforced
- Only authorized roles can access specific features
- Audit trail maintained for all actions

---

## 📈 Performance Tips

- Use filters to reduce data load
- Implement pagination for large datasets
- Cache frequently accessed test master data
- Optimize image storage and retrieval

---

## 🚀 Deployment Checklist

- [ ] Backend server running on port 3000
- [ ] Frontend running on port 5173
- [ ] Database migrations executed
- [ ] Sample test data loaded
- [ ] CORS configured properly
- [ ] File upload directory created
- [ ] User roles and permissions set
- [ ] Test all workflows end-to-end

---

## 📞 Quick Help

**Backend not responding?**
```bash
cd hmsbackend
npm start
```

**Frontend not loading?**
```bash
cd HMS
npm run dev
```

**Database issues?**
```bash
cd hmsbackend
npx sequelize-cli db:migrate
```

---

**Module:** Radiology Management
**Status:** ✅ Fully Connected & Operational
**Last Updated:** January 2024
