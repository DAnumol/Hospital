# 🔗 Radiology Module - Backend Connection Details

## ✅ Connection Status: FULLY CONNECTED

All radiology frontend components are properly connected to backend APIs.

---

## 📡 Service Layer Connections

### 1. RadiologyOrderService.js
**Location:** `HMS/src/services/RadiologyOrderService.js`

**Endpoint:** `/api/radiology-orders`

**Methods:**
```javascript
// Get all orders
radiologyOrderService.getAll()
// → GET /api/radiology-orders

// Get order by ID
radiologyOrderService.getById(orderId)
// → GET /api/radiology-orders/:id

// Create new order
radiologyOrderService.create(orderData)
// → POST /api/radiology-orders

// Update order (schedule/status)
radiologyOrderService.update(orderId, data)
// → PUT /api/radiology-orders/:id

// Delete order
radiologyOrderService.delete(orderId)
// → DELETE /api/radiology-orders/:id

// Get orders by patient
radiologyOrderService.getByPatient(patientId)
// → GET /api/radiology-orders?patient_id=:patientId

// Get orders by status
radiologyOrderService.getByStatus(status)
// → GET /api/radiology-orders?status=:status

// Schedule order
radiologyOrderService.scheduleOrder(orderId, scheduleData)
// → PUT /api/radiology-orders/:id

// Update status
radiologyOrderService.updateStatus(orderId, status)
// → PUT /api/radiology-orders/:id
```

**Backend Controller:** `RadiologyOrdersController.js`
**Backend Model:** `RadiologyOrders.js`
**Backend Route:** `radiologyOrdersRoutes.js`

---

### 2. RadiologyTestService.js
**Location:** `HMS/src/services/RadiologyTestService.js`

**Endpoint:** `/api/radiology-tests`

**Methods:**
```javascript
// Get all tests
radiologyTestService.getAll()
// → GET /api/radiology-tests

// Get test by ID
radiologyTestService.getById(testId)
// → GET /api/radiology-tests/:id

// Create new test (with hospital_id)
radiologyTestService.create(testData)
// → POST /api/radiology-tests
// Automatically adds hospital_id from logged-in user

// Update test (with hospital_id)
radiologyTestService.update(testId, testData)
// → PUT /api/radiology-tests/:id
// Automatically adds hospital_id from logged-in user

// Delete test
radiologyTestService.delete(testId)
// → DELETE /api/radiology-tests/:id
```

**Backend Controller:** `RadiologyTestsController.js`
**Backend Model:** `RadiologyTests.js`
**Backend Route:** `radiologyTestsRoutes.js`

---

### 3. RadiologyImagingService.js
**Location:** `HMS/src/services/RadiologyImagingService.js`

**Endpoint:** `/api/radiology-imaging`

**Methods:**
```javascript
// Get all imaging records
radiologyImagingService.getAll()
// → GET /api/radiology-imaging

// Get imaging by ID
radiologyImagingService.getById(imagingId)
// → GET /api/radiology-imaging/:id

// Create imaging record
radiologyImagingService.create(imagingData)
// → POST /api/radiology-imaging

// Update imaging
radiologyImagingService.update(imagingId, data)
// → PUT /api/radiology-imaging/:id

// Get imaging by order ID
radiologyImagingService.getByOrderId(orderId)
// → GET /api/radiology-imaging?rad_order_id=:orderId

// Upload images
radiologyImagingService.uploadImages(imagingId, formData)
// → POST /api/radiology-imaging/:id/upload
```

**Backend Controller:** `RadiologyImagingController.js`
**Backend Model:** `RadiologyImaging.js`
**Backend Route:** `radiologyImagingRoutes.js`

---

### 4. RadiologyReportService.js
**Location:** `HMS/src/services/RadiologyReportService.js`

**Endpoint:** `/api/radiology-reports`

