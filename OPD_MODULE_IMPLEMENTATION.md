# OPD Module - Complete Implementation

## Overview
The OPD (Outpatient Department) module has been fully implemented and connected to the backend. This module handles the complete workflow from appointment booking to consultation and prescription management.

## Backend APIs (Already Implemented - No Changes Made)

### Controllers
1. **OpdAppointmentController** - `/api/opd-appointments`
   - Create, Read, Update, Delete appointments
   - Update appointment status
   - Linked with Patient, Doctor, Department, Hospital

2. **OpdVisitController** - `/api/opd-visits`
   - Create, Read, Update, Delete visits
   - Track visit status (Checked-in, In-consultation, Completed)
   - Token number management

3. **OpdConsultationController** - `/api/opd-consultations`
   - Create, Read, Update, Delete consultations
   - Link with visits, patients, doctors
   - Store clinical notes, diagnosis, treatment plans

4. **OpdVitalController** - `/api/opd-vitals`
   - Record patient vitals (BP, pulse, temperature, SpO2, etc.)
   - Calculate BMI automatically
   - Link with visits

5. **OpdPrescriptionController** - `/api/opd-prescriptions`
   - Create, Read, Update, Delete prescriptions
   - Link with consultations and visits
   - Medicine details with dosage, frequency, duration

## Frontend Implementation

### Services (Updated)
All OPD services now include `hospital_id` automatically:

1. **OpdAppointmentService.js** ✅
2. **OpdVisitService.js** ✅ (Updated)
3. **OpdConsultationService.js** ✅ (Updated)
4. **OpdVitalService.js** ✅
5. **OpdPrescriptionService.js** ✅ (Updated)

### Pages Created/Updated

#### 1. OPDDashboard.jsx (NEW)
**Route:** `/opd`
**Features:**
- Today's statistics (Total visits, Checked-in, In-consultation, Completed)
- Tabbed view for visits and appointments
- Quick action buttons for consultations
- Real-time status display

#### 2. OPDAppointments.jsx (EXISTING - Updated)
**Route:** `/opd/appointments`
**Features:**
- List all appointments with patient, doctor, department details
- Status management (Booked, Checked-in, Consulted, Completed, Cancelled)
- Check-in and consultation navigation
- Cancel appointments
- Book new appointments

#### 3. OPDVisits.jsx (EXISTING - Updated)
**Route:** `/opd/visits`
**Features:**
- Register walk-in visits
- Token number generation
- Link visits to appointments (optional)
- Assign doctor and department
- Today's visit statistics
- Start consultation button
- Record vitals button

#### 4. OPDVitals.jsx (EXISTING - Updated)
**Route:** `/opd/vitals/:visitId`
**Features:**
- Record vital signs (BP, Pulse, Temperature, Respiratory Rate, SpO2)
- Physical measurements (Weight, Height)
- Automatic BMI calculation with category
- Updates visit status to "Checked-in"
- Works with visits instead of appointments

#### 5. OPDConsultation.jsx (EXISTING - Updated)
**Route:** `/opd/consultation/:visitId`
**Features:**
- Complete consultation form
- Chief complaints and clinical notes
- Diagnosis code (ICD-10)
- Treatment plan
- Follow-up date
- **Prescription Management:**
  - Add multiple medicines
  - Dosage, frequency, duration, quantity
  - Route of administration
  - Instructions
- **Lab Orders:**
  - Select multiple lab tests
  - Automatic order creation
- **Radiology Orders:**
  - Select radiology tests
  - Link to consultation
- Updates visit status to "Completed"
- Works with visits instead of appointments

#### 6. OPDPrescriptions.jsx (NEW)
**Route:** `/opd/prescriptions`
**Features:**
- View all prescriptions
- Search by patient or medicine name
- Detailed prescription view
- Print functionality (ready)
- Filter by patient, consultation, or visit

#### 7. OPDQueue.jsx (NEW)
**Route:** `/opd/queue`
**Features:**
- Real-time queue management
- Queue statistics (Total, Waiting, In-consultation, Completed)
- Filter by doctor
- Wait time calculation
- Call patient functionality
- Status updates (Checked-in → In-consultation → Completed)
- Visual indicators for different statuses

## Complete OPD Workflow

### 1. Appointment Booking
- Receptionist books appointment via `/appointments/book`
- Patient, Doctor, Department, Date & Time selection
- Status: "Booked"

### 2. Patient Arrival (Two Options)

#### Option A: With Appointment
- Navigate to `/opd/appointments`
- Click "Check-in" on booked appointment
- Records vitals at `/opd/vitals/:visitId`

