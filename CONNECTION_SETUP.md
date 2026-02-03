# Hospital Management System - Frontend & Backend Connection

## Setup Instructions

### 1. Backend Setup
```bash
cd hmsbackend
npm install
npm run dev
```
Backend will run on: http://localhost:3000

### 2. Frontend Setup
```bash
cd HMS
npm install
npm run dev
```
Frontend will run on: http://localhost:5173

### 3. Quick Start (Windows)
Double-click `start-servers.bat` to start both servers automatically.

## API Endpoints for Patient Module

### Base URL: `http://localhost:3000/api`

- **GET** `/patients` - Get all patients
- **POST** `/patients` - Create new patient
- **GET** `/patients/:id` - Get patient by ID
- **PUT** `/patients/:id` - Update patient
- **DELETE** `/patients/:id` - Delete patient

## Patient Form Fields

The form includes all fields from the backend Patient model:
- Personal Info: first_name, last_name, uhid, age, gender, date_of_birth, blood_group, marital_status
- Contact: mobile_number, alternate_mobile, email
- Address: address_line1, city, state, pincode
- Insurance: insurance_status, insurance_provider, policy_number
- Emergency: emergency_contact_name, emergency_contact_number

## Database Configuration

Make sure your MySQL database is running with the credentials in `hmsbackend/.env`:
- Host: localhost
- Port: 3306
- Database: hms_db
- User: root
- Password: Anu@123

## Features Implemented

✅ Frontend form connected to backend API
✅ CORS enabled for cross-origin requests
✅ Auto-generated UHID for new patients
✅ Form validation with proper field types
✅ Success/error message handling
✅ Real-time data saving to database

## Testing the Connection

1. Start both servers
2. Open http://localhost:5173 in your browser
3. Navigate to Patients section
4. Click "Add New Patient"
5. Fill the form and submit
6. Data will be saved to the MySQL database