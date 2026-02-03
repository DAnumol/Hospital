# OPD Module - Visual Workflow Diagrams

## 🏥 Complete OPD Workflow

```
┌─────────────────────────────────────────────────────────────────────┐
│                         PATIENT ENTRY POINT                          │
└─────────────────────────────────────────────────────────────────────┘
                                  │
                    ┌─────────────┴─────────────┐
                    │                           │
                    ▼                           ▼
        ┌───────────────────┐       ┌───────────────────┐
        │  WITH APPOINTMENT │       │      WALK-IN      │
        │   (Pre-booked)    │       │   (No booking)    │
        └─────────┬─────────┘       └─────────┬─────────┘
                  │                           │
                  │  /appointments/book       │  /opd/visits
                  │  (Receptionist)           │  (Receptionist)
                  │                           │
                  └─────────────┬─────────────┘
                                │
                                ▼
                    ┌───────────────────────┐
                    │   PATIENT REGISTERED  │
                    │   Token # Generated   │
                    │   Status: Registered  │
                    └───────────┬───────────┘
                                │
                                ▼
                    ┌───────────────────────┐
                    │   RECORD VITALS       │
                    │   /opd/vitals/:id     │
                    │   (Nurse)             │
                    │                       │
                    │   • Blood Pressure    │
                    │   • Pulse Rate        │
                    │   • Temperature       │
                    │   • SpO2              │
                    │   • Weight & Height   │
                    │   • BMI (Auto)        │
                    └───────────┬───────────┘
                                │
                                ▼
                    ┌───────────────────────┐
                    │   Status: CHECKED-IN  │
                    │   Added to Queue      │
                    └───────────┬───────────┘
                                │
                                ▼
                    ┌───────────────────────┐
                    │   QUEUE MANAGEMENT    │
                    │   /opd/queue          │
                    │   (Nurse/Doctor)      │
                    │                       │
                    │   • View Queue        │
                    │   • Call Patient      │
                    │   • Monitor Wait Time │
                    └───────────┬───────────┘
                                │
                                ▼
                    ┌───────────────────────┐
                    │ Status: IN-CONSULTATION│
                    └───────────┬───────────┘
                                │
                                ▼
                    ┌───────────────────────┐
                    │   CONSULTATION        │
                    │   /opd/consultation/:id│
                    │   (Doctor)            │
                    │                       │
                    │   1. Chief Complaints │
                    │   2. Clinical Notes   │
                    │   3. Diagnosis        │
                    │   4. Treatment Plan   │
                    │   5. Prescriptions    │
                    │   6. Lab Orders       │
                    │   7. Radiology Orders │
                    │   8. Follow-up Date   │
                    └───────────┬───────────┘
                                │
                                ▼
                    ┌───────────────────────┐
                    │   Status: COMPLETED   │
                    └───────────┬───────────┘
                                │
                    ┌───────────┴───────────┐
                    │                       │
                    ▼                       ▼
        ┌───────────────────┐   ┌───────────────────┐
        │   PHARMACY        │   │   LAB/RADIOLOGY   │
        │   (Dispense)      │   │   (Tests)         │
        └───────────────────┘   └───────────────────┘
                    │                       │
                    └───────────┬───────────┘
                                │
                                ▼
                    ┌───────────────────────┐
                    │   BILLING             │
                    │   (Payment)           │
                    └───────────────────────┘
```

## 👥 Role-Based Workflow

### 🔵 Receptionist Workflow
```
START
  │
  ├─→ Book Appointment (/appointments/book)
  │   └─→ Select Patient, Doctor, Date, Time
  │
  ├─→ Register Walk-in (/opd/visits)
  │   └─→ Select Patient, Generate Token
  │
  └─→ View Dashboard (/opd)
      └─→ Monitor Today's Statistics
```

### 🟢 Nurse Workflow
```
START
  │
  ├─→ View Queue (/opd/queue)
  │   └─→ Monitor Patient Flow
  │
  ├─→ Record Vitals (/opd/vitals/:id)
  │   ├─→ Enter Vital Signs
  │   ├─→ Calculate BMI
  │   └─→ Update Status to "Checked-in"
  │
  └─→ Call Patient (from Queue)
      └─→ Update Status to "In-consultation"
```

### 🔴 Doctor Workflow
```
START
  │
  ├─→ View Dashboard (/opd)
  │   └─→ See Today's Patients
  │
  ├─→ View Queue (/opd/queue)
  │   └─→ Filter by My Patients
  │
  ├─→ Start Consultation (/opd/consultation/:id)
  │   ├─→ Review Vitals
  │   ├─→ Enter Clinical Notes
  │   ├─→ Add Diagnosis
  │   ├─→ Create Treatment Plan
  │   ├─→ Prescribe Medicines
  │   ├─→ Order Lab Tests
  │   ├─→ Order Radiology Tests
  │   └─→ Set Follow-up Date
  │
  └─→ View Prescriptions (/opd/prescriptions)
      └─→ Review/Print Previous Prescriptions
```

## 📊 Data Flow Diagram

```
┌─────────────┐
│   PATIENT   │
└──────┬──────┘
       │
       ▼
┌─────────────┐     ┌──────────────┐
│ APPOINTMENT │────→│    VISIT     │
└─────────────┘     └──────┬───────┘
                           │
                           ├─→ ┌──────────┐
                           │   │  VITALS  │
                           │   └──────────┘
                           │
                           ├─→ ┌──────────────┐
                           │   │ CONSULTATION │
                           │   └──────┬───────┘
                           │          │
                           │          ├─→ ┌──────────────┐
                           │          │   │ PRESCRIPTION │
                           │          │   └──────────────┘
                           │          │
                           │          ├─→ ┌──────────────┐
                           │          │   │  LAB ORDER   │
                           │          │   └──────────────┘
                           │          │
                           │          └─→ ┌──────────────┐
                           │              │ RAD ORDER    │
                           │              └──────────────┘
                           │
                           └─→ ┌──────────────┐
                               │   BILLING    │
                               └──────────────┘
```

