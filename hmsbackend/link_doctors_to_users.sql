-- Link existing users to doctors
UPDATE users SET doctor_id = 1 WHERE email = 'Anu@gmail.com';
UPDATE users SET doctor_id = 2 WHERE email = 'bibisha@gmail.com';
UPDATE users SET doctor_id = 3 WHERE email = 'sharon@gmail.com';

-- Create new users for Dr. Sarah Johnson and Dr. Michael Chen
-- Password for both: password123
INSERT INTO users (name, email, password, role, doctor_id, hospital_id, isActive, createdAt, updatedAt) VALUES
('Dr. Sarah Johnson', 'sarah.johnson@hospital.com', '$2b$10$L4jCCUymtE7WvIcLqh69SeSazDJhAljtOQr8b3ZjUQcQ/7dymUxRu', 'doctor', 1, 1, 1, NOW(), NOW()),
('Dr. Michael Chen', 'michael.chen@hospital.com', '$2b$10$L4jCCUymtE7WvIcLqh69SeSazDJhAljtOQr8b3ZjUQcQ/7dymUxRu', 'doctor', 2, 1, 1, NOW(), NOW());
