-- Insert Departments
INSERT INTO departments (id, department_code, department_name, hospital_id, is_active, createdAt, updatedAt) VALUES
(1, 'CARD', 'Cardiology', 1, 1, NOW(), NOW()),
(2, 'NEUR', 'Neurology', 1, 1, NOW(), NOW()),
(3, 'PEDI', 'Pediatrics', 1, 1, NOW(), NOW()),
(4, 'ORTH', 'Orthopedics', 1, 1, NOW(), NOW()),
(5, 'GYNE', 'Gynecology', 1, 1, NOW(), NOW()),
(6, 'EMER', 'Emergency', 1, 1, NOW(), NOW());

-- Insert Employees
INSERT INTO employees (employee_id, emp_code, full_name, gender, mobile, email, role, department_id, hospital_id, joining_date, is_active, createdAt, updatedAt) VALUES
(1, 'EMP001', 'Nurse Sarah Williams', 'F', '9876543210', 'sarah.nurse@hospital.com', 'Nurse', 1, 1, '2023-01-15', 1, NOW(), NOW()),
(2, 'EMP002', 'Receptionist John Doe', 'M', '9876543211', 'john.reception@hospital.com', 'Receptionist', 6, 1, '2023-02-01', 1, NOW(), NOW()),
(3, 'EMP003', 'Lab Tech Maria Garcia', 'F', '9876543212', 'maria.lab@hospital.com', 'Lab Technician', 6, 1, '2023-03-10', 1, NOW(), NOW());

-- Insert Doctors
INSERT INTO doctors (id, name, specialization, registration_number, email, phone, experience, hospital_id, is_active, createdAt, updatedAt) VALUES
(1, 'Dr. Sarah Johnson', 'Cardiologist', 'MED12345', 'sarah.johnson@hospital.com', '9876501001', 12, 1, 1, NOW(), NOW()),
(2, 'Dr. Michael Chen', 'Neurologist', 'MED12346', 'michael.chen@hospital.com', '9876501002', 10, 1, 1, NOW(), NOW()),
(3, 'Dr. Priya Sharma', 'Pediatrician', 'MED12347', 'priya.sharma@hospital.com', '9876501003', 8, 1, 1, NOW(), NOW());

-- Insert Users (password: password123 - hashed)
INSERT INTO users (id, name, email, password, role, employee_id, doctor_id, hospital_id, isActive, createdAt, updatedAt) VALUES
(1, 'Admin User', 'admin@hospital.com', '$2b$10$L4jCCUymtE7WvIcLqh69SeSazDJhAljtOQr8b3ZjUQcQ/7dymUxRu', 'admin', NULL, NULL, 1, 1, NOW(), NOW()),
(2, 'Dr. Sarah Johnson', 'sarah.johnson@hospital.com', '$2b$10$L4jCCUymtE7WvIcLqh69SeSazDJhAljtOQr8b3ZjUQcQ/7dymUxRu', 'doctor', NULL, 1, 1, 1, NOW(), NOW()),
(3, 'Dr. Michael Chen', 'michael.chen@hospital.com', '$2b$10$L4jCCUymtE7WvIcLqh69SeSazDJhAljtOQr8b3ZjUQcQ/7dymUxRu', 'doctor', NULL, 2, 1, 1, NOW(), NOW()),
(4, 'Dr. Priya Sharma', 'priya.sharma@hospital.com', '$2b$10$L4jCCUymtE7WvIcLqh69SeSazDJhAljtOQr8b3ZjUQcQ/7dymUxRu', 'doctor', NULL, 3, 1, 1, NOW(), NOW()),
(5, 'Nurse Sarah', 'sarah.nurse@hospital.com', '$2b$10$L4jCCUymtE7WvIcLqh69SeSazDJhAljtOQr8b3ZjUQcQ/7dymUxRu', 'nurse', 1, NULL, 1, 1, NOW(), NOW()),
(6, 'Receptionist John', 'john.reception@hospital.com', '$2b$10$L4jCCUymtE7WvIcLqh69SeSazDJhAljtOQr8b3ZjUQcQ/7dymUxRu', 'receptionist', 2, NULL, 1, 1, NOW(), NOW());

