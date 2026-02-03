# 🏥 Radiology Module - Complete Workflow Story

## 📖 Overview
The Radiology module manages the complete lifecycle of radiological examinations from order creation to report generation. This document explains how the system works through a patient journey story.

---

## 🎭 The Story: Meet Rajesh Kumar

### Chapter 1: The Doctor's Order 🩺

**Scene:** Dr. Sharma examines Rajesh Kumar (UHID: UH001234) in the OPD clinic. Rajesh complains of chest pain.

**What Happens:**
1. Dr. Sharma decides Rajesh needs a **Chest X-Ray PA View**
2. During the OPD consultation, Dr. Sharma creates a radiology order:
   - **Patient:** Rajesh Kumar (UHID: UH001234)
   - **Test:** Chest X-Ray PA View
   - **Modality:** X-Ray
   - **Clinical Info:** "Chest pain for 3 days, rule out pneumonia"
   - **Status:** Ordered

**Backend Process:**
```
POST /api/radiology-orders
{
  "patient_id": 123,
  "uhid": "UH001234",
  "visit_type": "OPD",
  "visit_id": 456,
  "rad_test_id": 5,
  "test_name": "Chest X-Ray PA View",
  "modality": "X-Ray",
  "clinical_info": "Chest pain for 3 days, rule out pneumonia",
  "ordered_by": 10,
  "order_date": "2024-01-15T10:30:00",
  "status": "Ordered",
  "hospital_id": 1
}
```

**Database:** New record created in `radiology_orders` table with status "Ordered"

---

### Chapter 2: The Receptionist Schedules 📅

**Scene:** Radiology receptionist Priya opens the Radiology Orders page and sees Rajesh's pending order.

**What Happens:**
1. Priya clicks **"Schedule"** button on Rajesh's order
2. She selects:
   - **Date:** 15-Jan-2024
   - **Time:** 2:00 PM
3. System updates order status to **"Scheduled"**
4. Rajesh receives appointment confirmation

**Backend Process:**
```
PUT /api/radiology-orders/789
{
  "scheduled_date": "2024-01-15",
  "scheduled_time": "14:00:00",
  "status": "Scheduled"
}
```

**Database:** `radiology_orders` record updated with schedule details

---

### Chapter 3: The Technologist Captures Images 📸

**Scene:** At 2:00 PM, Radiology Technologist Amit calls Rajesh for the X-Ray.

**What Happens:**
1. Amit opens **Radiology Orders** and clicks **"Capture"** on Rajesh's scheduled order
2. System navigates to **Radiology Imaging** page
3. Amit performs the X-Ray and:
   - Captures 2 images (PA and Lateral views)
   - Uploads images to system
   - Adds technical notes: "Good quality images, proper positioning"
   - Clicks **"Save & Complete Imaging"**
4. System updates order status to **"In Progress"**

**Backend Process:**
```
POST /api/radiology-imaging
{
  "rad_order_id": 789,
  "imaging_date": "2024-01-15 14:15:00",
  "technologist_id": 25,
  "images_path": "chest_xray_pa.jpg,chest_xray_lateral.jpg",
  "technical_notes": "Good quality images, proper positioning",
  "hospital_id": 1
}

PUT /api/radiology-orders/789
{
  "status": "In Progress"
}
```

**Database:** 
- New record in `radiology_imaging` table
- `radiology_orders` status updated to "In Progress"

---

### Chapter 4: The Radiologist Reviews 🔍

**Scene:** Dr. Mehta (Radiologist) reviews pending imaging studies.

**What Happens:**
1. Dr. Mehta opens the order with status "In Progress"
2. Views the captured X-Ray images
3. Analyzes the images and clicks **"Complete"**
4. System updates status to **"Completed"**
5. Order is now ready for reporting

**Backend Process:**
```
PUT /api/radiology-orders/789
{
  "status": "Completed"
}
```

**Database:** `radiology_orders` status updated to "Completed"

---

### Chapter 5: The Report Generation 📝

