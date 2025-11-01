
-- ==============================
-- STEP 1: CREATE THE DATABASE
-- ==============================
CREATE DATABASE IF NOT EXISTS hospital_db;
USE hospital_db;

-- ==============================
-- STEP 2: CREATE TABLE - DOCTORS
-- Stores information about doctors
-- ==============================
CREATE TABLE doctors (
  doctor_id INT AUTO_INCREMENT PRIMARY KEY,       -- Unique doctor ID
  name VARCHAR(100) NOT NULL,                     -- Doctor's name
  specialization VARCHAR(100),                    -- Area of expertise
  phone VARCHAR(15),                              -- Contact number
  experience INT                                  -- Years of experience
);

-- ==============================
-- STEP 3: CREATE TABLE - PATIENTS
-- Stores information about hospital patients
-- ==============================
CREATE TABLE patients (
  patient_id INT AUTO_INCREMENT PRIMARY KEY,      -- Unique patient ID
  name VARCHAR(100) NOT NULL,                     -- Patient name
  age INT,                                        -- Age of patient
  gender ENUM('Male', 'Female', 'Other'),         -- Gender
  address VARCHAR(255),                           -- Address
  phone VARCHAR(15),                              -- Contact number
  disease VARCHAR(100),                           -- Disease diagnosed
  admit_date DATE,                                -- Date of admission
  discharge_date DATE,                            -- Date of discharge
  doctor_id INT,                                  -- Assigned doctor
  room_id INT,                                    -- Room number
  FOREIGN KEY (doctor_id) REFERENCES doctors(doctor_id)
);

-- ==============================
-- STEP 4: CREATE TABLE - APPOINTMENTS
-- Links patients with doctors for scheduled visits
-- ==============================
CREATE TABLE appointments (
  appointment_id INT AUTO_INCREMENT PRIMARY KEY,  -- Unique appointment ID
  patient_id INT NOT NULL,                        -- Linked patient
  doctor_id INT NOT NULL,                         -- Linked doctor
  appointment_date DATETIME,                      -- Date and time of appointment
  status ENUM('Scheduled', 'Completed', 'Cancelled') DEFAULT 'Scheduled',  -- Appointment status
  FOREIGN KEY (patient_id) REFERENCES patients(patient_id),
  FOREIGN KEY (doctor_id) REFERENCES doctors(doctor_id)
);

-- ==============================
-- STEP 5: INSERT SAMPLE DATA INTO DOCTORS
-- ==============================
INSERT INTO doctors (name, specialization, phone, experience) VALUES
('Dr. Asha Kumar', 'Cardiology', '9876543210', 12),
('Dr. Rohan Singh', 'Orthopedics', '9123456780', 8),
('Dr. Neha Patil', 'Dermatology', '9090909090', 5);

-- ==============================
-- STEP 6: INSERT SAMPLE DATA INTO PATIENTS
-- ==============================
INSERT INTO patients (name, age, gender, address, phone, disease, admit_date, discharge_date, doctor_id, room_id)
VALUES
('Sagar Patil', 45, 'Male', 'Pune', '9000000001', 'Fever', '2025-10-20', NULL, 1, 101),
('Sneha Rao', 30, 'Female', 'Mumbai', '9000000002', 'Fracture', '2025-10-25', NULL, 2, 102),
('Ravi Mehta', 50, 'Male', 'Delhi', '9000000003', 'Skin Allergy', '2025-10-27', NULL, 3, 103);

-- ==============================
-- STEP 7: INSERT SAMPLE DATA INTO APPOINTMENTS
-- ==============================
INSERT INTO appointments (patient_id, doctor_id, appointment_date, status)
VALUES
(1, 1, '2025-10-29 10:30:00', 'Scheduled'),
(2, 2, '2025-10-30 11:00:00', 'Scheduled'),
(3, 3, '2025-10-31 15:00:00', 'Scheduled');

-- ==============================
-- STEP 8: VERIFY TABLES AND DATA
-- (Optional: Run these queries after import)
-- ==============================