-- Insert Doctor Schedules
INSERT INTO doctor_schedules (schedule_id, doctor_id, day_of_week, start_time, end_time, slot_duration_minutes, max_appointments, hospital_id, is_active, createdAt, updatedAt) VALUES
(1, 1, 'Monday', '09:00:00', '17:00:00', 15, 32, 1, 1, NOW(), NOW()),
(2, 1, 'Wednesday', '09:00:00', '17:00:00', 15, 32, 1, 1, NOW(), NOW()),
(3, 2, 'Tuesday', '10:00:00', '18:00:00', 30, 16, 1, 1, NOW(), NOW()),
(4, 3, 'Monday', '08:00:00', '14:00:00', 20, 18, 1, 1, NOW(), NOW());

-- Insert Patients
INSERT INTO patients (patient_id, uhid, first_name, last_name, gender, date_of_birth, age, blood_group, mobile_number, email, city, state, hospital_id, isActive, createdAt, updatedAt) VALUES
(1, 'UHID001', 'Amit', 'Patel', 'M', '1985-05-15', 39, 'O+', '9123456789', 'amit.patel@email.com', 'Mumbai', 'Maharashtra', 1, 1, NOW(), NOW()),
(2, 'UHID002', 'Priya', 'Singh', 'F', '1990-08-22', 34, 'A+', '9123456790', 'priya.singh@email.com', 'Mumbai', 'Maharashtra', 1, 1, NOW(), NOW()),
(3, 'UHID003', 'Rahul', 'Verma', 'M', '1978-12-10', 45, 'B+', '9123456791', 'rahul.verma@email.com', 'Mumbai', 'Maharashtra', 1, 1, NOW(), NOW());

-- Insert Wards
INSERT INTO wards (ward_id, ward_name, ward_type, floor_number, total_beds, available_beds, department_id, hospital_id, is_active, createdAt, updatedAt) VALUES
(1, 'General Ward A', 'General', 1, 20, 20, 1, 1, 1, NOW(), NOW()),
(2, 'ICU Ward', 'ICU', 2, 10, 10, 1, 1, 1, NOW(), NOW());

-- Insert Beds
INSERT INTO beds (bed_id, bed_number, ward_id, bed_type, status, hospital_id, is_active, createdAt, updatedAt) VALUES
(1, 'A101', 1, 'General', 'Available', 1, 1, NOW(), NOW()),
(2, 'A102', 1, 'General', 'Available', 1, 1, NOW(), NOW()),
(3, 'ICU01', 2, 'ICU', 'Available', 1, 1, NOW(), NOW());

-- Insert Inventory Categories
INSERT INTO inventory_categories (category_id, category_name, hospital_id, is_active, createdAt, updatedAt) VALUES
(1, 'Medical Supplies', 1, 1, NOW(), NOW()),
(2, 'Surgical Instruments', 1, 1, NOW(), NOW());

-- Insert Inventory Items
INSERT INTO inventory_items (item_id, item_name, category_id, unit, reorder_level, current_stock, hospital_id, is_active, createdAt, updatedAt) VALUES
(1, 'Surgical Gloves', 1, 'Box', 50, 200, 1, 1, NOW(), NOW()),
(2, 'Syringes 5ml', 1, 'Pack', 100, 500, 1, 1, NOW(), NOW());

-- Insert Vendors
INSERT INTO vendors (vendor_id, vendor_name, contact_person, phone, email, address, hospital_id, is_active, createdAt, updatedAt) VALUES
(1, 'MedSupply Co.', 'Rajesh Kumar', '9876543220', 'contact@medsupply.com', 'Mumbai', 1, 1, NOW(), NOW());

-- Insert Equipment
INSERT INTO equipment (equipment_id, equipment_name, equipment_code, category, status, purchase_date, hospital_id, is_active, createdAt, updatedAt) VALUES
(1, 'X-Ray Machine', 'EQ001', 'Radiology', 'Operational', '2023-01-15', 1, 1, NOW(), NOW()),
(2, 'ECG Machine', 'EQ002', 'Cardiology', 'Operational', '2023-02-20', 1, 1, NOW(), NOW());

-- Insert Charge Master
INSERT INTO charge_master (charge_id, charge_code, charge_name, charge_type, amount, hospital_id, is_active, createdAt, updatedAt) VALUES
(1, 'CONS001', 'OPD Consultation', 'Consultation', 500, 1, 1, NOW(), NOW()),
(2, 'LAB001', 'Blood Test - CBC', 'Laboratory', 300, 1, 1, NOW(), NOW());
