# 🏥 Hospital Management System (HMS) - Complete Story & Workflow Guide

## 📖 Table of Contents
1. [System Overview](#system-overview)
2. [Architecture](#architecture)
3. [Complete Patient Journey](#complete-patient-journey)
4. [Module-wise Workflows](#module-wise-workflows)
5. [User Roles & Permissions](#user-roles--permissions)
6. [Setup & Installation](#setup--installation)
7. [Testing Guide](#testing-guide)
8. [API Documentation](#api-documentation)

---

## 🎯 System Overview

The Hospital Management System (HMS) is a comprehensive healthcare management solution that handles the complete patient lifecycle from registration to discharge. It integrates multiple departments and workflows into a unified system.

### 🏗️ What This System Does

**For Patients:**
- Register as new patient or return as existing patient
- Book appointments with doctors
- Get consultations, prescriptions, and lab tests
- Receive medicines from pharmacy
- Pay bills and get receipts
- Access medical records and reports

**For Hospital Staff:**
- Manage patient registrations and visits
- Handle doctor schedules and appointments
- Process consultations and prescriptions
- Manage inventory and pharmacy operations
- Generate bills and process payments
- Track equipment and maintenance
- Generate comprehensive reports

---

## 🏗️ Architecture

### Frontend (React + Vite)
```
HMS/
├── src/
│   ├── components/          # Reusable UI components
│   ├── pages/              # Main application pages
│   │   ├── auth/           # Login & authentication
│   │   ├── dashboard/      # Main dashboard
│   │   ├── patients/       # Patient management
│   │   ├── opd/           # Outpatient department
│   │   ├── ipd/           # Inpatient department
│   │   ├── pharmacy/       # Pharmacy operations
│   │   ├── lab/           # Laboratory management
│   │   ├── billing/       # Billing & payments
│   │   ├── inventory/     # Inventory management
│   │   └── admin/         # Administrative functions
│   ├── services/          # API service calls
│   └── utils/             # Helper functions
```

### Backend (Node.js + Express + MySQL)
```
hmsbackend/
├── src/
│   ├── controllers/       # Business logic
│   ├── models/           # Database models (Sequelize)
│   ├── routes/           # API endpoints
│   ├── middleware/       # Authentication & validation
│   └── migrations/       # Database schema
```

### Database (MySQL)
- **65 Tables** covering all hospital operations
- **Relationships** between patients, doctors, appointments, prescriptions, etc.
- **Audit trails** for all critical operations

---

## 🚶‍♀️ Complete Patient Journey

### 📋 Scenario: New Patient Visit

**Patient:** Sarah Johnson (28 years old)  
**Problem:** Severe headache for 2 days  
**Status:** First-time visitor  

### Step-by-Step Journey:

#### 🕐 **8:45 AM - Patient Arrives**
```
Patient walks into hospital reception
Patient: "Hello, I need to see a doctor"
Receptionist: "Good morning! Have you visited our hospital before?"
Patient: "No, this is my first time"
```

#### 🔷 **Step 1: Patient Registration (8:45-8:55 AM)**

**Receptionist Actions:**
1. Opens Patient Registration page (`/patients`)
2. Clicks "Add New Patient" button
3. Fills registration form with patient details

**System Actions:**
- Creates patient record in database
- Generates unique UHID: `HMS-2024-001234`
- Stores personal, contact, and emergency information

**Form Fields:**
```
Personal Info:
├── First Name: Sarah
├── Last Name: Johnson
├── Date of Birth: 15/03/1996
├── Age: 28 (auto-calculated)
├── Gender: Female
├── Blood Group: O+
└── Marital Status: Single

Contact Info:
├── Phone: +91 9876543210
├── Email: sarah.j@email.com
├── Address: 123, MG Road, Bangalore
└── Pincode: 560001

Emergency Contact:
├── Name: John Johnson (Father)
└── Phone: +91 9876543211
```

**✅ Result:** Patient registered with UHID `HMS-2024-001234`

#### 🔷 **Step 2: OPD Visit Registration (8:55-9:00 AM)**

**Receptionist Actions:**
1. Opens OPD Visits page (`/opd/visits`)
2. Clicks "Register Visit" button
3. Selects patient and doctor

**Visit Details:**
```
Patient: Sarah Johnson (HMS-2024-001234)
Visit Type: Walk-in
Doctor: Dr. Priya Sharma (General Medicine)
Department: General Medicine
Visit Date: Today
Token Number: #8 (auto-generated)
```

**✅ Result:** Visit registered, Token #8 generated, Status: "Registered"

#### 🔷 **Step 3: Vitals Recording (9:05-9:15 AM)**

**Nurse Actions:**
1. Calls Token #8 from waiting area
2. Opens OPD Visits page
3. Finds Token #8, clicks "Record Vitals"
4. Measures and records vital signs

**Vitals Recorded:**
```
Blood Pressure: 125/82 mmHg
Pulse Rate: 78 bpm
Temperature: 98.4°F
Respiratory Rate: 16 breaths/min
SpO2: 98%
Weight: 62 kg
Height: 165 cm
BMI: 22.8 (Normal)
```

**✅ Result:** Vitals recorded, Status changed to "Checked-in"

#### 🔷 **Step 4: Queue Management (9:20 AM)**

**Queue Display:**
```
OPD Queue - Dr. Priya Sharma
┌──────┬────────┬─────────────────┬──────────┬───────────────┐
│Queue │ Token  │ Patient         │ Status   │ Wait Time     │
├──────┼────────┼─────────────────┼──────────┼───────────────┤
│  1   │  #5    │ Raj Kumar       │Completed │ -             │
│  2   │  #6    │ Meena Patel     │In-consult│ 15 min        │
│  3   │  #7    │ Amit Singh      │Checked-in│ 20 min        │
│  4   │  #8    │ Sarah Johnson   │Checked-in│ 5 min         │
└──────┴────────┴─────────────────┴──────────┴───────────────┘
```

**✅ Result:** Patient in queue, waiting for consultation

#### 🔷 **Step 5: Doctor Consultation (9:40-9:55 AM)**

**Doctor Actions:**
1. Calls Token #8 to consultation room
2. Opens consultation form
3. Reviews patient vitals
4. Conducts examination
5. Records diagnosis and treatment

**Consultation Details:**
```
Chief Complaints:
"Severe headache on right side for 2 days, nausea"

Clinical Notes:
"Patient presents with unilateral headache, right-sided, 
throbbing in nature. Associated with nausea. No fever, 
no vision changes. BP: 125/82 mmHg (normal). 
Neurological examination normal. Likely migraine."

Diagnosis: G43.1 (Migraine with aura)

Treatment Plan:
"Pain management with analgesics, rest in dark room, 
avoid triggers (stress, bright lights). Follow up if 
symptoms persist or worsen."
```

**Prescriptions:**
```
1. Paracetamol 650mg
   - Dosage: 3 times daily after meals
   - Duration: 3 days
   - Quantity: 9 tablets

2. Domperidone 10mg (for nausea)
   - Dosage: 3 times daily, 30 min before meals
   - Duration: 3 days
   - Quantity: 9 tablets

3. Sumatriptan 50mg (migraine specific)
   - Dosage: When needed (max 2 per day)
   - Duration: 5 days
   - Quantity: 5 tablets
```

**Lab Tests Ordered:**
```
1. CBC (Complete Blood Count) - ₹300
2. ESR (Erythrocyte Sedimentation Rate) - ₹150
3. Blood Sugar (Fasting) - ₹100
Total Lab Charges: ₹550
```

**✅ Result:** Consultation completed, prescriptions and lab orders generated

#### 🔷 **Step 6: Pharmacy (10:00-10:10 AM)**

**Pharmacist Actions:**
1. Patient presents Token #8
2. Opens Prescriptions page (`/opd/prescriptions`)
3. Searches for patient's prescription
4. Dispenses medicines with instructions

**Medicine Dispensing:**
```
1. Paracetamol 650mg - 9 tablets - ₹45
   Instructions: "Take 1 tablet 3 times after meals"

2. Domperidone 10mg - 9 tablets - ₹90
   Instructions: "Take 1 tablet 3 times, 30 min before meals"

3. Sumatriptan 50mg - 5 tablets - ₹250
   Instructions: "Take only when headache starts, max 2 per day"

Total Medicine Bill: ₹385
```

**✅ Result:** Medicines dispensed with proper instructions

#### 🔷 **Step 7: Laboratory (10:15-10:25 AM)**

**Lab Technician Actions:**
1. Patient presents Token #8
2. Opens Lab Orders system
3. Collects blood samples
4. Labels samples with batch numbers

**Sample Collection:**
```
Tests: CBC, ESR, Blood Sugar
Sample Type: Blood
Collection Time: 10:20 AM
Expected Results: 2:00 PM
Delivery Method: WhatsApp to +91 9876543210

Lab Bill: ₹550
```

**✅ Result:** Blood samples collected, results scheduled

#### 🔷 **Step 8: Billing & Payment (10:30-10:40 AM)**

**Billing Staff Actions:**
1. Consolidates all charges
2. Generates final bill
3. Processes payment

**Final Bill:**
```
┌─────────────────────────────────────────────────────────────┐
│                    FINAL BILL                                │
├─────────────────────────────────────────────────────────────┤
│ Patient: Sarah Johnson                                      │
│ UHID: HMS-2024-001234                                       │
│ Token: #8                                                   │
│ Date: Today                                                 │
│ Doctor: Dr. Priya Sharma                                    │
│                                                             │
│ CHARGES:                                                    │
│ ─────────────────────────────────────────────────────────  │
│ 1. Registration Fee (New Patient)      ₹100                │
│ 2. Consultation Fee                    ₹500                │
│ 3. Medicines                           ₹385                │
│ 4. Lab Tests                           ₹550                │
│ ─────────────────────────────────────────────────────────  │
│                                                             │
│ SUBTOTAL:                              ₹1,535              │
│ GST (5%):                              ₹77                 │
│ ─────────────────────────────────────────────────────────  │
│ TOTAL AMOUNT:                          ₹1,612              │
└─────────────────────────────────────────────────────────────┘
```

**✅ Result:** Payment completed, receipt generated

#### 🔷 **Step 9: Patient Discharge (10:45 AM)**

**Patient Receives:**
- ✅ Medicines with instructions
- ✅ Prescription copy
- ✅ Payment receipt
- ✅ Lab collection confirmation
- ✅ Follow-up instructions

**Doctor's Instructions:**
1. Take medicines as prescribed
2. Rest in dark, quiet room
3. Avoid bright lights and loud sounds
4. Drink plenty of water
5. Collect lab reports after 2 PM
6. Return if headache worsens
7. Follow-up after 7 days if needed

**✅ Result:** Patient discharged successfully

#### 🔷 **Later: Lab Results (2:15 PM)**

**Lab Actions:**
1. Complete all tests
2. Doctor reviews and approves results
3. Generate report
4. Send via WhatsApp

**✅ Result:** Lab results delivered to patient

---

## 🏥 Module-wise Workflows

### 👥 Patient Management
```
Registration → UHID Generation → Medical History → Insurance Details
```

### 📅 Appointment System
```
Doctor Schedules → Slot Booking → Confirmation → Reminders
```

### 🏥 OPD (Outpatient Department)
```
Visit Registration → Vitals → Queue → Consultation → Prescription → Discharge
```

### 🛏️ IPD (Inpatient Department)
```
Admission → Bed Assignment → Daily Care → Progress Notes → Discharge Summary
```

### 💊 Pharmacy Management
```
Medicine Master → Inventory → Prescription Processing → Dispensing → Stock Update
```

### 🔬 Laboratory Management
```
Test Master → Order Processing → Sample Collection → Result Entry → Report Generation
```

### 📊 Radiology Management
```
Test Scheduling → Imaging → Report Generation → Doctor Review
```

### 💰 Billing System
```
Charge Master → Service Billing → Payment Processing → Insurance Claims → Refunds
```

### 📦 Inventory Management
```
Vendor Management → Purchase Orders → Goods Receipt → Stock Management → Issue/Return
```

### ⚙️ Equipment Management
```
Equipment Master → Maintenance Scheduling → Service Records → Calibration Tracking
```

---

## 👤 User Roles & Permissions

### 🔐 Admin
**Full System Access:**
- User management
- Doctor management
- Department setup
- Charge master
- System configuration
- Reports and analytics

### 👨‍⚕️ Doctor
**Clinical Access:**
- Patient consultations
- Prescription writing
- Lab/radiology orders
- Medical history review
- Appointment management

### 👩‍⚕️ Nurse
**Patient Care Access:**
- Vitals recording
- Patient queue management
- IPD daily care
- Medicine administration
- Progress notes

### 🏥 Receptionist
**Front Office Access:**
- Patient registration
- Appointment booking
- Visit registration
- Basic billing
- Queue management

### 💊 Pharmacist
**Pharmacy Access:**
- Medicine dispensing
- Inventory management
- Stock tracking
- Sales reporting

### 🔬 Lab Technician
**Laboratory Access:**
- Sample collection
- Test processing
- Result entry
- Report generation

### 💰 Billing Staff
**Financial Access:**
- Bill generation
- Payment processing
- Insurance claims
- Refund management

---

## 🚀 Setup & Installation

### Prerequisites
- Node.js (v16 or higher)
- MySQL (v8.0 or higher)
- Git

### Backend Setup
```bash
# Navigate to backend directory
cd hmsbackend

# Install dependencies
npm install

# Configure environment
cp .env.example .env
# Edit .env with your database credentials

# Run migrations
npm run migrate

# Seed initial data
npx sequelize-cli db:seed:all

# Start backend server
npm start
```

### Frontend Setup
```bash
# Navigate to frontend directory
cd HMS

# Install dependencies
npm install

# Start development server
npm run dev
```

### Quick Start (Windows)
```bash
# Use batch files for quick startup
start-servers.bat  # Starts both frontend and backend
```

### Database Configuration
```env
DB_HOST=localhost
DB_PORT=3306
DB_NAME=hms_db
DB_USER=root
DB_PASSWORD=your_password
```

---

## 🧪 Testing Guide

### Login Credentials

**Admin Account:**
```
Email: admin@hospital.com
Password: password123
Role: Admin
```

**Doctor Accounts:**
```
Dr. Sarah Johnson (Cardiologist)
Email: sarah.johnson@hospital.com
Password: password123

Dr. Michael Chen (Neurologist)
Email: michael.chen@hospital.com
Password: password123

Dr. Priya Sharma (Pediatrician)
Email: priya.sharma@hospital.com
Password: password123
```

**Staff Accounts:**
```
Nurse: sarah.nurse@hospital.com / password123
Receptionist: john.reception@hospital.com / password123
```

### Testing Workflow

#### 1. **Admin Testing**
- Login as admin
- Navigate to `/admin/doctors` - View all doctors
- Navigate to `/admin/schedules` - Manage doctor schedules
- Navigate to `/admin/users` - User management
- Navigate to `/patients` - Patient management

#### 2. **Doctor Testing**
- Login as doctor
- View dashboard with appointments
- Access OPD consultation features
- Review patient medical history

#### 3. **Receptionist Testing**
- Login as receptionist
- Register new patients
- Book appointments
- Manage OPD visits

#### 4. **Complete Patient Flow Testing**
- Register new patient
- Create OPD visit
- Record vitals
- Conduct consultation
- Dispense medicines
- Process billing

---

## 📡 API Documentation

### Base URL
```
http://localhost:3000/api
```

### Authentication
```javascript
// Login
POST /auth/login
{
  "email": "user@hospital.com",
  "password": "password123"
}

// Response
{
  "token": "jwt_token_here",
  "user": {
    "id": 1,
    "email": "user@hospital.com",
    "role": "Admin"
  }
}
```

### Patient Management
```javascript
// Get all patients
GET /patients

// Create new patient
POST /patients
{
  "first_name": "John",
  "last_name": "Doe",
  "date_of_birth": "1990-01-01",
  "gender": "Male",
  "mobile_number": "+91 9876543210"
}

// Get patient by ID
GET /patients/:id

// Update patient
PUT /patients/:id

// Delete patient
DELETE /patients/:id
```

### OPD Management
```javascript
// Register OPD visit
POST /opd-visits
{
  "patient_id": 1,
  "doctor_id": 1,
  "visit_type": "Walk-in",
  "visit_date": "2024-01-15"
}

// Record vitals
POST /opd-vitals
{
  "visit_id": 1,
  "blood_pressure": "120/80",
  "pulse_rate": 72,
  "temperature": 98.6
}

// Create consultation
POST /opd-consultations
{
  "visit_id": 1,
  "chief_complaints": "Headache",
  "clinical_notes": "Patient examination notes",
  "diagnosis": "Migraine"
}
```

### Prescription Management
```javascript
// Create prescription
POST /opd-prescriptions
{
  "consultation_id": 1,
  "medicine_id": 1,
  "dosage": "500mg",
  "frequency": "3 times daily",
  "duration": "5 days"
}
```

### Lab Management
```javascript
// Create lab order
POST /lab-orders
{
  "patient_id": 1,
  "doctor_id": 1,
  "tests": [
    {"test_id": 1, "test_name": "CBC"},
    {"test_id": 2, "test_name": "Blood Sugar"}
  ]
}
```

---

## 📊 Database Schema

### Key Tables

#### Patients
```sql
CREATE TABLE patients (
  id INT PRIMARY KEY AUTO_INCREMENT,
  uhid VARCHAR(20) UNIQUE,
  first_name VARCHAR(100),
  last_name VARCHAR(100),
  date_of_birth DATE,
  gender ENUM('Male', 'Female', 'Other'),
  mobile_number VARCHAR(15),
  email VARCHAR(100),
  address_line1 TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

#### OPD Visits
```sql
CREATE TABLE opd_visits (
  id INT PRIMARY KEY AUTO_INCREMENT,
  patient_id INT,
  doctor_id INT,
  visit_date DATE,
  token_number VARCHAR(10),
  status ENUM('Registered', 'Checked-in', 'In-consultation', 'Completed'),
  FOREIGN KEY (patient_id) REFERENCES patients(id),
  FOREIGN KEY (doctor_id) REFERENCES doctors(id)
);
```

#### Consultations
```sql
CREATE TABLE opd_consultations (
  id INT PRIMARY KEY AUTO_INCREMENT,
  visit_id INT,
  chief_complaints TEXT,
  clinical_notes TEXT,
  diagnosis VARCHAR(500),
  treatment_plan TEXT,
  follow_up_date DATE,
  FOREIGN KEY (visit_id) REFERENCES opd_visits(id)
);
```

---

## 🔧 System Features

### ✅ Implemented Features

**Patient Management:**
- ✅ Patient registration with UHID generation
- ✅ Medical history tracking
- ✅ Insurance information management
- ✅ Emergency contact details

**OPD Management:**
- ✅ Visit registration and token system
- ✅ Vitals recording
- ✅ Queue management
- ✅ Doctor consultations
- ✅ Prescription management

**Pharmacy:**
- ✅ Medicine master data
- ✅ Prescription processing
- ✅ Stock management
- ✅ Sales tracking

**Laboratory:**
- ✅ Test master setup
- ✅ Order processing
- ✅ Sample tracking
- ✅ Result management

**Billing:**
- ✅ Charge master
- ✅ Bill generation
- ✅ Payment processing
- ✅ Receipt generation

**Inventory:**
- ✅ Vendor management
- ✅ Purchase orders
- ✅ Goods receipt
- ✅ Stock tracking

**Administration:**
- ✅ User management
- ✅ Role-based access
- ✅ Doctor schedules
- ✅ Department management

### 🚀 Advanced Features

**Reporting:**
- Patient visit reports
- Doctor performance analytics
- Revenue reports
- Inventory reports
- Lab test statistics

**Integration:**
- WhatsApp notifications
- Email alerts
- PDF report generation
- Barcode scanning support

**Security:**
- JWT authentication
- Role-based permissions
- Audit trails
- Data encryption

---

## 🎯 Business Benefits

### For Hospital Administration
- **Streamlined Operations:** Unified system for all departments
- **Cost Reduction:** Reduced paperwork and manual processes
- **Better Analytics:** Comprehensive reporting and insights
- **Compliance:** Audit trails and regulatory compliance

### For Medical Staff
- **Efficient Workflows:** Quick access to patient information
- **Better Patient Care:** Complete medical history at fingertips
- **Time Savings:** Automated processes and digital records
- **Collaboration:** Easy communication between departments

### For Patients
- **Better Experience:** Reduced waiting times and clear processes
- **Digital Records:** Access to medical history and reports
- **Transparency:** Clear billing and treatment information
- **Convenience:** Online appointment booking and notifications

---

## 🔮 Future Enhancements

### Planned Features
- **Mobile App:** Patient and doctor mobile applications
- **Telemedicine:** Video consultation capabilities
- **AI Integration:** Diagnostic assistance and predictive analytics
- **IoT Integration:** Medical device connectivity
- **Advanced Reporting:** Business intelligence dashboards

### Technical Improvements
- **Microservices:** Break down into smaller services
- **Cloud Deployment:** AWS/Azure deployment
- **Performance Optimization:** Caching and database optimization
- **Security Enhancement:** Advanced security measures

---

## 📞 Support & Maintenance

### Getting Help
- **Documentation:** Comprehensive user manuals
- **Training:** Staff training programs
- **Support:** 24/7 technical support
- **Updates:** Regular system updates and patches

### System Maintenance
- **Database Backups:** Automated daily backups
- **Performance Monitoring:** System health monitoring
- **Security Updates:** Regular security patches
- **Data Migration:** Smooth upgrade processes

---

## 📝 Conclusion

The Hospital Management System provides a complete solution for modern healthcare facilities. It streamlines operations, improves patient care, and provides valuable insights for better decision-making.

**Key Success Factors:**
- ✅ Complete patient lifecycle management
- ✅ Integrated departmental workflows
- ✅ Role-based access control
- ✅ Comprehensive reporting
- ✅ Scalable architecture
- ✅ User-friendly interface

**Ready to Use:** The system is fully functional and ready for deployment in healthcare facilities of all sizes.

---

*This documentation provides a complete understanding of the Hospital Management System. For specific technical details or customization requirements, please refer to the individual module documentation files.*