**Scene:** Dr. Mehta clicks **"Report"** button to create the radiology report.

**What Happens:**
1. System opens **Radiology Report** page
2. Dr. Mehta enters:
   - **Findings:** "Bilateral lung fields are clear. No infiltrates or consolidation. Heart size normal. No pleural effusion."
   - **Impression:** "Normal chest X-ray. No evidence of pneumonia."
   - **Reported By:** Dr. Mehta (Radiologist)
3. Clicks **"Submit Report"**
4. System updates order status to **"Reported"**

**Backend Process:**
```
POST /api/radiology-reports
{
  "rad_order_id": 789,
  "findings": "Bilateral lung fields are clear. No infiltrates...",
  "impression": "Normal chest X-ray. No evidence of pneumonia.",
  "reported_by": 15,
  "report_date": "2024-01-15T14:45:00",
  "hospital_id": 1
}

PUT /api/radiology-orders/789
{
  "status": "Reported"
}
```

**Database:**
- New record in `radiology_reports` table
- `radiology_orders` status updated to "Reported"

---

### Chapter 6: The Doctor Reviews Report 👨‍⚕️

**Scene:** Dr. Sharma checks Rajesh's radiology report.

**What Happens:**
1. Dr. Sharma opens patient's medical records
2. Views the radiology report showing:
   - Patient details
   - Test performed
   - Findings and impression
   - Radiologist signature
3. Dr. Sharma can now:
   - Print the report for patient
   - Download PDF copy
   - Continue treatment based on findings

---

## 🔄 Complete Workflow Diagram

```
┌─────────────────────────────────────────────────────────────────┐
│                    RADIOLOGY WORKFLOW                            │
└─────────────────────────────────────────────────────────────────┘

1. DOCTOR (OPD/IPD)
   │
   ├─► Creates Radiology Order
   │   └─► Status: "Ordered"
   │
   ▼

2. RECEPTIONIST (Radiology Dept)
   │
   ├─► Views Pending Orders
   ├─► Schedules Appointment
   │   └─► Status: "Scheduled"
   │
   ▼

3. TECHNOLOGIST (Radiology Dept)
   │
   ├─► Performs Imaging
   ├─► Captures Images
   ├─► Uploads to System
   │   └─► Status: "In Progress"
   │
   ▼

4. RADIOLOGIST
   │
   ├─► Reviews Images
   ├─► Marks Complete
   │   └─► Status: "Completed"
   │
   ▼

5. RADIOLOGIST
   │
   ├─► Creates Report
   ├─► Enters Findings & Impression
   │   └─► Status: "Reported"
   │
   ▼

6. DOCTOR
   │
   └─► Views Report
       └─► Continues Treatment
```

---

## 🗂️ Database Tables Structure

### 1. radiology_tests (Master Data)
Stores all available radiology tests in the hospital.

**Example Data:**
```
rad_test_id: 5
test_code: "XRAY-CHEST-PA"
test_name: "Chest X-Ray PA View"
modality: "X-Ray"
body_part: "Chest"
contrast_required: false
duration_minutes: 15
charge: 500.00
hospital_id: 1
is_active: true
```

### 2. radiology_orders (Transaction Data)
Stores all radiology orders placed by doctors.

**Example Data:**
```
rad_order_id: 789
patient_id: 123
uhid: "UH001234"
visit_type: "OPD"
visit_id: 456
rad_test_id: 5
test_name: "Chest X-Ray PA View"
modality: "X-Ray"
clinical_info: "Chest pain for 3 days"
ordered_by: 10 (Doctor ID)
order_date: "2024-01-15 10:30:00"
scheduled_date: "2024-01-15"
scheduled_time: "14:00:00"
status: "Reported"
hospital_id: 1
```

### 3. radiology_imaging (Imaging Data)
Stores imaging session details and captured images.

**Example Data:**
```
imaging_id: 45
rad_order_id: 789
imaging_date: "2024-01-15 14:15:00"
technologist_id: 25
images_path: "chest_xray_pa.jpg,chest_xray_lateral.jpg"
technical_notes: "Good quality images"
hospital_id: 1
```

