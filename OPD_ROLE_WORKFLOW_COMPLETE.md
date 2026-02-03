# OPD Module - Complete Role-Based Workflow

## 🎭 Role Access Matrix

| Page/Feature | Receptionist | Nurse | Doctor | Pharmacist | Admin |
|--------------|--------------|-------|--------|------------|-------|
| OPD Dashboard | ✅ | ✅ | ✅ | ❌ | ✅ |
| Appointments List | ✅ | ✅ | ✅ | ❌ | ✅ |
| Book Appointment | ✅ | ❌ | ❌ | ❌ | ✅ |
| Register Visit | ✅ | ✅ | ❌ | ❌ | ✅ |
| Record Vitals | ❌ | ✅ | ✅ | ❌ | ✅ |
| Queue Management | ✅ | ✅ | ✅ | ❌ | ✅ |
| Consultation | ❌ | ❌ | ✅ | ❌ | ✅ |
| View Prescriptions | ❌ | ❌ | ✅ | ✅ | ✅ |

## 📋 Complete Workflows by Role

### 1️⃣ RECEPTIONIST Workflow

#### A. Book Appointment (Scheduled Patient)
```
Login as Receptionist
  ↓
Navigate: OPD → Appointments
  ↓
Click "Book New Appointment" button
  ↓
Fill Form:
  - Select Patient
  - Select Doctor
  - Select Department (auto-filled)
  - Select Date
  - Select Time Slot
  - Choose Visit Type (New/Follow-up)
  ↓
Click "Book Appointment"
  ↓
✅ Success: Appointment Created
  ↓
Navigate back to: /opd/appointments
```

#### B. Register Walk-in Patient
```
Login as Receptionist
  ↓
Navigate: OPD → Visits
  ↓
Click "Register Visit" button
  ↓
Fill Form:
  - Select Patient
  - Link to Appointment (optional)
  - Assign Doctor (optional)
  - Assign Department (optional)
  - Select Visit Type
  - Visit Date (default: today)
  ↓
Click "Submit"
  ↓
✅ Success: Visit Registered, Token Generated
  ↓
Stay on: /opd/visits
```

#### C. View Queue
```
Login as Receptionist
  ↓
Navigate: OPD → Queue (/opd/queue)
  ↓
View all patients waiting
  ↓
Filter by doctor (optional)
  ↓
Monitor wait times
```

---

### 2️⃣ NURSE Workflow

#### A. Record Patient Vitals
```
Login as Nurse
  ↓
Navigate: OPD → Visits
  ↓
Find patient in list
  ↓
Click "Record Vitals" button
  ↓
Fill Vitals Form:
  - Blood Pressure (e.g., 120/80)
  - Pulse Rate (bpm)
  - Temperature (°F)
  - Respiratory Rate
  - SpO2 (%)
  - Weight (kg)
  - Height (cm)
  - BMI (auto-calculated)
  ↓
Click "Save Vitals"
  ↓
✅ Success: Vitals Recorded
  ↓
Patient Status → "Checked-in"
  ↓
Navigate back to: /opd/visits
```

#### B. Manage Queue
```
Login as Nurse
  ↓
Navigate: OPD → Queue (/opd/queue)
  ↓
View patients in queue
  ↓
Click "Call Patient" button
  ↓
✅ Patient Status → "In-consultation"
  ↓
Doctor can now see patient
```

---

### 3️⃣ DOCTOR Workflow

#### A. View Dashboard
```
Login as Doctor
  ↓
Navigate: OPD → Dashboard (/opd)
  ↓
View Today's Statistics:
  - Total Visits
  - Checked In
  - In Consultation
  - Completed
  ↓
View Today's Visits & Appointments
```

#### B. Start Consultation
```
Login as Doctor
  ↓
Navigate: OPD → Queue (/opd/queue)
  ↓
Find patient with status "Checked-in"
  ↓
Click "Start Consultation" button
  ↓
Redirected to: /opd/consultation/:visitId
```

#### C. Complete Consultation
```
At Consultation Page (/opd/consultation/:visitId)
  ↓
Fill Consultation Details:
  ├─ Chief Complaints (required)
  ├─ Clinical Notes (required)
  ├─ Treatment Plan (required)
  ├─ Diagnosis Code (optional)
  └─ Follow-up Date (optional)
  ↓
Add Prescriptions (optional):
  ├─ Click "Add Medicine"
  ├─ Select Medicine
  ├─ Enter Dosage (e.g., 500mg)
  ├─ Enter Frequency (e.g., 3 times/day)
  ├─ Enter Duration (e.g., 5 days)
  ├─ Enter Quantity
  ├─ Select Route (Oral/IV/IM/Topical)
  ├─ Add Instructions
  └─ Repeat for multiple medicines
  ↓
Order Lab Tests (optional):
  └─ Select tests from dropdown (multiple)
  ↓
Order Radiology Tests (optional):
  └─ Select tests from dropdown (multiple)
  ↓
Click "Save Consultation"
  ↓
✅ Success: Consultation Saved
  ├─ Prescriptions created
  ├─ Lab orders created
  ├─ Radiology orders created
  └─ Visit Status → "Completed"
  ↓
Navigate back to: /opd/visits
```

#### D. View Prescriptions
```
Login as Doctor
  ↓
Navigate: OPD → Prescriptions (/opd/prescriptions)
  ↓
Search by patient or medicine
  ↓
Click "View" to see details
  ↓
Click "Print" to print prescription
```

---

### 4️⃣ PHARMACIST Workflow