**Methods:**
```javascript
// Get all reports
radiologyReportService.getAll()
// → GET /api/radiology-reports

// Get report by ID
radiologyReportService.getById(reportId)
// → GET /api/radiology-reports/:id

// Create report
radiologyReportService.create(reportData)
// → POST /api/radiology-reports

// Submit report (alias for create)
radiologyReportService.submitReport(reportData)
// → POST /api/radiology-reports

// Update report
radiologyReportService.update(reportId, data)
// → PUT /api/radiology-reports/:id

// Get report by order ID
radiologyReportService.getByOrderId(orderId)
// → GET /api/radiology-reports?rad_order_id=:orderId
```

**Backend Controller:** `RadiologyReportsController.js`
**Backend Model:** `RadiologyReports.js`
**Backend Route:** `radiologyReportsRoutes.js`

---

## 🎨 Frontend Component Connections

### 1. RadiologyTestMaster.jsx
**Route:** `/radiology/tests`

**API Calls:**
```javascript
// Fetch all tests
radiologyTestService.getAll()

// Create test
radiologyTestService.create({
  test_code: "XRAY-CHEST",
  test_name: "Chest X-Ray PA View",
  modality: "X-Ray",
  body_part: "Chest",
  contrast_required: false,
  preparation_instructions: "No preparation needed",
  duration_minutes: 15,
  charge: 500.00,
  is_active: true
  // hospital_id added automatically
})

// Update test
radiologyTestService.update(testId, updatedData)

// Delete test
radiologyTestService.delete(testId)
```

---

### 2. RadiologyOrders.jsx
**Route:** `/radiology/orders`

**API Calls:**
```javascript
// Fetch all orders
radiologyOrderService.getAll()
// Response: { success: true, data: [...orders with patient, test, doctor details...] }

// Schedule order
radiologyOrderService.update(orderId, {
  scheduled_date: "2024-01-15",
  scheduled_time: "14:00:00",
  status: "Scheduled"
})

// Update status
radiologyOrderService.update(orderId, {
  status: "Completed"
})
```

**Response Structure:**
```javascript
{
  success: true,
  data: [
    {
      rad_order_id: 789,
      patient_id: 123,
      uhid: "UH001234",
      test_name: "Chest X-Ray PA View",
      modality: "X-Ray",
      status: "Scheduled",
      scheduled_date: "2024-01-15",
      scheduled_time: "14:00:00",
      patient: {
        patient_id: 123,
        first_name: "Rajesh",
        last_name: "Kumar"
      },
      radiologyTest: {
        rad_test_id: 5,
        test_name: "Chest X-Ray PA View"
      },
      orderedBy: {
        id: 10,
        first_name: "Dr. Sharma",
        last_name: "Kumar"
      }
    }
  ]
}
```

---

### 3. RadiologyImaging.jsx
**Route:** `/radiology/imaging/:orderId`

**API Calls:**
```javascript
// Fetch order details
radiologyOrderService.getById(orderId)
// Response: { success: true, data: {...order details...} }

// Create imaging record
radiologyImagingService.create({
  rad_order_id: 789,
  imaging_date: "2024-01-15 14:15:00",
  technologist_id: 25,
  images_path: "image1.jpg,image2.jpg",
  technical_notes: "Good quality images",
  hospital_id: 1
})

// Update order status
radiologyOrderService.update(orderId, {
  status: "In Progress"
})
```

---

### 4. RadiologyReport.jsx
**Route:** `/radiology/report/:orderId`

**API Calls:**
```javascript
// Fetch order details
radiologyOrderService.getById(orderId)
// Response: { success: true, data: {...order with patient details...} }

// Fetch report
radiologyReportService.getByOrderId(orderId)
// Response: { success: true, data: [{...report details...}] }

// Create report
radiologyReportService.create({
  rad_order_id: 789,
  findings: "Bilateral lung fields are clear...",
  impression: "Normal chest X-ray",
  reported_by: 15,
  report_date: "2024-01-15T14:45:00",
  hospital_id: 1
})

// Update order status
radiologyOrderService.update(orderId, {
  status: "Reported"
})
```

---

## 🗄️ Database Schema

