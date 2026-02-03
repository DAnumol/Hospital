# 🔐 HMS LOGIN CREDENTIALS

## ✅ ALL DATA SEEDED SUCCESSFULLY!

---

## 👤 LOGIN ACCOUNTS

### **Admin Account**
```
Email: admin@hospital.com
Password: password123
Role: Admin
Access: Full system access
```

### **Doctor Accounts**

**1. Dr. Sarah Johnson (Cardiologist)**
```
Email: sarah.johnson@hospital.com
Password: password123
Role: Doctor
Specialization: Cardiologist
Schedule: Monday & Wednesday (9 AM - 5 PM)
```

**2. Dr. Michael Chen (Neurologist)**
```
Email: michael.chen@hospital.com
Password: password123
Role: Doctor
Specialization: Neurologist
Schedule: Tuesday (10 AM - 6 PM)
```

**3. Dr. Priya Sharma (Pediatrician)**
```
Email: priya.sharma@hospital.com
Password: password123
Role: Doctor
Specialization: Pediatrician
Schedule: Monday (8 AM - 2 PM)
```

### **Staff Accounts**

**Nurse**
```
Email: sarah.nurse@hospital.com
Password: password123
Role: Nurse
Department: Cardiology
```

**Receptionist**
```
Email: john.reception@hospital.com
Password: password123
Role: Receptionist
Department: Emergency
```

---

## 📊 SEEDED DATA SUMMARY

### **Hospital**
- City General Hospital (ID: 1)

### **Departments (6)**
- Cardiology
- Neurology
- Pediatrics
- Orthopedics
- Gynecology
- Emergency

### **Employees (3)**
- Nurse Sarah Williams
- Receptionist John Doe
- Lab Tech Maria Garcia

### **Doctors (3)**
- Dr. Sarah Johnson (Cardiologist)
- Dr. Michael Chen (Neurologist)
- Dr. Priya Sharma (Pediatrician)

### **Doctor Schedules (4)**
- Dr. Sarah: Monday & Wednesday
- Dr. Michael: Tuesday
- Dr. Priya: Monday

### **Patients (3)**
- Amit Patel (UHID001)
- Priya Singh (UHID002)
- Rahul Verma (UHID003)

### **Wards (2)**
- General Ward A (20 beds)
- ICU Ward (10 beds)

### **Beds (3)**
- A101, A102 (General)
- ICU01 (ICU)

### **Inventory**
- 2 Categories
- 2 Items (Surgical Gloves, Syringes)
- 1 Vendor (MedSupply Co.)

### **Equipment (2)**
- X-Ray Machine
- ECG Machine

### **Charge Master (2)**
- OPD Consultation (₹500)
- Blood Test CBC (₹300)

---

## 🎯 CONNECTED FRONTEND PAGES

### **✅ Working Pages (Backend Connected)**

1. **/login** - Login page
2. **/dashboard** - Dashboard
3. **/patients** - Patient list & management
4. **/employees** - Employee management
5. **/admin/doctors** - Doctor management
6. **/admin/schedules** - Doctor schedules
7. **/admin/users** - User management
8. **/beds/management** - Bed management
9. **/inventory** - Inventory management
10. **/inventory/vendors** - Vendor management
11. **/equipment** - Equipment management
12. **/admin/charges** - Charge master

---

## 🚀 QUICK START GUIDE

### **1. Start Backend**
```bash
cd hmsbackend
npm start
```

### **2. Start Frontend**
```bash
cd HMS
npm run dev
```

### **3. Login as Admin**
- Go to http://localhost:5173/login
- Email: admin@hospital.com
- Password: password123

### **4. Test Doctor Login**
- Logout
- Email: sarah.johnson@hospital.com
- Password: password123
- You'll be logged in as Dr. Sarah Johnson

---

## 📝 TESTING WORKFLOW

### **As Admin:**
1. View all doctors → `/admin/doctors`
2. View doctor schedules → `/admin/schedules`
3. Manage users → `/admin/users`
4. View patients → `/patients`
5. Manage employees → `/employees`

### **As Doctor:**
1. View dashboard
2. Access OPD (when appointments are created)
3. View IPD admissions
4. Manage consultations

### **As Receptionist:**
1. Register patients
2. Book appointments
3. Manage OPD visits

---

## 🔄 DATABASE STATUS

**All migrations:** ✅ Completed (65 migrations)
**Seeder status:** ✅ Core data seeded
**Tables created:** ✅ All 65 tables

---

## 📞 SUPPORT

**Password for all accounts:** `password123`

**To reset database:**
```bash
cd hmsbackend
npx sequelize-cli db:migrate:undo:all
npx sequelize-cli db:migrate
npx sequelize-cli db:seed:all
```

**To add more data:**
- Use frontend pages (recommended)
- Or create additional seeders

---

## ✨ READY TO USE!

All core modules are connected and working. Start testing the application!