## 🔄 Status Transition Diagram

```
┌──────────────┐
│  REGISTERED  │ (Initial state after booking/walk-in)
└──────┬───────┘
       │ Record Vitals
       ▼
┌──────────────┐
│  CHECKED-IN  │ (Patient ready for consultation)
└──────┬───────┘
       │ Call Patient
       ▼
┌──────────────────┐
│ IN-CONSULTATION  │ (Doctor is seeing patient)
└──────┬───────────┘
       │ Complete Consultation
       ▼
┌──────────────┐
│  COMPLETED   │ (Ready for billing/pharmacy)
└──────────────┘
```

## 🗂️ Page Navigation Map

```
                    ┌─────────────┐
                    │   /opd      │
                    │  Dashboard  │
                    └──────┬──────┘
                           │
        ┌──────────────────┼──────────────────┐
        │                  │                  │
        ▼                  ▼                  ▼
┌───────────────┐  ┌───────────────┐  ┌───────────────┐
│/opd/appointments│ │  /opd/visits  │  │  /opd/queue   │
│  Appointments  │  │    Visits     │  │     Queue     │
└───────┬────────┘  └───────┬───────┘  └───────┬───────┘
        │                   │                  │
        │                   ├─→ /opd/vitals/:id
        │                   │   (Record Vitals)
        │                   │
        └───────────────────┴──────────────────┘
                            │
                            ▼
                ┌───────────────────────┐
                │ /opd/consultation/:id │
                │     Consultation      │
                └───────────┬───────────┘
                            │
                            ▼
                ┌───────────────────────┐
                │  /opd/prescriptions   │
                │    Prescriptions      │
                └───────────────────────┘
```

## 📱 Screen Flow

### Receptionist Journey
```
Login → Dashboard → Register Visit → Success
  │                      │
  └─→ Book Appointment ──┘
```

### Nurse Journey
```
Login → Queue → Select Patient → Record Vitals → Back to Queue
  │                                    │
  └─→ Call Patient ────────────────────┘
```

### Doctor Journey
```
Login → Dashboard → Queue → Select Patient → Consultation
  │                                              │
  │                                              ├─→ Add Prescriptions
  │                                              ├─→ Order Lab Tests
  │                                              ├─→ Order Radiology
  │                                              │
  └─→ View Prescriptions ←──────────────────────┘
```

## 🎯 Key Decision Points

```
Patient Arrives
    │
    ├─ Has Appointment? ─YES→ Check-in from Appointments
    │                          │
    └─ NO ──────────────────→ Register as Walk-in
                               │
                               └─→ Generate Token
                                   │
                                   └─→ Continue to Vitals
```

```
Ready for Consultation?
    │
    ├─ Vitals Recorded? ─YES→ Add to Queue
    │                          │
    └─ NO ──────────────────→ Record Vitals First
                               │
                               └─→ Then Add to Queue
```

```
Consultation Complete?
    │
    ├─ Prescriptions Added? ─YES→ Save All
    │                              │
    ├─ Lab Tests Ordered? ─YES────┤
    │                              │
    ├─ Radiology Ordered? ─YES────┤
    │                              │
    └─ Treatment Plan? ─YES────────┘
                                   │
                                   └─→ Mark as Completed
```

## 📈 Statistics Dashboard Layout

```
┌─────────────────────────────────────────────────────────┐
│                    OPD DASHBOARD                        │
├─────────────────────────────────────────────────────────┤
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐│
│  │ Today's  │  │ Checked  │  │    In    │  │Completed ││
│  │  Visits  │  │    In    │  │Consultation│ │          ││
│  │    25    │  │    12    │  │     8    │  │    5     ││
│  └──────────┘  └──────────┘  └──────────┘  └──────────┘│
├─────────────────────────────────────────────────────────┤
│  ┌─────────────────────┐  ┌─────────────────────┐      │
│  │   Today's Visits    │  │ Today's Appointments│      │
│  │                     │  │                     │      │
│  │  Token | Patient    │  │  Time  | Patient   │      │
│  │  #001  | John Doe   │  │  10:00 | Jane Smith│      │
│  │  #002  | Mary Jane  │  │  11:00 | Bob Wilson│      │
│  │  ...                │  │  ...               │      │
│  └─────────────────────┘  └─────────────────────┘      │
└─────────────────────────────────────────────────────────┘
```

## 🔐 Access Control Matrix

```
┌──────────────┬─────────────┬───────┬────────┬────────┐
│   Feature    │ Receptionist│ Nurse │ Doctor │Pharmacist│
├──────────────┼─────────────┼───────┼────────┼────────┤
│ Dashboard    │      ✓      │   ✓   │   ✓    │   ✗    │
│ Appointments │      ✓      │   ✓   │   ✓    │   ✗    │
│ Visits       │      ✓      │   ✓   │   ✓    │   ✗    │
│ Queue        │      ✓      │   ✓   │   ✓    │   ✗    │
│ Vitals       │      ✗      │   ✓   │   ✓    │   ✗    │
│ Consultation │      ✗      │   ✗   │   ✓    │   ✗    │
│ Prescriptions│      ✗      │   ✗   │   ✓    │   ✓    │
└──────────────┴─────────────┴───────┴────────┴────────┘
```

---

**Note:** All diagrams are text-based for easy viewing in any text editor or markdown viewer.
