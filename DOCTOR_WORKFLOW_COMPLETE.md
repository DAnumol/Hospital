# 🏥 COMPLETE DOCTOR WORKFLOW DOCUMENTATION

## 📋 SYSTEM ARCHITECTURE

### **Employee vs Doctor - Key Difference**

```
┌─────────────────────────────────────────────────────────────┐
│                    EMPLOYEE TABLE                            │
├─────────────────────────────────────────────────────────────┤
│ Purpose: General hospital staff                             │
│ Examples: Nurses, Receptionists, Lab Technicians           │
│ Login: Via User table (employee_id link)                   │
│ Frontend: /employees                                        │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│                     DOCTOR TABLE                             │
├─────────────────────────────────────────────────────────────┤
│ Purpose: Medical practitioners only                         │
│ Examples: Cardiologists, Neurologists, Surgeons            │
│ Special Fields: registration_number, specialization        │
│ Login: Via User table (doctor_id link) ✅ NEW              │
│ Frontend: /admin/doctors ✅ NEW                             │
└─────────────────────────────────────────────────────────────┘
```

---

## 🔐 LOGIN SYSTEM (UPDATED)

### **User Table Structure**
```sql
users
├── id (primary key)
├── name
├── email
├── password (hashed)
├── role (admin, doctor, nurse, receptionist, etc.)
├── employee_id (nullable) → links to employees table
├── doctor_id (nullable) → links to doctors table ✅ NEW
└── hospital_id → links to hospitals table
```

### **How Login Works:**

1. **For Staff (Nurses, Receptionist, etc.)**
   ```
   Employee created → User created with employee_id
   Login → User table checks employee_id → Returns employee data
   ```

2. **For Doctors** ✅ NEW
   ```
   Doctor created → User created with doctor_id
   Login → User table checks doctor_id → Returns doctor data
   ```

3. **For Admin**
   ```
   User created with role='admin' (no employee_id or doctor_id)
   Login → Full system access
   ```

---

## 🔄 COMPLETE WORKFLOW

### **PHASE 1: ADMIN SETUP**

```
Step 1: Create Doctor
├─> Go to /admin/doctors
├─> Add Doctor (name, specialization, registration_number, email, phone, experience)
└─> Doctor saved in doctors table

Step 2: Create User Account for Doctor
├─> Go to /admin/users (UserManagement page)
├─> Create User with:
│   ├─> email (same as doctor's email)
│   ├─> password
│   ├─> role = "doctor"
│   └─> doctor_id = (select the doctor created in Step 1)
└─> Doctor can now login!

Step 3: Create Doctor Schedules
├─> Go to /admin/schedules
├─> Select Doctor
├─> Add schedule for each day (Monday, Tuesday, etc.)
│   ├─> Start time, End time
│   ├─> Slot duration (15 min, 30 min, etc.)
│   └─> Max appointments
└─> Schedules ready for appointments
```

---

### **PHASE 2: DOCTOR LOGIN & USAGE**

```
Doctor Login Flow:
1. Doctor opens app → /login
2. Enters email & password
3. Backend checks users table
   ├─> Finds user with doctor_id
   ├─> Returns doctor info (name, specialization, etc.)
   └─> Generates JWT token
4. Doctor logged in with role="doctor"
5. Can access:
   ├─> /opd (view appointments)
   ├─> /opd/consultation/:visitId (do consultations)
   ├─> /ipd (view admissions)
   └─> /ot (OT management)
```

---

### **PHASE 3: PATIENT APPOINTMENT BOOKING**

```
Receptionist Workflow:
1. Go to /appointments/book
2. Select Patient
3. Select Doctor (from doctors table)
   ├─> System shows doctor's schedules
   └─> Shows available time slots
4. Select Date & Time
5. Book Appointment
   ├─> Creates OpdAppointment record
   └─> Links patient_id + doctor_id
```

---

### **PHASE 4: OPD CONSULTATION**

```
Doctor Workflow:
1. Doctor logs in
2. Goes to /opd
3. Sees list of appointments
4. Clicks on patient
5. Records vitals (if not done by nurse)
6. Goes to /opd/consultation/:visitId
7. Records:
   ├─> Chief complaint
   ├─> Diagnosis
   ├─> Treatment plan
   ├─> Prescriptions
   └─> Lab/Radiology orders
8. Saves consultation
```

---

## 📊 DATABASE RELATIONSHIPS

```
Hospital (1) ──────┬──────> (Many) Doctors
                   │
                   ├──────> (Many) Employees
                   │
                   └──────> (Many) Users

Doctor (1) ────────┬──────> (Many) DoctorSchedules
                   │
                   ├──────> (Many) OpdAppointments
                   │
                   └──────> (1) User (via doctor_id)

Employee (1) ──────> (1) User (via employee_id)

User ──────────────┬──────> (1) Employee (nullable)
                   │
                   └──────> (1) Doctor (nullable) ✅ NEW
```

---

## ✅ IMPLEMENTATION CHECKLIST

### Backend Changes:
- [x] Migration: Add doctor_id to users table
- [x] Model: Update User model with doctor relationship
- [x] Controller: Update AuthController to handle doctor_id
- [x] API: /api/doctors (already exists)

### Frontend Changes:
- [x] Service: DoctorService created
- [x] Page: /admin/doctors created
- [x] Route: Added to router.jsx
- [ ] Menu: Add to AppLayout.jsx sidebar ⚠️ PENDING

---

## 🎯 NEXT STEPS

1. **Add Doctors menu item to sidebar**
   - Update AppLayout.jsx
   - Add under Admin section

2. **Test Complete Flow:**
   ```
   a. Create a doctor in /admin/doctors
   b. Create user account in /admin/users with doctor_id
   c. Create schedules in /admin/schedules
   d. Login as doctor
   e. Book appointment as receptionist
   f. Do consultation as doctor
   ```

3. **Optional Enhancements:**
   - Auto-create user when doctor is created
   - Doctor profile page
   - Doctor dashboard with their appointments
   - Doctor availability calendar

---

## 🔑 KEY POINTS

1. **Doctors ≠ Employees**
   - Separate tables for different purposes
   - Doctors have medical-specific fields
   - Employees are general staff

2. **Both can login**
   - User table links to both
   - employee_id for staff
   - doctor_id for doctors

3. **Workflow is complete**
   - Admin creates doctors
   - Admin creates user accounts
   - Doctors can login and work
   - Appointments link to doctors
   - Consultations done by doctors

---

## 📞 SUPPORT

If you need to:
- Add more doctor fields → Update Doctor model
- Change login logic → Update AuthController
- Modify doctor page → Update Doctors.jsx
- Add doctor features → Create new pages/services