### 4. radiology_reports (Report Data)
Stores radiologist's findings and impressions.

**Example Data:**
```
rad_report_id: 67
rad_order_id: 789
findings: "Bilateral lung fields are clear..."
impression: "Normal chest X-ray"
reported_by: 15 (Radiologist ID)
report_date: "2024-01-15 14:45:00"
hospital_id: 1
```

---

## 🎯 Status Flow

```
Ordered → Scheduled → In Progress → Completed → Reported
```

| Status | Description | Who Updates | Next Action |
|--------|-------------|-------------|-------------|
| **Ordered** | Doctor created order | Doctor | Receptionist schedules |
| **Scheduled** | Appointment scheduled | Receptionist | Technologist captures |
| **In Progress** | Imaging captured | Technologist | Radiologist reviews |
| **Completed** | Images reviewed | Radiologist | Radiologist reports |
| **Reported** | Report generated | Radiologist | Doctor views |

---

## 🔌 API Endpoints

### Radiology Tests (Master)
```
GET    /api/radiology-tests          - Get all tests
GET    /api/radiology-tests/:id      - Get test by ID
POST   /api/radiology-tests          - Create new test
PUT    /api/radiology-tests/:id      - Update test
DELETE /api/radiology-tests/:id      - Delete test
```

### Radiology Orders
```
GET    /api/radiology-orders         - Get all orders
GET    /api/radiology-orders/:id     - Get order by ID
POST   /api/radiology-orders         - Create new order
PUT    /api/radiology-orders/:id     - Update order (schedule/status)
DELETE /api/radiology-orders/:id     - Delete order
```

### Radiology Imaging
```
GET    /api/radiology-imaging        - Get all imaging records
GET    /api/radiology-imaging/:id    - Get imaging by ID
POST   /api/radiology-imaging        - Create imaging record
PUT    /api/radiology-imaging/:id    - Update imaging
DELETE /api/radiology-imaging/:id    - Delete imaging
```

### Radiology Reports
```
GET    /api/radiology-reports        - Get all reports
GET    /api/radiology-reports/:id    - Get report by ID
POST   /api/radiology-reports        - Create report
PUT    /api/radiology-reports/:id    - Update report
DELETE /api/radiology-reports/:id    - Delete report
```

---

## 🖥️ Frontend Pages

### 1. Radiology Test Master (`/radiology/tests`)
- **Purpose:** Manage radiology test catalog
- **Users:** Admin, Radiology Manager
- **Features:**
  - Add/Edit/Delete tests
  - Set test charges
  - Define modality and body parts
  - Mark contrast requirements

### 2. Radiology Orders (`/radiology/orders`)
- **Purpose:** View and manage all radiology orders
- **Users:** Receptionist, Technologist, Radiologist
- **Features:**
  - View all orders with filters
  - Schedule appointments
  - Update order status
  - Navigate to imaging/reporting

### 3. Radiology Imaging (`/radiology/imaging/:orderId`)
- **Purpose:** Capture and upload images
- **Users:** Radiology Technologist
- **Features:**
  - View order details
  - Upload multiple images
  - Add technical notes
  - Complete imaging session

### 4. Radiology Report (`/radiology/report/:orderId`)
- **Purpose:** View/Create radiology reports
- **Users:** Radiologist, Doctor
- **Features:**
  - View patient and test details
  - Enter findings and impression
  - Print/Download report
  - Digital signature

---

## 👥 User Roles & Permissions

### Doctor
- ✅ Create radiology orders
- ✅ View reports
- ❌ Cannot schedule or capture images

### Receptionist (Radiology)
- ✅ View all orders
- ✅ Schedule appointments
- ❌ Cannot capture images or create reports

### Radiology Technologist
- ✅ View scheduled orders
- ✅ Capture and upload images
- ✅ Update order to "In Progress"
- ❌ Cannot create reports

### Radiologist
- ✅ View all imaging studies
- ✅ Review images
- ✅ Create reports
- ✅ Update status to "Completed" and "Reported"

