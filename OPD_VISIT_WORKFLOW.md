# OPD Visit Module - How It Works

## Overview
OPD Visit is the actual patient visit registration system, separate from appointments.

## Difference Between Appointment & Visit

### OPD Appointment
- **Purpose**: Pre-booking/scheduling
- **Created by**: Receptionist (in advance)
- **Status flow**: Booked → Checked-in → Consulted → Completed
- **Use case**: Patient books appointment for future date

### OPD Visit
- **Purpose**: Actual visit registration
- **Created by**: Receptionist (when patient arrives)
- **Token system**: Auto-generates token number for queue
- **Use case**: 
  - Walk-in patients (no appointment)
  - Appointment patients (links to appointment)

## Workflow

### 1. Patient Arrives at Hospital
```
Patient comes to reception desk
↓
Receptionist opens "OPD Visits" page
↓
Clicks "Register Visit" button
```

### 2. Registration Process
```
Select Patient (from existing patients)
↓
Link to Appointment (optional - if patient has appointment)
↓
Select Visit Date (usually today)
↓
System auto-generates Token Number
↓
Visit registered successfully
```

### 3. Token System
- Token numbers are sequential (1, 2, 3, 4...)
- Patients wait for their token to be called
- Doctor sees patients in token order
- Display shows current token being served

## Features Implemented

### Frontend (`/opd/visits`)
- ✅ View all visits in table
- ✅ Register new visit with modal form
- ✅ Auto-generate token numbers
- ✅ Link visit to appointment (optional)
- ✅ Today's statistics (total visits, waiting)
- ✅ Filter by visit type (Walk-in/Appointment)

### Backend (Already exists)
- ✅ Create visit API
- ✅ Get all visits API
- ✅ Get visit by ID API
- ✅ Update visit API
- ✅ Delete visit API

## Access the Page
Navigate to: `http://localhost:5173/opd/visits`

## Example Scenarios

### Scenario 1: Walk-in Patient
1. Patient walks in without appointment
2. Receptionist registers visit
3. Patient gets Token #5
4. Patient waits in waiting area
5. Doctor calls Token #5

### Scenario 2: Appointment Patient
1. Patient has appointment (already booked)
2. Patient arrives at hospital
3. Receptionist registers visit and links to appointment
4. Patient gets Token #6
5. Appointment status changes to "Checked-in"
6. Patient waits for token call

## Database Structure
```
opd_visits table:
- visit_id (PK)
- appointment_id (FK, optional)
- patient_id (FK, required)
- visit_date
- token_number (auto-generated)
- hospital_id (FK)
- is_active
```

## Future Enhancements (Not implemented yet)
- Token display board
- SMS notification when token is near
- Queue management system
- Average wait time calculation
- Doctor-wise token management
