'use strict';
const bcrypt = require('bcrypt');

module.exports = {
  async up(queryInterface, Sequelize) {
    const now = new Date();

    // 1. HOSPITAL
    await queryInterface.bulkInsert('hospitals', [
      {
        id: 1,
        hospitalName: 'City General Hospital',
        address: '123 Main Street',
        city: 'Mumbai',
        state: 'Maharashtra',
        pincode: '400001',
        phone: '022-12345678',
        email: 'info@cityhospital.com',
        registrationNumber: 'HOSP001',
        isActive: true,
        createdAt: now,
        updatedAt: now
      }
    ]);

    // 2. DEPARTMENTS
    await queryInterface.bulkInsert('departments', [
      { id: 1, department_name: 'Cardiology', hospital_id: 1, is_active: true, createdAt: now, updatedAt: now },
      { id: 2, department_name: 'Neurology', hospital_id: 1, is_active: true, createdAt: now, updatedAt: now },
      { id: 3, department_name: 'Pediatrics', hospital_id: 1, is_active: true, createdAt: now, updatedAt: now },
      { id: 4, department_name: 'Orthopedics', hospital_id: 1, is_active: true, createdAt: now, updatedAt: now },
      { id: 5, department_name: 'Gynecology', hospital_id: 1, is_active: true, createdAt: now, updatedAt: now },
      { id: 6, department_name: 'Emergency', hospital_id: 1, is_active: true, createdAt: now, updatedAt: now }
    ]);

    // 3. EMPLOYEES
    await queryInterface.bulkInsert('employees', [
      { employee_id: 1, emp_code: 'EMP001', full_name: 'Nurse Sarah Williams', gender: 'F', mobile: '9876543210', email: 'sarah.nurse@hospital.com', role: 'Nurse', department_id: 1, hospital_id: 1, joining_date: '2023-01-15', is_active: true, createdAt: now, updatedAt: now },
      { employee_id: 2, emp_code: 'EMP002', full_name: 'Receptionist John Doe', gender: 'M', mobile: '9876543211', email: 'john.reception@hospital.com', role: 'Receptionist', department_id: 6, hospital_id: 1, joining_date: '2023-02-01', is_active: true, createdAt: now, updatedAt: now },
      { employee_id: 3, emp_code: 'EMP003', full_name: 'Lab Tech Maria Garcia', gender: 'F', mobile: '9876543212', email: 'maria.lab@hospital.com', role: 'Lab Technician', department_id: 6, hospital_id: 1, joining_date: '2023-03-10', is_active: true, createdAt: now, updatedAt: now },
      { employee_id: 4, emp_code: 'EMP004', full_name: 'Pharmacist David Lee', gender: 'M', mobile: '9876543213', email: 'david.pharma@hospital.com', role: 'Pharmacist', department_id: 6, hospital_id: 1, joining_date: '2023-04-05', is_active: true, createdAt: now, updatedAt: now }
    ]);

    // 4. DOCTORS
    await queryInterface.bulkInsert('doctors', [
      { id: 1, name: 'Dr. Sarah Johnson', specialization: 'Cardiologist', registration_number: 'MED12345', email: 'sarah.johnson@hospital.com', phone: '9876501001', experience: 12, hospital_id: 1, is_active: true, createdAt: now, updatedAt: now },
      { id: 2, name: 'Dr. Michael Chen', specialization: 'Neurologist', registration_number: 'MED12346', email: 'michael.chen@hospital.com', phone: '9876501002', experience: 10, hospital_id: 1, is_active: true, createdAt: now, updatedAt: now },
      { id: 3, name: 'Dr. Priya Sharma', specialization: 'Pediatrician', registration_number: 'MED12347', email: 'priya.sharma@hospital.com', phone: '9876501003', experience: 8, hospital_id: 1, is_active: true, createdAt: now, updatedAt: now },
      { id: 4, name: 'Dr. Rajesh Kumar', specialization: 'Orthopedic Surgeon', registration_number: 'MED12348', email: 'rajesh.kumar@hospital.com', phone: '9876501004', experience: 15, hospital_id: 1, is_active: true, createdAt: now, updatedAt: now },
      { id: 5, name: 'Dr. Emily Davis', specialization: 'Gynecologist', registration_number: 'MED12349', email: 'emily.davis@hospital.com', phone: '9876501005', experience: 9, hospital_id: 1, is_active: true, createdAt: now, updatedAt: now }
    ]);

    // 5. USERS (password: password123 for all)
    const hashedPassword = await bcrypt.hash('password123', 10);
    await queryInterface.bulkInsert('users', [
      { id: 1, name: 'Admin User', email: 'admin@hospital.com', password: hashedPassword, role: 'admin', employee_id: null, doctor_id: null, hospital_id: 1, isActive: true, createdAt: now, updatedAt: now },
      { id: 2, name: 'Dr. Sarah Johnson', email: 'sarah.johnson@hospital.com', password: hashedPassword, role: 'doctor', employee_id: null, doctor_id: 1, hospital_id: 1, isActive: true, createdAt: now, updatedAt: now },
      { id: 3, name: 'Dr. Michael Chen', email: 'michael.chen@hospital.com', password: hashedPassword, role: 'doctor', employee_id: null, doctor_id: 2, hospital_id: 1, isActive: true, createdAt: now, updatedAt: now },
      { id: 4, name: 'Dr. Priya Sharma', email: 'priya.sharma@hospital.com', password: hashedPassword, role: 'doctor', employee_id: null, doctor_id: 3, hospital_id: 1, isActive: true, createdAt: now, updatedAt: now },
      { id: 5, name: 'Nurse Sarah', email: 'sarah.nurse@hospital.com', password: hashedPassword, role: 'nurse', employee_id: 1, doctor_id: null, hospital_id: 1, isActive: true, createdAt: now, updatedAt: now },
      { id: 6, name: 'Receptionist John', email: 'john.reception@hospital.com', password: hashedPassword, role: 'receptionist', employee_id: 2, doctor_id: null, hospital_id: 1, isActive: true, createdAt: now, updatedAt: now }
    ]);

    // 6. DOCTOR SCHEDULES
    await queryInterface.bulkInsert('doctor_schedules', [
      { schedule_id: 1, doctor_id: 1, day_of_week: 'Monday', start_time: '09:00:00', end_time: '17:00:00', slot_duration_minutes: 15, max_appointments: 32, hospital_id: 1, is_active: true, createdAt: now, updatedAt: now },
      { schedule_id: 2, doctor_id: 1, day_of_week: 'Wednesday', start_time: '09:00:00', end_time: '17:00:00', slot_duration_minutes: 15, max_appointments: 32, hospital_id: 1, is_active: true, createdAt: now, updatedAt: now },
      { schedule_id: 3, doctor_id: 1, day_of_week: 'Friday', start_time: '09:00:00', end_time: '13:00:00', slot_duration_minutes: 15, max_appointments: 16, hospital_id: 1, is_active: true, createdAt: now, updatedAt: now },
      { schedule_id: 4, doctor_id: 2, day_of_week: 'Tuesday', start_time: '10:00:00', end_time: '18:00:00', slot_duration_minutes: 30, max_appointments: 16, hospital_id: 1, is_active: true, createdAt: now, updatedAt: now },
      { schedule_id: 5, doctor_id: 2, day_of_week: 'Thursday', start_time: '10:00:00', end_time: '18:00:00', slot_duration_minutes: 30, max_appointments: 16, hospital_id: 1, is_active: true, createdAt: now, updatedAt: now },
      { schedule_id: 6, doctor_id: 3, day_of_week: 'Monday', start_time: '08:00:00', end_time: '14:00:00', slot_duration_minutes: 20, max_appointments: 18, hospital_id: 1, is_active: true, createdAt: now, updatedAt: now },
      { schedule_id: 7, doctor_id: 3, day_of_week: 'Wednesday', start_time: '08:00:00', end_time: '14:00:00', slot_duration_minutes: 20, max_appointments: 18, hospital_id: 1, is_active: true, createdAt: now, updatedAt: now },
      { schedule_id: 8, doctor_id: 3, day_of_week: 'Friday', start_time: '08:00:00', end_time: '14:00:00', slot_duration_minutes: 20, max_appointments: 18, hospital_id: 1, is_active: true, createdAt: now, updatedAt: now }
    ]);

    // 7. PATIENTS
    await queryInterface.bulkInsert('patients', [
      { patient_id: 1, uhid: 'UHID001', first_name: 'Amit', last_name: 'Patel', gender: 'M', date_of_birth: '1985-05-15', age: 39, blood_group: 'O+', mobile_number: '9123456789', email: 'amit.patel@email.com', city: 'Mumbai', state: 'Maharashtra', hospital_id: 1, isActive: true, createdAt: now, updatedAt: now },
      { patient_id: 2, uhid: 'UHID002', first_name: 'Priya', last_name: 'Singh', gender: 'F', date_of_birth: '1990-08-22', age: 34, blood_group: 'A+', mobile_number: '9123456790', email: 'priya.singh@email.com', city: 'Mumbai', state: 'Maharashtra', hospital_id: 1, isActive: true, createdAt: now, updatedAt: now },
      { patient_id: 3, uhid: 'UHID003', first_name: 'Rahul', last_name: 'Verma', gender: 'M', date_of_birth: '1978-12-10', age: 45, blood_group: 'B+', mobile_number: '9123456791', email: 'rahul.verma@email.com', city: 'Mumbai', state: 'Maharashtra', hospital_id: 1, isActive: true, createdAt: now, updatedAt: now },
      { patient_id: 4, uhid: 'UHID004', first_name: 'Sneha', last_name: 'Reddy', gender: 'F', date_of_birth: '2015-03-20', age: 9, blood_group: 'AB+', mobile_number: '9123456792', email: 'sneha.parent@email.com', city: 'Mumbai', state: 'Maharashtra', hospital_id: 1, isActive: true, createdAt: now, updatedAt: now },
      { patient_id: 5, uhid: 'UHID005', first_name: 'Vikram', last_name: 'Malhotra', gender: 'M', date_of_birth: '1995-07-18', age: 29, blood_group: 'O-', mobile_number: '9123456793', email: 'vikram.m@email.com', city: 'Mumbai', state: 'Maharashtra', hospital_id: 1, isActive: true, createdAt: now, updatedAt: now }
    ]);

    // 8. OPD APPOINTMENTS
    await queryInterface.bulkInsert('opd_appointments', [
      { appointment_id: 1, patient_id: 1, doctor_id: 1, department_id: 1, appointment_date: '2024-01-20', appointment_time: '09:00:00', visit_type: 'New', hospital_id: 1, is_active: true, createdAt: now, updatedAt: now },
      { appointment_id: 2, patient_id: 2, doctor_id: 2, department_id: 2, appointment_date: '2024-01-20', appointment_time: '10:00:00', visit_type: 'New', hospital_id: 1, is_active: true, createdAt: now, updatedAt: now },
      { appointment_id: 3, patient_id: 3, doctor_id: 1, department_id: 1, appointment_date: '2024-01-21', appointment_time: '09:30:00', visit_type: 'Follow-up', hospital_id: 1, is_active: true, createdAt: now, updatedAt: now },
      { appointment_id: 4, patient_id: 4, doctor_id: 3, department_id: 3, appointment_date: '2024-01-22', appointment_time: '08:00:00', visit_type: 'New', hospital_id: 1, is_active: true, createdAt: now, updatedAt: now }
    ]);

    // 9. WARDS
    await queryInterface.bulkInsert('wards', [
      { ward_id: 1, ward_name: 'General Ward A', ward_type: 'General', floor_number: 1, total_beds: 20, hospital_id: 1, is_active: true, createdAt: now, updatedAt: now },
      { ward_id: 2, ward_name: 'ICU Ward', ward_type: 'ICU', floor_number: 2, total_beds: 10, hospital_id: 1, is_active: true, createdAt: now, updatedAt: now },
      { ward_id: 3, ward_name: 'Private Ward', ward_type: 'Private', floor_number: 3, total_beds: 15, hospital_id: 1, is_active: true, createdAt: now, updatedAt: now }
    ]);

    // 10. BEDS
    await queryInterface.bulkInsert('beds', [
      { bed_id: 1, bed_number: 'A101', ward_id: 1, bed_type: 'General', status: 'Available', hospital_id: 1, is_active: true, createdAt: now, updatedAt: now },
      { bed_id: 2, bed_number: 'A102', ward_id: 1, bed_type: 'General', status: 'Available', hospital_id: 1, is_active: true, createdAt: now, updatedAt: now },
      { bed_id: 3, bed_number: 'ICU01', ward_id: 2, bed_type: 'ICU', status: 'Available', hospital_id: 1, is_active: true, createdAt: now, updatedAt: now },
      { bed_id: 4, bed_number: 'P301', ward_id: 3, bed_type: 'Private', status: 'Available', hospital_id: 1, is_active: true, createdAt: now, updatedAt: now }
    ]);

    // 11. INVENTORY CATEGORIES
    await queryInterface.bulkInsert('inventory_categories', [
      { category_id: 1, category_name: 'Medical Supplies', hospital_id: 1, is_active: true, createdAt: now, updatedAt: now },
      { category_id: 2, category_name: 'Surgical Instruments', hospital_id: 1, is_active: true, createdAt: now, updatedAt: now },
      { category_id: 3, category_name: 'Consumables', hospital_id: 1, is_active: true, createdAt: now, updatedAt: now }
    ]);

    // 12. INVENTORY ITEMS
    await queryInterface.bulkInsert('inventory_items', [
      { item_id: 1, item_name: 'Surgical Gloves', category_id: 3, unit: 'Box', reorder_level: 50, current_stock: 200, hospital_id: 1, is_active: true, createdAt: now, updatedAt: now },
      { item_id: 2, item_name: 'Syringes 5ml', category_id: 3, unit: 'Pack', reorder_level: 100, current_stock: 500, hospital_id: 1, is_active: true, createdAt: now, updatedAt: now },
      { item_id: 3, item_name: 'Bandages', category_id: 1, unit: 'Roll', reorder_level: 30, current_stock: 150, hospital_id: 1, is_active: true, createdAt: now, updatedAt: now }
    ]);

    // 13. VENDORS
    await queryInterface.bulkInsert('vendors', [
      { vendor_id: 1, vendor_name: 'MedSupply Co.', contact_person: 'Rajesh Kumar', phone: '9876543220', email: 'contact@medsupply.com', address: 'Mumbai', hospital_id: 1, is_active: true, createdAt: now, updatedAt: now },
      { vendor_id: 2, vendor_name: 'HealthCare Supplies', contact_person: 'Priya Shah', phone: '9876543221', email: 'info@healthcare.com', address: 'Delhi', hospital_id: 1, is_active: true, createdAt: now, updatedAt: now }
    ]);

    // 14. EQUIPMENT
    await queryInterface.bulkInsert('equipment', [
      { equipment_id: 1, equipment_name: 'X-Ray Machine', equipment_code: 'EQ001', category: 'Radiology', status: 'Operational', purchase_date: '2023-01-15', hospital_id: 1, is_active: true, createdAt: now, updatedAt: now },
      { equipment_id: 2, equipment_name: 'ECG Machine', equipment_code: 'EQ002', category: 'Cardiology', status: 'Operational', purchase_date: '2023-02-20', hospital_id: 1, is_active: true, createdAt: now, updatedAt: now },
      { equipment_id: 3, equipment_name: 'Ventilator', equipment_code: 'EQ003', category: 'ICU', status: 'Operational', purchase_date: '2023-03-10', hospital_id: 1, is_active: true, createdAt: now, updatedAt: now }
    ]);

    // 15. CHARGE MASTER
    await queryInterface.bulkInsert('charge_master', [
      { charge_id: 1, charge_code: 'CONS001', charge_name: 'OPD Consultation', charge_type: 'Consultation', amount: 500, hospital_id: 1, is_active: true, createdAt: now, updatedAt: now },
      { charge_id: 2, charge_code: 'LAB001', charge_name: 'Blood Test - CBC', charge_type: 'Laboratory', amount: 300, hospital_id: 1, is_active: true, createdAt: now, updatedAt: now },
      { charge_id: 3, charge_code: 'RAD001', charge_name: 'X-Ray Chest', charge_type: 'Radiology', amount: 800, hospital_id: 1, is_active: true, createdAt: now, updatedAt: now },
      { charge_id: 4, charge_code: 'BED001', charge_name: 'General Ward Bed', charge_type: 'Bed', amount: 1000, hospital_id: 1, is_active: true, createdAt: now, updatedAt: now }
    ]);

    // 16. LAB TESTS
    await queryInterface.bulkInsert('lab_tests', [
      { test_id: 1, test_code: 'CBC', test_name: 'Complete Blood Count', category: 'Hematology', price: 300, hospital_id: 1, is_active: true, createdAt: now, updatedAt: now },
      { test_id: 2, test_code: 'LFT', test_name: 'Liver Function Test', category: 'Biochemistry', price: 500, hospital_id: 1, is_active: true, createdAt: now, updatedAt: now },
      { test_id: 3, test_code: 'RFT', test_name: 'Renal Function Test', category: 'Biochemistry', price: 450, hospital_id: 1, is_active: true, createdAt: now, updatedAt: now }
    ]);

    // 17. MEDICINE
    await queryInterface.bulkInsert('medicine', [
      { medicine_id: 1, medicine_name: 'Paracetamol 500mg', generic_name: 'Paracetamol', category: 'Analgesic', unit: 'Tablet', hospital_id: 1, is_active: true, createdAt: now, updatedAt: now },
      { medicine_id: 2, medicine_name: 'Amoxicillin 250mg', generic_name: 'Amoxicillin', category: 'Antibiotic', unit: 'Capsule', hospital_id: 1, is_active: true, createdAt: now, updatedAt: now },
      { medicine_id: 3, medicine_name: 'Omeprazole 20mg', generic_name: 'Omeprazole', category: 'Antacid', unit: 'Tablet', hospital_id: 1, is_active: true, createdAt: now, updatedAt: now }
    ]);

    // 18. MEDICINE BATCHES
    await queryInterface.bulkInsert('medicine_batches', [
      { batch_id: 1, medicine_id: 1, batch_number: 'BATCH001', expiry_date: '2025-12-31', quantity: 1000, price_per_unit: 5, hospital_id: 1, is_active: true, createdAt: now, updatedAt: now },
      { batch_id: 2, medicine_id: 2, batch_number: 'BATCH002', expiry_date: '2025-10-31', quantity: 500, price_per_unit: 15, hospital_id: 1, is_active: true, createdAt: now, updatedAt: now },
      { batch_id: 3, medicine_id: 3, batch_number: 'BATCH003', expiry_date: '2026-06-30', quantity: 800, price_per_unit: 10, hospital_id: 1, is_active: true, createdAt: now, updatedAt: now }
    ]);

    // 19. OT ROOMS
    await queryInterface.bulkInsert('ot_rooms', [
      { room_id: 1, room_number: 'OT1', room_name: 'Operation Theatre 1', status: 'Available', hospital_id: 1, is_active: true, createdAt: now, updatedAt: now },
      { room_id: 2, room_number: 'OT2', room_name: 'Operation Theatre 2', status: 'Available', hospital_id: 1, is_active: true, createdAt: now, updatedAt: now }
    ]);

    // 20. RADIOLOGY TESTS
    await queryInterface.bulkInsert('radiology_tests', [
      { test_id: 1, test_code: 'XRAY001', test_name: 'X-Ray Chest', category: 'X-Ray', price: 800, hospital_id: 1, is_active: true, createdAt: now, updatedAt: now },
      { test_id: 2, test_code: 'CT001', test_name: 'CT Scan Brain', category: 'CT Scan', price: 3500, hospital_id: 1, is_active: true, createdAt: now, updatedAt: now },
      { test_id: 3, test_code: 'MRI001', test_name: 'MRI Spine', category: 'MRI', price: 5000, hospital_id: 1, is_active: true, createdAt: now, updatedAt: now }
    ]);

    console.log('✅ All seed data inserted successfully!');
  },

  async down(queryInterface, Sequelize) {
    // Delete in reverse order of dependencies
    await queryInterface.bulkDelete('radiology_tests', null, {});
    await queryInterface.bulkDelete('ot_rooms', null, {});
    await queryInterface.bulkDelete('medicine_batches', null, {});
    await queryInterface.bulkDelete('medicine', null, {});
    await queryInterface.bulkDelete('lab_tests', null, {});
    await queryInterface.bulkDelete('charge_master', null, {});
    await queryInterface.bulkDelete('equipment', null, {});
    await queryInterface.bulkDelete('vendors', null, {});
    await queryInterface.bulkDelete('inventory_items', null, {});
    await queryInterface.bulkDelete('inventory_categories', null, {});
    await queryInterface.bulkDelete('beds', null, {});
    await queryInterface.bulkDelete('wards', null, {});
    await queryInterface.bulkDelete('opd_appointments', null, {});
    await queryInterface.bulkDelete('patients', null, {});
    await queryInterface.bulkDelete('doctor_schedules', null, {});
    await queryInterface.bulkDelete('users', null, {});
    await queryInterface.bulkDelete('doctors', null, {});
    await queryInterface.bulkDelete('employees', null, {});
    await queryInterface.bulkDelete('departments', null, {});
    await queryInterface.bulkDelete('hospitals', null, {});
  }
};