### Admin
- ✅ Full access to all features
- ✅ Manage test master
- ✅ View analytics

---

## 🔧 Technical Implementation

### Frontend (React + Ant Design)
```
HMS/src/
├── pages/radiology/
│   ├── Radiology.jsx              # Main dashboard
│   ├── RadiologyTestMaster.jsx    # Test catalog management
│   ├── RadiologyOrders.jsx        # Orders list & scheduling
│   ├── RadiologyImaging.jsx       # Image capture interface
│   └── RadiologyReport.jsx        # Report viewing/creation
│
└── services/
    ├── RadiologyOrderService.js   # Order API calls
    ├── RadiologyTestService.js    # Test master API calls
    ├── RadiologyImagingService.js # Imaging API calls
    └── RadiologyReportService.js  # Report API calls
```

### Backend (Node.js + Express + Sequelize)
```
hmsbackend/src/
├── models/
│   ├── RadiologyTests.js          # Test master model
│   ├── RadiologyOrders.js         # Orders model
│   ├── RadiologyImaging.js        # Imaging model
│   └── RadiologyReports.js        # Reports model
│
├── controllers/
│   ├── RadiologyTestsController.js
│   ├── RadiologyOrdersController.js
│   ├── RadiologyImagingController.js
│   └── RadiologyReportsController.js
│
└── routes/
    ├── radiologyTestsRoutes.js
    ├── radiologyOrdersRoutes.js
    ├── radiologyImagingRoutes.js
    └── radiologyReportsRoutes.js
```

---

## 🚀 How to Use

### For Doctors:
1. During OPD/IPD consultation
2. Navigate to patient's radiology section
3. Click "Order Radiology Test"
4. Select test from dropdown
5. Enter clinical information
6. Submit order

### For Receptionists:
1. Open "Radiology Orders" page
2. Filter by status "Ordered"
3. Click "Schedule" on pending orders
4. Select date and time
5. Confirm schedule

### For Technologists:
1. Open "Radiology Orders" page
2. Filter by status "Scheduled"
3. Click "Capture" when patient arrives
4. Perform imaging
5. Upload images
6. Add technical notes
7. Save and complete

### For Radiologists:
1. Open "Radiology Orders" page
2. Filter by status "In Progress"
3. Review images
4. Click "Complete" after review
5. Click "Report" to create report
6. Enter findings and impression
7. Submit report

---

## 📊 Key Features

✅ **Complete Order Management** - Track orders from creation to reporting
✅ **Appointment Scheduling** - Schedule patients for imaging
✅ **Image Upload** - Upload and store multiple images per study
✅ **Status Tracking** - Real-time status updates
✅ **Report Generation** - Structured reporting with findings and impression
✅ **Multi-User Support** - Role-based access control
✅ **Integration** - Seamlessly integrates with OPD/IPD modules
✅ **Audit Trail** - Track all changes with timestamps

---

## 🔐 Security Features

- Role-based access control
- Hospital-level data isolation
- Secure image storage
- Audit logging for all actions
- User authentication required

---

## 📈 Future Enhancements

- DICOM image support
- AI-powered preliminary findings
- Mobile app for technologists
- SMS/Email notifications
- Integration with PACS systems
- Voice-to-text for reporting
- Template-based reporting
- Statistical analytics dashboard

---

## 🆘 Troubleshooting

### Order not appearing in list?
- Check if backend server is running
- Verify hospital_id matches
- Check browser console for errors

### Cannot upload images?
- Verify file format (jpg, png, dcm)
- Check file size limits
- Ensure proper permissions

### Report not saving?
- Verify all required fields filled
- Check radiologist ID is valid
- Ensure order status is "Completed"

---

## 📞 Support

For technical support or questions:
- Check backend logs: `hmsbackend/logs/`
- Check frontend console: Browser DevTools
- Review API responses in Network tab

---

**Last Updated:** January 2024
**Version:** 1.0.0
**Module:** Radiology Management System
