# OPD Module - Quick Reference Card

## 🔐 Login Credentials by Role

| Role | Typical Username | Access Level |
|------|------------------|--------------|
| Receptionist | receptionist | Book appointments, Register visits |
| Nurse | nurse | Record vitals, Manage queue |
| Doctor | doctor | Consultations, Prescriptions |
| Pharmacist | pharmacist | View prescriptions |
| Admin | admin | Full access |

---

## 📱 Menu Navigation

### OPD Menu Structure:
```
OPD
├── Dashboard          (/opd)
├── Appointments       (/opd/appointments)
├── Visits             (/opd/visits)
├── Queue              (/opd/queue)
└── Prescriptions      (/opd/prescriptions)
```

---

## ⚡ Quick Actions by Role

### RECEPTIONIST
| Action | Location | Button/Link |
|--------|----------|-------------|
| Book Appointment | /opd/appointments | "Book New Appointment" |
| Register Walk-in | /opd/visits | "Register Visit" |
| View Queue | /opd/queue | Menu |

### NURSE
| Action | Location | Button/Link |
|--------|----------|-------------|
| Record Vitals | /opd/visits | "Record Vitals" |
| Call Patient | /opd/queue | "Call Patient" |
| View Queue | /opd/queue | Menu |

### DOCTOR
| Action | Location | Button/Link |
|--------|----------|-------------|
| View Queue | /opd/queue | Menu |
| Start Consultation | /opd/queue | "Start Consultation" |
| View Prescriptions | /opd/prescriptions | Menu |

### PHARMACIST
| Action | Location | Button/Link |
|--------|----------|-------------|
| View Prescriptions | /opd/prescriptions | Menu |
| Search Prescription | /opd/prescriptions | Search box |

---

## 🎯 Common Tasks

### Task 1: Book Appointment
```
1. Login as Receptionist
2. OPD → Appointments
3. Click "Book New Appointment"
4. Fill form and submit
```

### Task 2: Register Walk-in
```
1. Login as Receptionist
2. OPD → Visits
3. Click "Register Visit"
4. Fill form and submit
```

### Task 3: Record Vitals
```
1. Login as Nurse
2. OPD → Visits
3. Find patient
4. Click "Record Vitals"
5. Fill vitals and submit
```

### Task 4: Consultation
```
1. Login as Doctor
2. OPD → Queue
3. Find patient (Checked-in status)
4. Click "Start Consultation"
5. Fill consultation form
6. Add prescriptions (optional)
7. Order tests (optional)
8. Click "Save Consultation"
```

---

## 🚦 Patient Status Guide

| Status | Meaning | Who Can Change | Next Action |
|--------|---------|----------------|-------------|
| Registered | Just registered | System | Record vitals |
| Checked-in | Vitals recorded | Nurse | Call for consultation |
| In-consultation | With doctor | Nurse/Doctor | Complete consultation |
| Completed | Consultation done | Doctor | Billing/Pharmacy |

---

## 🔍 Search & Filter

### Search Patients:
- By name (first/last)
- By UHID
- By token number

### Filter Queue:
- By doctor
- By status
- By date

---

## ⚠️ Important Notes

1. **Vitals must be recorded** before consultation
2. **Token numbers** are auto-generated daily
3. **Lab/Radiology tests** must exist in master data
4. **Medicines** must exist in medicine master
5. **Doctor schedules** must be set for appointment booking
6. **All actions** are hospital-specific (multi-tenant)

---

## 🆘 Quick Fixes

### Can't see "Book Appointment" button?
→ Login as Receptionist or Admin

### Can't start consultation?
→ Ensure patient status is "Checked-in"

### Lab tests not showing?
→ Admin must add tests in Lab Test Master

### Medicine not in dropdown?
→ Admin must add medicine in Medicine Master

### Access Denied error?
→ Check if you have permission for that page

---

## 📞 Support Contacts

- Technical Issues: Contact System Admin
- Training: Refer to OPD_ROLE_WORKFLOW_COMPLETE.md
- Feature Requests: Contact Project Manager

---

## 🎓 Training Resources

1. **OPD_ROLE_WORKFLOW_COMPLETE.md** - Detailed workflows
2. **OPD_QUICK_START_GUIDE.md** - Step-by-step guide
3. **OPD_WORKFLOW_DIAGRAMS.md** - Visual diagrams
4. **OPD_MODULE_IMPLEMENTATION.md** - Technical details

---

**Print this card and keep it handy!**
**Last Updated:** 2024
