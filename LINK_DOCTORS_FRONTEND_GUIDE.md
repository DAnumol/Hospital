# 🔗 HOW TO LINK DOCTORS TO USERS - FRONTEND GUIDE

## 📋 STEP-BY-STEP PROCESS

### **Method 1: Create New User for Doctor**

1. **Go to Admin → Doctors** (`/admin/doctors`)
   - View all doctors
   - Note the doctor you want to create a user for

2. **Go to Admin → User Management** (`/admin/users`)
   - Click "Add User" button

3. **Fill the Form:**
   ```
   Name: Dr. Sarah Johnson
   Email: sarah.johnson@hospital.com
   Role: Select "Doctor" ⚠️ IMPORTANT
   Link to Doctor: Select "Dr. Sarah Johnson - Cardiologist" ✅
   Password: password123
   Confirm Password: password123
   ```

4. **Click OK**
   - User created and linked to doctor
   - Doctor can now login!

---

### **Method 2: Edit Existing User to Link Doctor**

1. **Go to Admin → User Management** (`/admin/users`)
   - Find the user (e.g., "Anu")
   - Click "Edit" button

2. **Update the Form:**
   ```
   Role: Change to "Doctor" (if not already)
   Link to Doctor: Select doctor from dropdown ✅
   ```

3. **Click OK**
   - User now linked to doctor
   - Can login as doctor

---

## 🎯 HOW IT WORKS IN THE UI

### **When Role = "Doctor"**
- Form shows: "Link to Doctor" dropdown
- Lists all doctors from doctors table
- Shows: "Dr. Name - Specialization"
- Required field (must select a doctor)

### **When Role = "Nurse/Receptionist/etc"**
- Form shows: "Link to Employee" dropdown
- Lists all employees from employees table
- Shows: "Employee Name - Employee Code"
- Optional field

### **When Role = "Admin"**
- No linking fields shown
- Admin doesn't need employee_id or doctor_id

---

## 📊 USER TABLE VIEW

After linking, the table shows:

| Name | Email | Role | Linked To | Status | Actions |
|------|-------|------|-----------|--------|---------|
| Anu | Anu@gmail.com | doctor | Doctor: Dr. Sarah Johnson | Active | Edit / Reset |
| John | john@hospital.com | nurse | Employee: John Doe | Active | Edit / Reset |
| Admin | admin@gmail.com | admin | None | Active | Edit / Reset |

---

## ✅ CURRENT DATABASE STATUS

**Doctors in Database:**
1. Dr. Sarah Johnson (id: 1) - Cardiologist
2. Dr. Michael Chen (id: 2) - Neurologist
3. Dr. Priya Sharma (id: 3) - Pediatrician
4. Dr. Rajesh Kumar (id: 4) - Orthopedic
5. Dr. Emily Davis (id: 5) - Gynecologist

**Users Already Linked:**
- Anu@gmail.com → Dr. Sarah Johnson (doctor_id: 1)
- bibisha@gmail.com → Dr. Michael Chen (doctor_id: 2)
- sharon@gmail.com → Dr. Priya Sharma (doctor_id: 3)

**Users NOT Linked:**
- Dr. Rajesh Kumar (id: 4) - Need to create user
- Dr. Emily Davis (id: 5) - Need to create user

---

## 🔐 HOW TO LOGIN AS DOCTOR

### **Example 1: Existing User**
```
Email: Anu@gmail.com
Password: (whatever password was set)
Role: doctor
Linked to: Dr. Sarah Johnson
```

### **Example 2: New User**
```
Email: sarah.johnson@hospital.com
Password: password123
Role: doctor
Linked to: Dr. Sarah Johnson
```

After login:
- User sees doctor dashboard
- Can access OPD consultations
- Can view appointments
- Can manage IPD patients

---

## 🚀 QUICK TEST

1. **Create User for Dr. Rajesh Kumar:**
   - Go to `/admin/users`
   - Click "Add User"
   - Name: Dr. Rajesh Kumar
   - Email: rajesh.kumar@hospital.com
   - Role: doctor
   - Link to Doctor: Dr. Rajesh Kumar - Orthopedic
   - Password: password123
   - Click OK

2. **Login as Doctor:**
   - Logout current user
   - Go to `/login`
   - Email: rajesh.kumar@hospital.com
   - Password: password123
   - Login successful!

---

## 💡 KEY POINTS

1. **One Doctor = One User**
   - Each doctor should have only one user account
   - Don't create multiple users for same doctor

2. **Role Must Be "Doctor"**
   - If role is not "doctor", the doctor_id won't work properly
   - System checks role for permissions

3. **Email Should Match**
   - Best practice: Use same email as doctor's email
   - Makes it easier to manage

4. **Password Management**
   - Set strong passwords
   - Use "Reset Password" button to change later

---

## 🔧 TROUBLESHOOTING

**Problem: Doctor dropdown is empty**
- Solution: First create doctors in `/admin/doctors`

**Problem: Can't see "Link to Doctor" field**
- Solution: Make sure Role is set to "doctor"

**Problem: Doctor can't login**
- Solution: Check if user is Active (toggle switch)
- Solution: Verify doctor_id is set in database

**Problem: Doctor sees wrong permissions**
- Solution: Verify role is exactly "doctor" (lowercase)