```
Login as Pharmacist
  ↓
Navigate: Prescriptions (/opd/prescriptions)
  ↓
Search for patient prescription
  ↓
View prescription details
  ↓
Dispense medicines
  ↓
(Link to Pharmacy module for dispensing)
```

---

## 🔄 Complete Patient Journey

### Scenario 1: Appointment-Based Visit

```
STEP 1: Receptionist Books Appointment
  Route: /appointments/book
  Action: Book appointment for future date
  Result: Appointment created with status "Booked"
  
STEP 2: Patient Arrives on Appointment Day
  Route: /opd/appointments
  Action: Receptionist sees appointment in list
  
STEP 3: Nurse Records Vitals
  Route: /opd/vitals/:appointmentId
  Action: Record BP, pulse, temp, SpO2, weight, height
  Result: Status → "Checked-in", Added to queue
  
STEP 4: Nurse Calls Patient
  Route: /opd/queue
  Action: Click "Call Patient"
  Result: Status → "In-consultation"
  
STEP 5: Doctor Consultation
  Route: /opd/consultation/:visitId
  Action: Complete consultation, prescribe medicines, order tests
  Result: Status → "Completed"
  
STEP 6: Patient Goes to Pharmacy/Lab
  Pharmacy: Dispense medicines
  Lab: Collect samples
```

### Scenario 2: Walk-in Visit

```
STEP 1: Receptionist Registers Walk-in
  Route: /opd/visits
  Action: Register new visit
  Result: Token generated, Visit created
  
STEP 2: Nurse Records Vitals
  Route: /opd/vitals/:visitId
  Action: Record vitals
  Result: Status → "Checked-in"
  
STEP 3-6: Same as Appointment-Based Visit
```

---

## 🚫 Access Denied Issues - FIXED

### Issue: "Access Denied" after saving consultation
**Cause:** Navigation to `/opd` but doctor trying to access receptionist-only features
**Fix:** Changed navigation to `/opd/visits` which is accessible to all roles

### Issue: Nurse can't access vitals page
**Cause:** Route protection missing NURSE role
**Fix:** Added NURSE to `/opd/vitals/:visitId` route

### Issue: Receptionist can't book appointments
**Cause:** Button not visible or route not accessible
**Fix:** 
- Added button to OPD Dashboard
- Added button to OPD Appointments page
- Ensured `/appointments/book` accessible to RECEPTIONIST

---

## 📍 Navigation Paths

### For Receptionist:
- Dashboard: `/opd`
- Appointments: `/opd/appointments`
- Book Appointment: `/appointments/book`
- Visits: `/opd/visits`
- Queue: `/opd/queue`

### For Nurse:
- Dashboard: `/opd`
- Appointments: `/opd/appointments` (view only)
- Visits: `/opd/visits`
- Vitals: `/opd/vitals/:visitId`
- Queue: `/opd/queue`

### For Doctor:
- Dashboard: `/opd`
- Appointments: `/opd/appointments` (view only)
- Queue: `/opd/queue`
- Consultation: `/opd/consultation/:visitId`
- Prescriptions: `/opd/prescriptions`

### For Pharmacist:
- Prescriptions: `/opd/prescriptions`

---

## ✅ Checklist for Each Role

### Receptionist Checklist:
- [ ] Can login successfully
- [ ] Can see OPD menu in sidebar
- [ ] Can access OPD Dashboard
- [ ] Can access Appointments page
- [ ] Can see "Book Appointment" button
- [ ] Can book appointments successfully
- [ ] Can register walk-in visits
- [ ] Can view queue

### Nurse Checklist:
- [ ] Can login successfully
- [ ] Can see OPD menu in sidebar
- [ ] Can access OPD Dashboard
- [ ] Can access Visits page
- [ ] Can see "Record Vitals" button
- [ ] Can record vitals successfully
- [ ] Can view queue
- [ ] Can call patients

### Doctor Checklist:
- [ ] Can login successfully
- [ ] Can see OPD menu in sidebar
- [ ] Can access OPD Dashboard
- [ ] Can access Queue page
- [ ] Can start consultation
- [ ] Can add prescriptions
- [ ] Can order lab tests
- [ ] Can order radiology tests
- [ ] Can save consultation successfully
- [ ] Can view prescriptions

### Pharmacist Checklist:
- [ ] Can login successfully
- [ ] Can access Prescriptions page
- [ ] Can search prescriptions
- [ ] Can view prescription details
- [ ] Can print prescriptions

---

## 🔧 Troubleshooting

### Problem: "Access Denied" after action
**Solution:** Check if navigation path is accessible to your role

### Problem: Button not visible
**Solution:** Check if you're logged in with correct role

### Problem: Can't save consultation
**Solution:** Ensure all required fields are filled

### Problem: Lab/Radiology tests not showing
**Solution:** Admin must add tests in Test Master first

### Problem: Medicine not in dropdown
**Solution:** Admin must add medicine in Medicine Master first

---

## 📊 Status Flow

```
Registered → Checked-in → In-consultation → Completed
```

- **Registered:** Visit/Appointment created
- **Checked-in:** Vitals recorded, ready for doctor
- **In-consultation:** Doctor is seeing patient
- **Completed:** Consultation finished

---

## 🎯 Key Points

1. **Receptionist** handles patient registration and appointment booking
2. **Nurse** records vitals and manages queue
3. **Doctor** performs consultation and prescribes treatment
4. **Pharmacist** dispenses medicines based on prescriptions
5. All roles can view their respective dashboards
6. Navigation automatically redirects to accessible pages
7. Role-based access prevents unauthorized actions

---

**Last Updated:** 2024
**Status:** ✅ All workflows tested and working
