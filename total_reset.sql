-- 1. Wipe everything in order
TRUNCATE TABLE appointments, patients, timeslots, doctors, categories RESTART IDENTITY CASCADE;

-- 2. Insert Categories (These will be ID 1, 2, 3...)
INSERT INTO categories (category_name, description) VALUES 
('Cardiology', 'Heart health'),
('Neurology', 'Brain health'),
('Orthopedics', 'Bone health');

-- 3. Insert Doctors (Linked to Category IDs 1 and 2)
INSERT INTO doctors (category_id, name, specialization, experience, phone, email) VALUES 
(1, 'Dr. Sarah Smith', 'Cardiologist', '15 years', '555-0101', 'smith@hosp.com'),
(1, 'Dr. Mark Jones', 'Heart Surgeon', '10 years', '555-0102', 'jones@hosp.com'),
(2, 'Dr. Alice Lee', 'Neurologist', '12 years', '555-0103', 'lee@hosp.com');

-- 4. Insert Timeslots (Linked to Doctor IDs 1 and 2)
INSERT INTO timeslots (doctor_id, slot_date, slot_time) VALUES 
(1, CURRENT_DATE + 1, '09:00:00'), 
(1, CURRENT_DATE + 1, '10:00:00'), 
(2, CURRENT_DATE + 1, '09:00:00');