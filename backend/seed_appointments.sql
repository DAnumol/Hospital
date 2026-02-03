-- Insert Sample OPD Appointments
INSERT INTO opd_appointments (appointment_id, patient_id, doctor_id, department_id, appointment_date, appointment_time, visit_type, status, hospital_id, is_active, createdAt, updatedAt) VALUES
(1, 1, 1, 1, '2024-01-29', '09:00:00', 'New', 'Booked', 1, 1, NOW(), NOW()),
(2, 2, 2, 2, '2024-01-30', '10:00:00', 'New', 'Booked', 1, 1, NOW(), NOW()),
(3, 3, 1, 1, '2024-01-29', '09:30:00', 'Follow-up', 'Checked-in', 1, 1, NOW(), NOW()),
(4, 1, 3, 3, '2024-01-29', '08:00:00', 'New', 'Completed', 1, 1, NOW(), NOW()),
(5, 2, 1, 1, '2024-01-31', '10:00:00', 'Follow-up', 'Booked', 1, 1, NOW(), NOW());
