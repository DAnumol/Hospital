# OPD Module - Complete Detailed Guide

## 📖 Table of Contents
1. [What is OPD?](#what-is-opd)
2. [User Roles Explained](#user-roles-explained)
3. [Every Feature Explained](#every-feature-explained)
4. [Step-by-Step Workflows](#step-by-step-workflows)
5. [Understanding Each Button](#understanding-each-button)
6. [Common Questions](#common-questions)

---

## 🏥 What is OPD?

**OPD = Outpatient Department**

This is where patients come for:
- Regular checkups
- Doctor consultations
- Getting prescriptions
- Medical tests (Lab/Radiology)
- Follow-up visits

**NOT for:** Patients who need to stay in hospital (that's IPD - Inpatient Department)

---

## 👥 User Roles Explained

### 1. RECEPTIONIST
**Who:** Front desk staff
**Job:** 
- Welcome patients
- Book appointments for future dates
- Register walk-in patients (who come without appointment)
- Give token numbers to patients
- Manage patient queue

**Example:** Like a ticket counter at a movie theater

### 2. NURSE
**Who:** Medical staff assisting doctors
**Job:**
- Check patient's vital signs (BP, temperature, etc.)
- Prepare patients for doctor consultation
- Call patients from waiting area to doctor's room
- Manage patient flow

**Example:** Like a flight attendant preparing passengers before takeoff

### 3. DOCTOR
**Who:** Medical practitioner
**Job:**
- Examine patients
- Diagnose problems
- Write prescriptions
- Order medical tests
- Provide treatment plans

**Example:** Like a mechanic diagnosing and fixing a car

### 4. PHARMACIST
**Who:** Medicine dispenser
**Job:**
- View prescriptions written by doctors
- Give medicines to patients
- Check medicine availability

**Example:** Like a librarian giving books based on a list

---

## 🎯 Every Feature Explained

### 📊 DASHBOARD (`/opd`)
**What it shows:**
- Today's total visits
- How many patients checked in
- How many patients with doctor now
- How many patients completed

**Why useful:** Quick overview of today's OPD activity

**Who can see:** Receptionist, Nurse, Doctor

---

### 📅 APPOINTMENTS (`/opd/appointments`)

#### What is an Appointment?
When a patient calls/visits and books a specific date and time to see a doctor.

**Example:** Like booking a movie ticket for 3 PM tomorrow

#### What you see:
- List of all appointments
- Patient name and UHID (unique ID)
- Doctor name
- Date and time
- Status (Booked, Checked-in, Completed, Cancelled)

#### Buttons explained:

**"Book New Appointment"** (Top right)
- **What:** Create new appointment
- **When:** Patient wants to see doctor on future date
- **Who:** Receptionist only
- **Result:** Appointment created, patient gets date/time

**"Check-in"** (In table)
- **What:** Mark patient as arrived
- **When:** Patient comes on appointment day
- **Who:** Receptionist/Nurse
- **Result:** Takes to vitals recording page

**"Cancel"** (In table)
- **What:** Cancel the appointment
- **When:** Patient can't come or wants to reschedule
- **Who:** Receptionist
- **Result:** Appointment marked as cancelled

---

### 🚶 VISITS (`/opd/visits`)

#### What is a Visit?
When a patient physically comes to hospital (with or without appointment).

**Example:** Like actually entering the movie theater with your ticket

#### What you see:
- Token number (like queue number at bank)
- Patient name
- Visit date
- Visit type (New/Follow-up/Walk-in)
- Status

#### Buttons explained:

**"Register Visit"** (Top right)
- **What:** Register a walk-in patient
- **When:** Patient comes without appointment
- **Who:** Receptionist
- **Result:** Token number generated, patient added to queue

**"Record Vitals"** (In table)
- **What:** Take patient's vital signs
- **When:** After patient is registered
- **Who:** Nurse
- **Result:** Opens vitals form, patient ready for doctor

**"Start Consultation"** (In table)
- **What:** Begin doctor examination
- **When:** After vitals are recorded
- **Who:** Doctor
- **Result:** Opens consultation form

---

### 🏃 QUEUE (`/opd/queue`)

#### What is Queue?
Waiting line of patients, like at a bank or ticket counter.

**Example:** Like the number display at a bank showing "Now Serving: 25"

#### What you see:
- Queue position (1, 2, 3...)
- Token number
- Patient name
- Doctor assigned
- Check-in time
- Wait time (how long patient is waiting)
- Status

#### Statistics at top:
- **Total in Queue:** All patients waiting
- **Waiting:** Patients who checked in, waiting for doctor
- **In Consultation:** Patients currently with doctor
- **Completed:** Patients who finished consultation

#### Buttons explained:

**"Call Patient"** 
- **What:** Notify patient to come to doctor's room
- **When:** Doctor is ready to see next patient
- **Who:** Nurse or Doctor
- **Why:** Changes status from "Waiting" to "In-consultation"
- **Result:** Patient knows it's their turn
- **Real-world example:** Like calling "Token 25, please come to Counter 3"

**"Start Consultation"** / **"Continue"**
- **What:** Open consultation form
- **When:** Patient is called and ready
- **Who:** Doctor
- **Result:** Doctor can start examining patient

**Filter by Doctor** (Dropdown at top)
- **What:** Show only specific doctor's patients
- **When:** Multiple doctors working, want to see own patients
- **Who:** Anyone
- **Result:** Filtered list

---

### 💊 VITALS (`/opd/vitals/:visitId`)

#### What are Vitals?
Basic health measurements taken before doctor sees patient.

**Example:** Like checking tire pressure before a car service

#### Fields explained:

**Blood Pressure** (e.g., 120/80)
- Normal heart pressure
- Format: Systolic/Diastolic
- Normal: Around 120/80

**Pulse Rate** (e.g., 72 bpm)
- Heart beats per minute
- Normal: 60-100 bpm

**Temperature** (e.g., 98.6°F)
- Body temperature
- Normal: 98.6°F (37°C)

**Respiratory Rate** (e.g., 16)
- Breaths per minute
- Normal: 12-20

**SpO2** (e.g., 98%)
- Oxygen level in blood
- Normal: 95-100%

**Weight** (e.g., 70 kg)
- Patient's weight

**Height** (e.g., 170 cm)
- Patient's height

**BMI** (Auto-calculated)
- Body Mass Index
- Shows if weight is healthy for height
- Categories: Underweight, Normal, Overweight, Obese

#### Button:
**"Save Vitals"**
- **Result:** Vitals saved, patient status → "Checked-in", added to queue

---

### 🩺 CONSULTATION (`/opd/consultation/:visitId`)

#### What is Consultation?
Doctor's examination and treatment plan.

**Example:** Like a mechanic inspecting your car and telling what's wrong

#### Sections explained:

### 1. Consultation Details

**Chief Complaints** (Required)
- **What:** Patient's main problem
- **Example:** "Fever for 3 days", "Headache", "Stomach pain"

**Clinical Notes** (Required)
- **What:** Doctor's observations during examination
- **Example:** "Temperature 101°F, throat red and swollen"

**Treatment Plan** (Required)
- **What:** What doctor recommends
- **Example:** "Rest for 3 days, take medicines, drink warm water"

**Diagnosis Code** (Optional)
- **What:** Medical code for the disease (ICD-10)
- **Example:** "A90" for Dengue fever
- **Why:** For insurance and records

**Follow-up Date** (Optional)
- **What:** When patient should come back
- **Example:** "Come back after 5 days"

### 2. Prescriptions

**"Add Medicine"** button
- **What:** Add a medicine to prescription
- **Can add multiple:** Yes, click multiple times

**For each medicine:**

**Medicine** (Dropdown)
- Select from available medicines
- Example: Paracetamol, Amoxicillin

**Dosage**
- How much to take
- Example: "500mg", "10ml"

**Frequency**
- How often to take
- Example: "3 times a day", "Twice daily", "Every 8 hours"

**Duration**
- How many days
- Example: "5 days", "1 week"

**Quantity**
- Total tablets/bottles needed
- Example: "15 tablets" (5 days × 3 times)

**Route**
- How to take
- Options: Oral (by mouth), IV (injection in vein), IM (injection in muscle), Topical (apply on skin)

**Instructions**
- Special notes
- Example: "After meals", "Before sleep", "With water"

### 3. Lab Orders

**"Select Lab Tests"** (Dropdown)
- **What:** Blood tests, urine tests, etc.
- **Can select multiple:** Yes
- **Example:** CBC (Complete Blood Count), Blood Sugar, Urine Test
- **Result:** Lab will receive order, collect sample, do test

### 4. Radiology Orders

**"Select Radiology Tests"** (Dropdown)
- **What:** X-Ray, CT Scan, MRI, Ultrasound
- **Can select multiple:** Yes
- **Example:** Chest X-Ray, Abdominal Ultrasound
- **Result:** Radiology will receive order, do scan

#### Final Button:
**"Save Consultation"**
- **What happens:**
  1. Consultation saved
  2. All prescriptions created
  3. Lab orders sent to lab
  4. Radiology orders sent to radiology
  5. Patient status → "Completed"
  6. Patient can go to pharmacy/lab

---

### 💊 PRESCRIPTIONS (`/opd/prescriptions`)

#### What you see:
- All prescriptions written by doctors
- Patient name
- Medicine name
- Dosage and frequency
- Doctor who prescribed
- Date

#### Features:

**Search Box**
- Search by patient name or medicine name

**"View" button**
- See complete prescription details

**"Print" button**
- Print prescription for patient

---

## 📝 Step-by-Step Workflows

### Workflow 1: Patient with Appointment

```
DAY 1: Patient calls hospital
├─ Receptionist answers
├─ Patient: "I want to see Dr. Smith tomorrow at 3 PM"
├─ Receptionist: Opens /opd/appointments
├─ Clicks "Book New Appointment"
├─ Fills: Patient, Doctor, Date, Time
└─ Appointment booked ✓

DAY 2: Patient arrives at hospital
├─ 2:50 PM: Patient reaches reception
├─ Receptionist: Sees appointment in list
├─ Clicks "Check-in" (or Nurse records vitals)
├─ Nurse: Takes patient to vitals room
├─ Opens /opd/vitals/:id
├─ Measures: BP, Pulse, Temp, SpO2, Weight, Height
├─ Clicks "Save Vitals"
└─ Patient status: "Checked-in" ✓

├─ Patient sits in waiting area
├─ Nurse: Opens /opd/queue
├─ Sees patient in queue with "Checked-in" status
├─ When doctor ready: Clicks "Call Patient"
├─ Patient status: "In-consultation"
└─ Patient goes to doctor's room ✓

├─ Doctor: Opens /opd/queue
├─ Clicks "Start Consultation"
├─ Examines patient
├─ Fills consultation form:
│  ├─ Chief Complaints: "Fever and cough"
│  ├─ Clinical Notes: "Throat infection"
│  ├─ Treatment Plan: "Antibiotics and rest"
│  ├─ Adds 3 medicines
│  ├─ Orders blood test
│  └─ Sets follow-up: 5 days later
├─ Clicks "Save Consultation"
└─ Patient status: "Completed" ✓

├─ Patient goes to:
│  ├─ Pharmacy (gets medicines)
│  ├─ Lab (gives blood sample)
│  └─ Billing (pays fees)
└─ Patient goes home ✓
```

### Workflow 2: Walk-in Patient (No Appointment)

```
Patient walks into hospital (9:00 AM)
├─ Receptionist: "Good morning! Do you have an appointment?"
├─ Patient: "No, I just came. I have fever since yesterday."
├─ Receptionist: "No problem, let me register you."
│
├─ STEP 1: REGISTER WALK-IN
├─ Receptionist: Opens /opd/visits
├─ Clicks "Register Visit" button
├─ Fills form:
│  ├─ Patient: Selects "John Doe" from dropdown
│  ├─ Visit Type: Selects "Walk-in"
│  ├─ Doctor: Selects "Dr. Smith" (optional)
│  ├─ Department: Selects "General Medicine" (optional)
│  └─ Visit Date: Today (auto-filled)
├─ Clicks "Submit"
├─ System generates Token: #15
├─ Receptionist: "Your token number is 15. Please wait in the waiting area."
├─ Patient: Takes token slip and sits
└─ Status: "Registered" ✓

├─ STEP 2: RECORD VITALS (9:10 AM)
├─ Nurse: Calls "Token number 15, please come!"
├─ Patient: Goes to vitals room
├─ Nurse: Opens /opd/visits page
├─ Finds Token #15 in the list
├─ Clicks "Record Vitals" button
├─ System opens vitals form
├─ Nurse measures and enters:
│  ├─ Blood Pressure: 130/85 mmHg
│  ├─ Pulse Rate: 88 bpm
│  ├─ Temperature: 101.2°F (High!)
│  ├─ Respiratory Rate: 18
│  ├─ SpO2: 97%
│  ├─ Weight: 75 kg
│  └─ Height: 175 cm
├─ System auto-calculates BMI: 24.5 (Normal)
├─ Nurse: Clicks "Save Vitals"
├─ System saves vitals
├─ Patient status changes: "Registered" → "Checked-in"
├─ Patient automatically added to doctor's queue
├─ Nurse: "Please go back to waiting area. Doctor will call you soon."
├─ Patient: Returns to waiting area
└─ Status: "Checked-in" ✓

├─ STEP 3: QUEUE MANAGEMENT (9:20 AM)
├─ Nurse: Opens /opd/queue page
├─ Sees queue list:
│  ├─ Queue #1: Token #12 - Status: In-consultation
│  ├─ Queue #2: Token #13 - Status: Completed
│  ├─ Queue #3: Token #14 - Status: In-consultation
│  └─ Queue #4: Token #15 (John Doe) - Status: Checked-in ← Our patient
├─ Wait time showing: 10 minutes
├─ Doctor finishes with Token #12
├─ Doctor: "I'm ready for next patient"
├─ Nurse: Clicks "Call Patient" button for Token #15
├─ System changes status: "Checked-in" → "In-consultation"
├─ Display board shows: "Token 15 - Room 3"
├─ Nurse: Announces "Token 15, please come to Room 3!"
├─ Patient: Hears announcement, goes to Room 3
└─ Status: "In-consultation" ✓

├─ STEP 4: DOCTOR CONSULTATION (9:25 AM)
├─ Patient: Enters doctor's room
├─ Doctor: "Good morning! Please sit. What's the problem?"
├─ Patient: "I have fever since yesterday, also cough and body pain."
├─ Doctor: Opens /opd/queue page
├─ Sees Token #15 with status "In-consultation"
├─ Clicks "Start Consultation" button
├─ System opens consultation form with patient details:
│  ├─ Patient: John Doe
│  ├─ UHID: 12345
│  ├─ Token: #15
│  └─ Vitals already recorded (can see BP, temp, etc.)
│
├─ Doctor examines patient:
│  ├─ Checks throat: Red and swollen
│  ├─ Listens to chest: Clear
│  ├─ Checks temperature: 101.2°F (from vitals)
│  └─ Diagnosis: Viral fever with throat infection
│
├─ Doctor fills consultation form:
│  │
│  ├─ SECTION 1: CONSULTATION DETAILS
│  ├─ Chief Complaints: "Fever since yesterday, cough, body pain"
│  ├─ Clinical Notes: "Temperature 101.2°F, throat red and inflamed, no chest congestion"
│  ├─ Diagnosis Code: "J06.9" (Acute upper respiratory infection)
│  ├─ Treatment Plan: "Symptomatic treatment, rest, plenty of fluids, avoid cold items"
│  └─ Follow-up Date: Selects date 3 days later
│  │
│  ├─ SECTION 2: PRESCRIPTIONS
│  ├─ Doctor: Clicks "Add Medicine" button
│  ├─ Medicine 1:
│  │  ├─ Medicine: Paracetamol 500mg
│  │  ├─ Dosage: 500mg
│  │  ├─ Frequency: 3 times a day
│  │  ├─ Duration: 3 days
│  │  ├─ Quantity: 9 tablets
│  │  ├─ Route: Oral
│  │  └─ Instructions: "After meals"
│  │
│  ├─ Doctor: Clicks "Add Medicine" again
│  ├─ Medicine 2:
│  │  ├─ Medicine: Azithromycin 500mg
│  │  ├─ Dosage: 500mg
│  │  ├─ Frequency: Once daily
│  │  ├─ Duration: 3 days
│  │  ├─ Quantity: 3 tablets
│  │  ├─ Route: Oral
│  │  └─ Instructions: "After breakfast"
│  │
│  ├─ Doctor: Clicks "Add Medicine" again
│  ├─ Medicine 3:
│  │  ├─ Medicine: Cough Syrup
│  │  ├─ Dosage: 10ml
│  │  ├─ Frequency: 3 times a day
│  │  ├─ Duration: 3 days
│  │  ├─ Quantity: 1 bottle (100ml)
│  │  ├─ Route: Oral
│  │  └─ Instructions: "After meals"
│  │
│  ├─ SECTION 3: LAB ORDERS
│  ├─ Doctor: "Let's do a blood test to be sure"
│  ├─ Opens "Select Lab Tests" dropdown
│  ├─ Selects:
│  │  ├─ CBC (Complete Blood Count) - ₹300
│  │  └─ ESR (Erythrocyte Sedimentation Rate) - ₹150
│  │
│  ├─ SECTION 4: RADIOLOGY ORDERS
│  ├─ Doctor: "Chest is clear, no X-ray needed"
│  └─ Leaves radiology section empty
│
├─ Doctor: Reviews everything once
├─ Doctor: Clicks "Save Consultation" button
├─ System processes:
│  ├─ ✓ Consultation saved
│  ├─ ✓ 3 prescriptions created
│  ├─ ✓ Lab order created with 2 tests
│  ├─ ✓ Lab department notified
│  ├─ ✓ Patient status changed: "In-consultation" → "Completed"
│  └─ ✓ Success message shown
├─ Doctor: "You have viral fever. Take these medicines for 3 days."
├─ Doctor: "Also go to lab for blood test."
├─ Doctor: "Come back after 3 days if fever doesn't reduce."
├─ Patient: "Thank you doctor!"
└─ Status: "Completed" ✓

├─ STEP 5: PHARMACY (9:40 AM)
├─ Patient: Goes to pharmacy counter
├─ Pharmacist: Opens /opd/prescriptions page
├─ Searches for "John Doe"
├─ Finds today's prescription
├─ Clicks "View" button
├─ Sees all 3 medicines:
│  ├─ Paracetamol 500mg - 9 tablets
│  ├─ Azithromycin 500mg - 3 tablets
│  └─ Cough Syrup - 1 bottle
├─ Pharmacist: Prepares medicines
├─ Pharmacist: "Take Paracetamol 3 times after meals"
├─ Pharmacist: "Take Azithromycin once after breakfast"
├─ Pharmacist: "Take cough syrup 3 times after meals"
├─ Patient: Receives medicines
└─ Pharmacy: ✓ Done

├─ STEP 6: LABORATORY (9:50 AM)
├─ Patient: Goes to lab
├─ Lab Technician: Opens lab orders system
├─ Sees order for John Doe:
│  ├─ CBC test
│  └─ ESR test
├─ Lab Tech: "Please sit, I'll collect blood sample"
├─ Collects blood sample
├─ Lab Tech: "Results will be ready in 2 hours"
├─ Lab Tech: "We'll call you or you can collect"
├─ Patient: "Okay, thank you"
└─ Lab: ✓ Sample collected

├─ STEP 7: BILLING (10:00 AM)
├─ Patient: Goes to billing counter
├─ Billing Staff: Prepares bill:
│  ├─ Consultation Fee: ₹500
│  ├─ Medicines: ₹450
│  ├─ Lab Tests: ₹450 (CBC + ESR)
│  └─ Total: ₹1,400
├─ Patient: Pays ₹1,400
├─ Billing: Gives receipt
└─ Billing: ✓ Done

├─ STEP 8: PATIENT LEAVES (10:10 AM)
├─ Patient: Has everything:
│  ├─ ✓ Medicines
│  ├─ ✓ Prescription copy
│  ├─ ✓ Lab sample given
│  ├─ ✓ Bill paid
│  └─ ✓ Follow-up date noted
├─ Patient: Leaves hospital
└─ Journey Complete! ✓

├─ STEP 9: FOLLOW-UP (After 3 days)
├─ Patient: Comes back after 3 days
├─ Receptionist: "Do you have appointment?"
├─ Patient: "Doctor asked me to come for follow-up"
├─ Receptionist: Registers as "Follow-up" visit
├─ Same process repeats
├─ Doctor: Checks improvement
├─ Doctor: "You're better now. Continue medicines for 2 more days"
└─ Follow-up: ✓ Done
```

---

## ❓ Common Questions

### Q1: What is Token Number?
**A:** Like a queue number at a bank. Helps manage order of patients.
- Generated automatically
- Resets every day
- Example: #1, #2, #3...

### Q2: Why "Call Patient"?
**A:** To inform patient it's their turn to see doctor.
- Changes status from "Waiting" to "In-consultation"
- Like calling "Next customer please!"
- Helps manage queue properly

### Q3: Difference between Appointment and Visit?
**A:** 
- **Appointment:** Booking for future (like movie ticket)
- **Visit:** Actually coming to hospital (like entering theater)
- One appointment = One visit (when patient comes)

### Q4: Why record Vitals?
**A:** 
- Doctor needs basic health info before examination
- Helps detect immediate problems
- Standard medical procedure
- Like checking car basics before detailed inspection

### Q5: Can patient see doctor without vitals?
**A:** No, vitals must be recorded first. It's mandatory for patient safety.

### Q6: What if medicine not in dropdown?
**A:** Admin must add medicine in Medicine Master first.

### Q7: What if lab test not showing?
**A:** Admin must add test in Lab Test Master first.

### Q8: Can I edit consultation after saving?
**A:** Yes, but better to be careful while filling.

### Q9: Where does patient go after consultation?
**A:** 
1. Pharmacy (if medicines prescribed)
2. Lab (if tests ordered)
3. Radiology (if scans ordered)
4. Billing (to pay)

### Q10: What is UHID?
**A:** Unique Hospital ID - Every patient gets one permanent ID number.

---

## 🎓 Training Tips

### For Receptionists:
1. Always ask: "Do you have appointment?"
2. If yes → Check-in from appointments
3. If no → Register as walk-in
4. Give token number to patient
5. Tell patient to wait

### For Nurses:
1. Call patient by token number
2. Take to vitals room
3. Record all vitals carefully
4. Send patient back to waiting area
5. Inform doctor patient is ready

### For Doctors:
1. Check queue for "Checked-in" patients
2. Call patient when ready
3. Fill consultation form completely
4. Add prescriptions clearly
5. Order tests if needed
6. Set follow-up date if required

---

## 🚨 Important Rules

1. **Never skip vitals** - Always record before consultation
2. **Token numbers** - Give to every patient
3. **Status flow** - Must follow: Registered → Checked-in → In-consultation → Completed
4. **Required fields** - Must fill all required fields
5. **Double-check** - Verify patient details before saving

---

**This guide covers everything! Keep it handy for reference.**
**Last Updated:** 2024