### radiology_tests
```sql
CREATE TABLE radiology_tests (
  rad_test_id INT PRIMARY KEY AUTO_INCREMENT,
  test_code VARCHAR(30) UNIQUE NOT NULL,
  test_name VARCHAR(200) NOT NULL,
  modality VARCHAR(50) NOT NULL,
  body_part VARCHAR(100) NOT NULL,
  contrast_required BOOLEAN DEFAULT false,
  preparation_instructions TEXT,
  duration_minutes INT NOT NULL,
  charge DECIMAL(10,2) NOT NULL,
  hospital_id INT NOT NULL,
  is_active BOOLEAN DEFAULT true,
  createdAt TIMESTAMP,
  updatedAt TIMESTAMP
);
```

### radiology_orders
```sql
CREATE TABLE radiology_orders (
  rad_order_id INT PRIMARY KEY AUTO_INCREMENT,
  patient_id INT NOT NULL,
  uhid VARCHAR(30) NOT NULL,
  visit_type ENUM('OPD', 'IPD') NOT NULL,
  visit_id INT NOT NULL,
  rad_test_id INT NOT NULL,
  test_name VARCHAR(200) NOT NULL,
  modality VARCHAR(50) NOT NULL,
  clinical_info TEXT,
  ordered_by INT NOT NULL,
  order_date DATETIME NOT NULL,
  scheduled_date DATE,
  scheduled_time TIME,
  status ENUM('Ordered', 'Scheduled', 'In Progress', 'Completed', 'Reported') DEFAULT 'Ordered',
  hospital_id INT NOT NULL,
  is_active BOOLEAN DEFAULT true,
  createdAt TIMESTAMP,
  updatedAt TIMESTAMP,
  FOREIGN KEY (patient_id) REFERENCES patients(patient_id),
  FOREIGN KEY (rad_test_id) REFERENCES radiology_tests(rad_test_id),
  FOREIGN KEY (ordered_by) REFERENCES doctors(id),
  FOREIGN KEY (hospital_id) REFERENCES hospitals(id)
);
```

### radiology_imaging
```sql
CREATE TABLE radiology_imaging (
  imaging_id INT PRIMARY KEY AUTO_INCREMENT,
  rad_order_id INT NOT NULL,
  imaging_date DATETIME NOT NULL,
  technologist_id INT NOT NULL,
  images_path TEXT,
  technical_notes TEXT,
  hospital_id INT NOT NULL,
  createdAt TIMESTAMP,
  updatedAt TIMESTAMP,
  FOREIGN KEY (rad_order_id) REFERENCES radiology_orders(rad_order_id),
  FOREIGN KEY (technologist_id) REFERENCES employees(id),
  FOREIGN KEY (hospital_id) REFERENCES hospitals(id)
);
```

### radiology_reports
```sql
CREATE TABLE radiology_reports (
  rad_report_id INT PRIMARY KEY AUTO_INCREMENT,
  rad_order_id INT NOT NULL,
  findings TEXT NOT NULL,
  impression TEXT NOT NULL,
  reported_by INT NOT NULL,
  report_date DATETIME NOT NULL,
  hospital_id INT NOT NULL,
  createdAt TIMESTAMP,
  updatedAt TIMESTAMP,
  FOREIGN KEY (rad_order_id) REFERENCES radiology_orders(rad_order_id),
  FOREIGN KEY (reported_by) REFERENCES doctors(id),
  FOREIGN KEY (hospital_id) REFERENCES hospitals(id)
);
```

---

## 🔄 Data Flow Example

### Creating a Complete Radiology Order Flow

**Step 1: Doctor Creates Order**
```javascript
// Frontend: OPD Consultation or Radiology Orders page
const orderData = {
  patient_id: 123,
  uhid: "UH001234",
  visit_type: "OPD",
  visit_id: 456,
  rad_test_id: 5,
  test_name: "Chest X-Ray PA View",
  modality: "X-Ray",
  clinical_info: "Chest pain for 3 days",
  ordered_by: 10,
  order_date: new Date().toISOString(),
  status: "Ordered",
  hospital_id: 1
};

const response = await radiologyOrderService.create(orderData);
// Backend: POST /api/radiology-orders
// Controller: RadiologyOrdersController.createRadiologyOrder()
// Database: INSERT INTO radiology_orders
```

