-- Create tables if they don't exist
CREATE TABLE IF NOT EXISTS timeslots (
    slot_id SERIAL PRIMARY KEY,
    doctor_id INT REFERENCES doctors(doctor_id),
    slot_date DATE NOT NULL,
    slot_time TIME NOT NULL,
    is_available BOOLEAN DEFAULT TRUE
);

CREATE TABLE IF NOT EXISTS patients (
    patient_id SERIAL PRIMARY KEY,
    full_name VARCHAR(100) NOT NULL,
    date_of_birth DATE NOT NULL,
    gender VARCHAR(20),
    phone VARCHAR(20),
    email VARCHAR(100),
    address TEXT
);

CREATE TABLE IF NOT EXISTS appointments (
    appointment_id SERIAL PRIMARY KEY,
    patient_id INT REFERENCES patients(patient_id),
    doctor_id INT REFERENCES doctors(doctor_id),
    slot_id INT REFERENCES timeslots(slot_id),
    appointment_date DATE,
    appointment_time TIME,
    notes TEXT,
    status VARCHAR(20) DEFAULT 'Scheduled'
);

-- Clear old slots to avoid confusion
DELETE FROM timeslots;

-- INSERT SLOTS USING THE CORRECT IDs (10, 11, 12)
INSERT INTO timeslots (doctor_id, slot_date, slot_time) VALUES 
(10, CURRENT_DATE + 1, '09:00:00'), 
(10, CURRENT_DATE + 1, '10:00:00'), 
(10, CURRENT_DATE + 1, '11:00:00'),
(11, CURRENT_DATE + 1, '09:30:00'), 
(11, CURRENT_DATE + 1, '10:30:00'),
(12, CURRENT_DATE + 1, '14:00:00'),
(12, CURRENT_DATE + 1, '15:00:00');