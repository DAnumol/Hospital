# OPD Module - Quick Start Guide

## 🚀 Getting Started

### For Receptionists

#### 1. Book an Appointment
1. Navigate to **Appointments** → **Book New Appointment** (`/appointments/book`)
2. Select Patient (or register new patient)
3. Choose Doctor and Department
4. Select Date and Time
5. Choose Visit Type (New/Follow-up)
6. Click **Book Appointment**

#### 2. Register Walk-in Patient
1. Go to **OPD** → **Visits** (`/opd/visits`)
2. Click **Register Visit**
3. Select Patient
4. Optionally link to existing appointment
5. Assign Doctor and Department (optional)
6. Select Visit Type
7. Token number is auto-generated
8. Click **Submit**

### For Nurses

#### 1. Record Patient Vitals
1. Go to **OPD** → **Visits** (`/opd/visits`)
2. Find the patient in the list
3. Click **Record Vitals**
4. Enter:
   - Blood Pressure (e.g., 120/80)
   - Pulse Rate (bpm)
   - Temperature (°F)
   - Respiratory Rate
   - SpO2 (%)
   - Weight (kg)
   - Height (cm)
5. BMI is calculated automatically
6. Click **Save Vitals**
7. Patient status changes to "Checked-in"

#### 2. Manage Queue
1. Go to **OPD** → **Queue** (`/opd/queue`)
2. View all patients waiting
3. Filter by doctor if needed
4. Click **Call Patient** to change status to "In-consultation"
5. Monitor wait times

### For Doctors

#### 1. View Dashboard
1. Go to **OPD** → **Dashboard** (`/opd`)
2. See today's statistics
3. View waiting patients
4. Quick access to consultations

#### 2. Start Consultation
1. Go to **OPD** → **Queue** or **Visits**
2. Find patient with "Checked-in" status
3. Click **Start Consultation** or **Consult**
4. You'll be redirected to consultation form

#### 3. Complete Consultation
1. At `/opd/consultation/:visitId`
2. Fill in:
   - **Chief Complaints:** Patient's main issues
   - **Clinical Notes:** Examination findings
   - **Diagnosis Code:** ICD-10 code (optional)
   - **Treatment Plan:** Recommended treatment
   - **Follow-up Date:** Next visit date (optional)

3. **Add Prescriptions:**
   - Click **Add Medicine**
   - Select medicine from dropdown
   - Enter dosage (e.g., 500mg)
   - Enter frequency (e.g., 3 times/day)
   - Enter duration (e.g., 5 days)
   - Enter quantity
   - Select route (Oral/IV/IM/Topical)
   - Add instructions (e.g., "After meals")
   - Add more medicines as needed

4. **Order Lab Tests:**
   - Select tests from dropdown (multiple selection)
   - Tests are automatically ordered

5. **Order Radiology Tests:**
   - Select radiology tests (multiple selection)
   - Tests are automatically ordered

6. Click **Save Consultation**
7. Patient status changes to "Completed"

#### 4. View Prescriptions
1. Go to **OPD** → **Prescriptions** (`/opd/prescriptions`)
2. Search by patient name or medicine
3. Click **View** to see details
4. Click **Print** to print prescription

## 📊 Understanding the Dashboard

### Statistics Cards
- **Today's Visits:** Total patients registered today
- **Checked In:** Patients who completed vitals
- **In Consultation:** Patients currently with doctor
- **Completed:** Patients who finished consultation

### Tabs
- **Today's Visits:** List of all visits today
- **Today's Appointments:** List of all appointments today

## 🔄 Patient Flow

```
┌─────────────────┐
│ Book Appointment│ (Receptionist)
│   or Walk-in    │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│ Record Vitals   │ (Nurse)
│ Status: Checked-in
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│ Queue Management│ (Nurse/Doctor)
│ Call Patient    │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│  Consultation   │ (Doctor)
│ + Prescription  │
│ + Lab Orders    │
│ + Rad Orders    │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│Status: Completed│
│ Ready for       │
│ Billing/Pharmacy│
└─────────────────┘
```

## 🎯 Quick Tips

### For Efficient Workflow

1. **Use Queue Management:**
   - Keep `/opd/queue` open to monitor patient flow
   - Filter by your name to see only your patients
   - Watch wait times to prioritize

2. **Token System:**
   - Token numbers are auto-generated
   - Displayed prominently for easy identification
   - Sequential numbering per day

3. **Status Tracking:**
   - Blue = Checked-in (Waiting)
   - Orange = In-consultation (With doctor)
   - Green = Completed (Done)

4. **Search & Filter:**
   - Use search boxes to quickly find patients
   - Filter by doctor in queue management
   - Filter by date in appointment list

5. **Keyboard Shortcuts:**
   - Tab through form fields
   - Enter to submit forms
   - Esc to close modals

## 🔍 Common Scenarios

### Scenario 1: Emergency Walk-in
1. Register visit immediately
2. Skip vitals if critical
3. Assign to available doctor
4. Start consultation directly

### Scenario 2: Follow-up Patient
1. Check if appointment exists
2. Link visit to appointment
3. Record vitals
4. Doctor can view previous consultations

### Scenario 3: Multiple Prescriptions
1. In consultation form
2. Click "Add Medicine" multiple times
3. Fill each prescription separately
4. All saved together on submit

### Scenario 4: Lab & Radiology Orders
1. Select tests during consultation
2. Orders created automatically
3. Lab/Radiology teams notified
4. Results linked to visit

## 📱 Navigation Quick Reference

| Page | Route | Access |
|------|-------|--------|
| Dashboard | `/opd` | All OPD staff |
| Appointments | `/opd/appointments` | Receptionist, Nurse, Doctor |
| Visits | `/opd/visits` | Receptionist, Nurse |
| Queue | `/opd/queue` | Nurse, Doctor |
| Vitals | `/opd/vitals/:id` | Nurse, Doctor |
| Consultation | `/opd/consultation/:id` | Doctor |
| Prescriptions | `/opd/prescriptions` | Doctor, Pharmacist |

## ⚠️ Important Notes

1. **Hospital ID:** Automatically added to all records
2. **Doctor ID:** Fetched from logged-in user
3. **UHID:** Patient's unique identifier
4. **Token Number:** Daily sequential, resets each day
5. **Status Flow:** Cannot skip steps (must record vitals before consultation)

## 🆘 Troubleshooting

### Issue: Can't start consultation
- **Solution:** Ensure patient status is "Checked-in"
- Record vitals first if not done

### Issue: Medicine not in dropdown
- **Solution:** Add medicine in Pharmacy → Medicine Master first

### Issue: Lab tests not showing
- **Solution:** Add tests in Lab → Test Master first

### Issue: Can't see patient in queue
- **Solution:** Check if vitals were recorded
- Verify patient status is "Checked-in"

## 📞 Support

For technical issues or feature requests, contact the system administrator.

---

**Last Updated:** 2024
**Version:** 1.0
