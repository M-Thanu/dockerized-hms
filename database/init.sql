-- Create Categories Table
CREATE TABLE IF NOT EXISTS categories (
    category_id SERIAL PRIMARY KEY,
    category_name VARCHAR(100) NOT NULL,
    description TEXT
);

-- Insert Sample Data (Match the names used in your CategoryCard.jsx)
INSERT INTO categories (category_name, description) VALUES 
('Cardiology', 'Specialized care for heart and cardiovascular conditions.'),
('Neurology', 'Expert treatment for brain and nervous system disorders.'),
('Orthopedics', 'Comprehensive care for bones, joints, and muscles.'),
('Pediatrics', 'Dedicated medical care for infants, children, and adolescents.'),
('Dermatology', 'Advanced treatment for skin, hair, and nail conditions.');

-- Optional: Create Doctors table (if your app needs it next)
CREATE TABLE IF NOT EXISTS doctors (
    doctor_id SERIAL PRIMARY KEY,
    category_id INT REFERENCES categories(category_id),
    name VARCHAR(100) NOT NULL,
    specialization VARCHAR(100),
    experience VARCHAR(50)
);

-- Create Doctors Table
CREATE TABLE IF NOT EXISTS doctors (
    doctor_id SERIAL PRIMARY KEY,
    category_id INT REFERENCES categories(category_id),
    name VARCHAR(100) NOT NULL,
    specialization VARCHAR(100),
    experience VARCHAR(50),
    image_url TEXT
);

-- Insert Sample Doctors
INSERT INTO doctors (category_id, name, specialization, experience) VALUES 
(1, 'Dr. Smith', 'Senior Cardiologist', '15 years'),
(1, 'Dr. Jones', 'Heart Surgeon', '10 years'),
(2, 'Dr. Lee', 'Neurologist', '8 years'),
(3, 'Dr. Brown', 'Orthopedic Surgeon', '12 years'),
(4, 'Dr. Wilson', 'Pediatrician', '20 years'),
(5, 'Dr. Garcia', 'Dermatologist', '5 years');