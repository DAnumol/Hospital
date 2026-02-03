'use strict';
const bcrypt = require('bcrypt');

module.exports = {
  async up(queryInterface, Sequelize) {
    const now = new Date();
    const hashedPassword = await bcrypt.hash('password123', 10);

    // 1. HOSPITAL
    await queryInterface.bulkInsert('hospitals', [{
      id: 1,
      hospitalName: 'City General Hospital',
      licenseNumber: 'LIC001',
      address: '123 Main Street, Mumbai, Maharashtra, 400001',
      phone: '022-12345678',
      hospitalEmail: 'info@cityhospital.com',
      hospitalType: 'general',
      isActive: true,
      createdAt: now,
      updatedAt: now
    }]);

    // 2. DEPARTMENTS
    await queryInterface.bulkInsert('departments', [
      { id: 1, department_code: 'CARD', department_name: 'Cardiology', hospital_id: 1, is_active: true, createdAt: now, updatedAt: now },
      { id: 2, department_code: 'NEUR', department_name: 'Neurology', hospital_id: 1, is_active: true, createdAt: now, updatedAt: now },
      { id: 3, department_code: 'PEDI', department_name: 'Pediatrics', hospital_id: 1, is_active: true, createdAt: now, updatedAt: now },
      { id: 4, department_code: 'ORTH', department_name: 'Orthopedics', hospital_id: 1, is_active: true, createdAt: now, updatedAt: now },
      { id: 5, department_code: 'GYNE', department_name: 'Gynecology', hospital_id: 1, is_active: true, createdAt: now, updatedAt: now },
      { id: 6, department_code: 'EMER', department_name: 'Emergency', hospital_id: 1, is_active: true, createdAt: now, updatedAt: now }
    ]);

    // 3. EMPLOYEES
    await queryInterface.bulkInsert('employees', [
      { employee_id: 1, emp_code: 'EMP001', full_name: 'Nurse Sarah Williams', gender: 'F', mobile: '9876543210', email: 'sarah.nurse@hospital.com', role: 'Nurse', department_id: 1, hospital_id: 1, joining_date: '2023-01-15', is_active: true, createdAt: now, updatedAt: now },
      { employee_id: 2, emp_code: 'EMP002', full_name: 'Receptionist John Doe', gender: 'M', mobile: '9876543211', email: 'john.reception@hospital.com', role: 'Receptionist', department_id: 6, hospital_id: 1, joining_date: '2023-02-01', is_active: true, createdAt: now, updatedAt: now },
      { employee_id: 3, emp_code: 'EMP003', full_name: 'Lab Tech Maria Garcia', gender: 'F', mobile: '9876543212', email: 'maria.lab@hospital.com', role: 'Lab Technician', department_id: 6, hospital_id: 1, joining_date: '2023-03-10', is_active: true, createdAt: now, updatedAt: now }
    ]);

    // 4. DOCTORS
    await queryInterface.bulkInsert('doctors', [
      { id: 1, name: 'Dr. Sarah Johnson', specialization: 'Cardiologist', registration_number: 'MED12345', email: 'sarah.johnson@hospital.com', phone: '9876501001', experience: 12, department_id: 1, hospital_id: 1, is_active: true, createdAt: now, updatedAt: now },
      { id: 2, name: 'Dr. Michael Chen', specialization: 'Neurologist', registration_number: 'MED12346', email: 'michael.chen@hospital.com', phone: '9876501002', experience: 10, department_id: 2, hospital_id: 1, is_active: true, createdAt: now, updatedAt: now },
      { id: 3, name: 'Dr. Priya Sharma', specialization: 'Pediatrician', registration_number: 'MED12347', email: 'priya.sharma@hospital.com', phone: '9876501003', experience: 8, department_id: 3, hospital_id: 1, is_active: true, createdAt: now, updatedAt: now }
    ]);

    // 5. USERS (password: password123)
    await queryInterface.bulkInsert('users', [
      { id: 1, name: 'Admin User', email: 'admin@hospital.com', password: hashedPassword, role: 'admin', employee_id: null, doctor_id: null, hospital_id: 1, isActive: true, createdAt: now, updatedAt: now },
      { id: 2, name: 'Dr. Sarah Johnson', email: 'sarah.johnson@hospital.com', password: hashedPassword, role: 'doctor', employee_id: null, doctor_id: 1, hospital_id: 1, isActive: true, createdAt: now, updatedAt: now },
      { id: 3, name: 'Dr. Michael Chen', email: 'michael.chen@hospital.com', password: hashedPassword, role: 'doctor', employee_id: null, doctor_id: 2, hospital_id: 1, isActive: true, createdAt: now, updatedAt: now },
      { id: 4, name: 'Nurse Sarah', email: 'sarah.nurse@hospital.com', password: hashedPassword, role: 'nurse', employee_id: 1, doctor_id: null, hospital_id: 1, isActive: true, createdAt: now, updatedAt: now },
      { id: 5, name: 'Receptionist John', email: 'john.reception@hospital.com', password: hashedPassword, role: 'receptionist', employee_id: 2, doctor_id: null, hospital_id: 1, isActive: true, createdAt: now, updatedAt: now }
    ]);

    // 6. DOCTOR SCHEDULES
    await queryInterface.bulkInsert('doctor_schedules', [
      { schedule_id: 1, doctor_id: 1, day_of_week: 'Monday', start_time: '09:00:00', end_time: '17:00:00', slot_duration_minutes: 15, max_appointments: 32, hospital_id: 1, is_active: true, createdAt: now, updatedAt: now },
      { schedule_id: 2, doctor_id: 1, day_of_week: 'Wednesday', start_time: '09:00:00', end_time: '17:00:00', slot_duration_minutes: 15, max_appointments: 32, hospital_id: 1, is_active: true, createdAt: now, updatedAt: now },
      { schedule_id: 3, doctor_id: 2, day_of_week: 'Tuesday', start_time: '10:00:00', end_time: '18:00:00', slot_duration_minutes: 30, max_appointments: 16, hospital_id: 1, is_active: true, createdAt: now, updatedAt: now },
      { schedule_id: 4, doctor_id: 3, day_of_week: 'Monday', start_time: '08:00:00', end_time: '14:00:00', slot_duration_minutes: 20, max_appointments: 18, hospital_id: 1, is_active: true, createdAt: now, updatedAt: now }
    ]);

    // 7. PATIENTS
    await queryInterface.bulkInsert('patients', [
      { patient_id: 1, uhid: 'UHID001', first_name: 'Amit', last_name: 'Patel', gender: 'M', date_of_birth: '1985-05-15', age: 39, blood_group: 'O+', mobile_number: '9123456789', email: 'amit.patel@email.com', city: 'Mumbai', state: 'Maharashtra', hospital_id: 1, isActive: true, createdAt: now, updatedAt: now },
      { patient_id: 2, uhid: 'UHID002', first_name: 'Priya', last_name: 'Singh', gender: 'F', date_of_birth: '1990-08-22', age: 34, blood_group: 'A+', mobile_number: '9123456790', email: 'priya.singh@email.com', city: 'Mumbai', state: 'Maharashtra', hospital_id: 1, isActive: true, createdAt: now, updatedAt: now },
      { patient_id: 3, uhid: 'UHID003', first_name: 'Rahul', last_name: 'Verma', gender: 'M', date_of_birth: '1978-12-10', age: 45, blood_group: 'B+', mobile_number: '9123456791', email: 'rahul.verma@email.com', city: 'Mumbai', state: 'Maharashtra', hospital_id: 1, isActive: true, createdAt: now, updatedAt: now }
    ]);

    // 8. WARDS
    await queryInterface.bulkInsert('wards', [
      { ward_id: 1, ward_name: 'General Ward A', ward_type: 'General', floor_number: 1, total_beds: 20, available_beds: 20, hospital_id: 1, is_active: true, createdAt: now, updatedAt: now },
      { ward_id: 2, ward_name: 'ICU Ward', ward_type: 'ICU', floor_number: 2, total_beds: 10, available_beds: 10, hospital_id: 1, is_active: true, createdAt: now, updatedAt: now }
    ]);

    // 9. BEDS
    await queryInterface.bulkInsert('beds', [
      { bed_id: 1, bed_number: 'A101', ward_id: 1, bed_type: 'General', status: 'Available', hospital_id: 1, is_active: true, createdAt: now, updatedAt: now },
      { bed_id: 2, bed_number: 'A102', ward_id: 1, bed_type: 'General', status: 'Available', hospital_id: 1, is_active: true, createdAt: now, updatedAt: now },
      { bed_id: 3, bed_number: 'ICU01', ward_id: 2, bed_type: 'ICU', status: 'Available', hospital_id: 1, is_active: true, createdAt: now, updatedAt: now }
    ]);

    // 10. INVENTORY CATEGORIES
    await queryInterface.bulkInsert('inventory_categories', [
      { category_id: 1, category_name: 'Medical Supplies', hospital_id: 1, is_active: true, createdAt: now, updatedAt: now },
      { category_id: 2, category_name: 'Surgical Instruments', hospital_id: 1, is_active: true, createdAt: now, updatedAt: now }
    ]);

    // 11. INVENTORY ITEMS
    await queryInterface.bulkInsert('inventory_items', [
      { item_id: 1, item_name: 'Surgical Gloves', category_id: 1, unit: 'Box', reorder_level: 50, current_stock: 200, hospital_id: 1, is_active: true, createdAt: now, updatedAt: now },
      { item_id: 2, item_name: 'Syringes 5ml', category_id: 1, unit: 'Pack', reorder_level: 100, current_stock: 500, hospital_id: 1, is_active: true, createdAt: now, updatedAt: now }
    ]);

    // 12. VENDORS
    await queryInterface.bulkInsert('vendors', [
      { vendor_id: 1, vendor_name: 'MedSupply Co.', contact_person: 'Rajesh Kumar', phone: '9876543220', email: 'contact@medsupply.com', address: 'Mumbai', hospital_id: 1, is_active: true, createdAt: now, updatedAt: now }
    ]);

    // 13. EQUIPMENT
    await queryInterface.bulkInsert('equipment', [
      { equipment_id: 1, equipment_name: 'X-Ray Machine', equipment_code: 'EQ001', category: 'Radiology', status: 'Operational', purchase_date: '2023-01-15', hospital_id: 1, is_active: true, createdAt: now, updatedAt: now },
      { equipment_id: 2, equipment_name: 'ECG Machine', equipment_code: 'EQ002', category: 'Cardiology', status: 'Operational', purchase_date: '2023-02-20', hospital_id: 1, is_active: true, createdAt: now, updatedAt: now }
    ]);

    // 14. CHARGE MASTER
    await queryInterface.bulkInsert('charge_master', [
      { charge_id: 1, charge_code: 'CONS001', charge_name: 'OPD Consultation', charge_type: 'Consultation', amount: 500, hospital_id: 1, is_active: true, createdAt: now, updatedAt: now },
      { charge_id: 2, charge_code: 'LAB001', charge_name: 'Blood Test - CBC', charge_type: 'Laboratory', amount: 300, hospital_id: 1, is_active: true, createdAt: now, updatedAt: now }
    ]);

    console.log('✅ Seed data inserted successfully!');
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete('charge_master', null, {});
    await queryInterface.bulkDelete('equipment', null, {});
    await queryInterface.bulkDelete('vendors', null, {});
    await queryInterface.bulkDelete('inventory_items', null, {});
    await queryInterface.bulkDelete('inventory_categories', null, {});
    await queryInterface.bulkDelete('beds', null, {});
    await queryInterface.bulkDelete('wards', null, {});
    await queryInterface.bulkDelete('patients', null, {});
    await queryInterface.bulkDelete('doctor_schedules', null, {});
    await queryInterface.bulkDelete('users', null, {});
    await queryInterface.bulkDelete('doctors', null, {});
    await queryInterface.bulkDelete('employees', null, {});
    await queryInterface.bulkDelete('departments', null, {});
    await queryInterface.bulkDelete('hospitals', null, {});
  }
};