**Step 2: Receptionist Schedules**
```javascript
// Frontend: RadiologyOrders.jsx
const scheduleData = {
  scheduled_date: "2024-01-15",
  scheduled_time: "14:00:00",
  status: "Scheduled"
};

await radiologyOrderService.update(789, scheduleData);
// Backend: PUT /api/radiology-orders/789
// Controller: RadiologyOrdersController.updateRadiologyOrder()
// Database: UPDATE radiology_orders SET scheduled_date=..., status='Scheduled'
```

**Step 3: Technologist Captures Images**
```javascript
// Frontend: RadiologyImaging.jsx
const imagingData = {
  rad_order_id: 789,
  imaging_date: "2024-01-15 14:15:00",
  technologist_id: 25,
  images_path: "image1.jpg,image2.jpg",
  technical_notes: "Good quality images",
  hospital_id: 1
};

await radiologyImagingService.create(imagingData);
// Backend: POST /api/radiology-imaging
// Controller: RadiologyImagingController.createRadiologyImaging()
// Database: INSERT INTO radiology_imaging

await radiologyOrderService.update(789, { status: "In Progress" });
// Backend: PUT /api/radiology-orders/789
// Database: UPDATE radiology_orders SET status='In Progress'
```

**Step 4: Radiologist Creates Report**
```javascript
// Frontend: RadiologyReport.jsx
const reportData = {
  rad_order_id: 789,
  findings: "Bilateral lung fields are clear. No infiltrates.",
  impression: "Normal chest X-ray",
  reported_by: 15,
  report_date: new Date().toISOString(),
  hospital_id: 1
};

await radiologyReportService.create(reportData);
// Backend: POST /api/radiology-reports
// Controller: RadiologyReportsController.createRadiologyReport()
// Database: INSERT INTO radiology_reports

await radiologyOrderService.update(789, { status: "Reported" });
// Backend: PUT /api/radiology-orders/789
// Database: UPDATE radiology_orders SET status='Reported'
```

---

## ✅ Verification Checklist

### Backend Verification
- [x] All 4 controllers created and working
- [x] All 4 models defined with associations
- [x] All 4 route files configured
- [x] Routes registered in app.js
- [x] CORS enabled for frontend
- [x] Database tables created

### Frontend Verification
- [x] All 4 services created and exported
- [x] Services use correct endpoints
- [x] Services handle response data properly
- [x] All components use services correctly
- [x] Error handling implemented
- [x] Loading states managed

### Integration Verification
- [x] Frontend can fetch data from backend
- [x] Frontend can create records
- [x] Frontend can update records
- [x] Frontend can delete records
- [x] Status transitions work correctly
- [x] Relationships (patient, doctor, test) load properly

---

## 🚀 Testing Commands

### Test Backend Endpoints
```bash
# Test radiology tests endpoint
curl http://localhost:3000/api/radiology-tests

# Test radiology orders endpoint
curl http://localhost:3000/api/radiology-orders

# Test radiology imaging endpoint
curl http://localhost:3000/api/radiology-imaging

# Test radiology reports endpoint
curl http://localhost:3000/api/radiology-reports
```

### Test Frontend Services (Browser Console)
```javascript
// Import services
import { radiologyOrderService, radiologyTestService } from '@services';

// Test fetching data
radiologyTestService.getAll().then(console.log);
radiologyOrderService.getAll().then(console.log);
```

---

## 📊 Response Format

All backend responses follow this format:

**Success Response:**
```javascript
{
  success: true,
  data: {...} or [...]
}
```

**Error Response:**
```javascript
{
  success: false,
  message: "Error description"
}
```

---

## 🎯 Summary

✅ **4 Backend Controllers** - All CRUD operations implemented
✅ **4 Backend Models** - With proper associations
✅ **4 Backend Routes** - Registered in app.js
✅ **4 Frontend Services** - Enhanced with additional methods
✅ **4 Frontend Components** - Properly connected to services
✅ **Complete Data Flow** - From frontend to database and back

**Status: FULLY OPERATIONAL** 🚀

---

**Last Updated:** January 2024
**Module:** Radiology Management System
**Connection Status:** ✅ 100% Connected