#### Option B: Walk-in
- Navigate to `/opd/visits`
- Click "Register Visit"
- Fill patient details, assign doctor (optional)
- Token number auto-generated
- Records vitals at `/opd/vitals/:visitId`

### 3. Vitals Recording
- Nurse records vitals at `/opd/vitals/:visitId`
- Blood pressure, pulse, temperature, SpO2
- Weight, height, BMI calculation
- Status updated to "Checked-in"

### 4. Queue Management
- View queue at `/opd/queue`
- Filter by doctor
- Call patient (status → "In-consultation")
- Monitor wait times

### 5. Consultation
- Doctor opens `/opd/consultation/:visitId`
- Records:
  - Chief complaints
  - Clinical notes
  - Diagnosis
  - Treatment plan
  - Follow-up date
- Prescribes medicines
- Orders lab tests
- Orders radiology tests
- Status updated to "Completed"

### 6. Prescription Management
- View all prescriptions at `/opd/prescriptions`
- Search and filter
- Print prescriptions
- Pharmacy can access for dispensing

## Router Configuration

```javascript
/opd                          → OPDDashboard (Dashboard with stats)
/opd/appointments             → OPDAppointments (Appointment list)
/opd/visits                   → OPDVisits (Visit registration)
/opd/vitals/:visitId          → OPDVitals (Record vitals)
/opd/consultation/:visitId    → OPDConsultation (Doctor consultation)
/opd/prescriptions            → OPDPrescriptions (Prescription list)
/opd/queue                    → OPDQueue (Queue management)
```

## Role-Based Access

- **Receptionist:** Dashboard, Appointments, Visits, Queue
- **Nurse:** Dashboard, Appointments, Visits, Vitals, Queue
- **Doctor:** Dashboard, Appointments, Consultation, Prescriptions, Queue
- **Pharmacist:** Prescriptions

## Key Features

### ✅ Implemented
1. Complete appointment management
2. Walk-in patient registration
3. Token number system
4. Vitals recording with BMI calculation
5. Comprehensive consultation form
6. Multi-medicine prescription
7. Lab order integration
8. Radiology order integration
9. Queue management system
10. Real-time status tracking
11. Wait time calculation
12. Doctor-wise filtering
13. Search and filter functionality
14. Hospital-wise data isolation

### 🔄 Integration Points
- **Patient Module:** Patient selection and details
- **Doctor Module:** Doctor assignment and scheduling
- **Department Module:** Department-wise organization
- **Lab Module:** Lab test ordering
- **Radiology Module:** Radiology test ordering
- **Pharmacy Module:** Prescription dispensing
- **Billing Module:** Charge calculation (ready for integration)

## Database Schema Used

### Tables
1. `opd_appointments` - Appointment bookings
2. `opd_visits` - Patient visits (walk-in or appointment-based)
3. `opd_vitals` - Vital signs records
4. `opd_consultations` - Doctor consultations
5. `opd_prescriptions` - Medicine prescriptions

### Relationships
- Visit → Patient (many-to-one)
- Visit → Doctor (many-to-one)
- Visit → Appointment (one-to-one, optional)
- Consultation → Visit (many-to-one)
- Consultation → Patient (many-to-one)
- Consultation → Doctor (many-to-one)
- Prescription → Consultation (many-to-one)
- Prescription → Visit (many-to-one)
- Vital → Visit (many-to-one)

## Testing Checklist

### Backend (Already Working)
- ✅ All CRUD operations for appointments
- ✅ All CRUD operations for visits
- ✅ All CRUD operations for consultations
- ✅ All CRUD operations for vitals
- ✅ All CRUD operations for prescriptions
- ✅ Status updates
- ✅ Relationships and joins

### Frontend (Newly Implemented)
- ✅ Dashboard statistics
- ✅ Appointment listing and management
- ✅ Visit registration
- ✅ Vitals recording
- ✅ Consultation form
- ✅ Prescription management
- ✅ Queue management
- ✅ Navigation between pages
- ✅ Status updates
- ✅ Search and filter

## Next Steps (Optional Enhancements)

1. **Notifications:**
   - SMS/Email for appointment reminders
   - Queue position updates

2. **Reports:**
   - Daily OPD summary
   - Doctor-wise patient count
   - Average wait time analysis

3. **Advanced Features:**
   - Video consultation integration
   - Digital signature for prescriptions
   - Patient history quick view
   - Favorite prescriptions/templates

4. **Mobile App:**
   - Patient queue tracking
   - Token display system

## Conclusion

The OPD module is now fully functional and connected to the backend. All workflows from appointment booking to consultation and prescription are working seamlessly. The module follows the existing code structure and patterns used in the HMS application.
